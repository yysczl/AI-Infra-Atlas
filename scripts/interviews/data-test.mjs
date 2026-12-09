import assert from 'node:assert/strict';
import { appendFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { generate, verifySnapshot } from '../interviews.mjs';
import { loadTracker, readJson } from './source.mjs';
import { fixtureJob, makeTracker, nextRecordId, privateMarker, recordId, rehashReviews, writeJson } from './fixtures.mjs';

test('公开阅读稿、增量发布、撤回、校验失败与并行锁', () => {
  const root = mkdtempSync(join(tmpdir(), 'atlas-interviews-test-'));
  try {
    const tracker = join(root, 'interview-tracker');
    const output = join(root, 'public/interviews');
    const reviewFile = join(tracker, 'data/publication.json');
    const index = () => readJson(join(output, 'records/index.json'));
    const article = id => readFileSync(join(output, `records/${id}.md`), 'utf8');
    const data = makeTracker(tracker, { secondApproved: false });

    const initial = generate(root);
    assert.equal(initial.manifest.counts.records, 1);
    assert.equal(initial.changed, true);
    assert.deepEqual(index().map(row => row.id), [recordId]);
    assert.match(article(recordId), /## 面经正文[\s\S]*先估算显存[\s\S]*## 评论区补充[\s\S]*原帖作者补充/);
    assert.match(article(recordId), /## 岗位描述（JD）[\s\S]*参考岗位描述[\s\S]*任职要求[\s\S]*## 信息来源/);
    assert(article(recordId).endsWith('- [招聘 JD · 招聘测试平台](<https://example.com/job-c>)\n'));
    assert(!article(recordId).includes('tracking='));
    for (const file of [`records/${recordId}.md`, `records/${recordId}.json`, `jobs/${fixtureJob}.json`, 'search-index.json']) {
      assert(!readFileSync(join(output, file), 'utf8').includes(privateMarker), file);
    }
    assert(!existsSync(join(output, 'questions')));
    assert(!existsSync(join(output, 'reports')));

    data.interviews[nextRecordId].status = 'approved';
    writeJson(reviewFile, data);
    const next = generate(root);
    assert.equal(next.manifest.counts.records, 2);
    assert.deepEqual(index().map(row => row.id), [nextRecordId, recordId]);
    assert.match(article(nextRecordId), /用测试序列长度估算 KV 缓存/);
    assert.doesNotMatch(article(nextRecordId), /岗位描述|评论区补充/);
    assert.notEqual(next.manifest.version, initial.manifest.version);

    const input = join(tracker, 'data/interviews.jsonl');
    const duplicate = loadTracker(tracker).interviews.get(recordId);
    appendFileSync(input, JSON.stringify(duplicate) + '\n');
    assert.equal(generate(root).changed, false);
    const lock = join(root, '.interviews-build/lock');
    mkdirSync(lock);
    assert.throws(() => generate(root), /已有公开生成任务运行/);
    assert.deepEqual(verifySnapshot(output), next.manifest);
    rmSync(lock, { recursive: true });

    const fullInput = readFileSync(input, 'utf8');
    for (const bad of ['{broken\n', JSON.stringify({ ...duplicate, role: '冲突的测试岗位' }) + '\n']) {
      appendFileSync(input, bad);
      assert.throws(() => generate(root), /JSON|冲突/);
      assert.deepEqual(verifySnapshot(output), next.manifest);
      writeFileSync(input, fullInput);
    }

    const reading = data.interviews[recordId].reading;
    const original = reading.content;
    reading.content = '修改后需要重新审核。';
    writeJson(reviewFile, data);
    assert.throws(() => generate(root), /重新复核/);
    for (const content of ['![未审核媒体](/interview-tracker/data/interviews.jsonl)', '~~~cpp\n未闭合']) {
      reading.content = content;
      rehashReviews(tracker, data);
      assert.throws(() => generate(root), /公开阅读稿或评论无效/);
    }
    reading.content = original;
    reading.mode = 'authorized';
    writeJson(reviewFile, data);
    assert.throws(() => generate(root), /缺少转载授权记录/);
    assert.deepEqual(verifySnapshot(output), next.manifest);

    reading.mode = 'summary';
    data.jobs[fixtureJob].status = 'withheld';
    rehashReviews(tracker, data);
    generate(root);
    assert.doesNotMatch(article(recordId), /岗位描述|job-c/);
    assert(!existsSync(join(output, `jobs/${fixtureJob}.json`)));
    assert.equal(verifySnapshot(output).counts.records, 2);

    data.interviews[recordId].status = 'withheld';
    writeJson(reviewFile, data);
    assert.equal(generate(root).manifest.counts.records, 1);
    assert.equal(verifySnapshot(output).counts.records, 1);
    assert(!existsSync(join(output, `records/${recordId}.json`)));
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
