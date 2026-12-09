import assert from 'node:assert/strict';
import { appendFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { generate, verifySnapshot } from '../interviews.mjs';
import { loadTracker, localReading, readJson } from './source.mjs';
import { fixtureJob, imageFile, makeTracker, nextRecordId, privateMarker, recordId, rehashReviews, writeJson } from './fixtures.mjs';
import { buildSnapshot } from './snapshot.mjs';

test('原文投影、私有与公开隔离、增量发布和撤回', () => {
  const root = mkdtempSync(join(tmpdir(), 'atlas-interviews-test-'));
  try {
    const tracker = join(root, 'interview-tracker');
    const output = join(root, 'public/interviews');
    const data = join(tracker, 'data');
    const reviewFile = join(data, 'publication-reading.json');
    const json = path => readJson(join(output, path));
    const index = () => json('records/index.json');
    const article = id => json(`records/${id}.json`);
    const reviews = makeTracker(tracker);

    const initial = generate(root);
    assert.equal(initial.manifest.counts.records, 1);
    assert.equal(initial.changed, true);
    assert.deepEqual(index().map(row => row.id), [recordId]);
    const original = loadTracker(tracker).posts.get(recordId);
    const first = article(recordId);
    assert.equal(first.content, original.content);
    assert.equal(first.images[0].inline, true);
    assert.deepEqual(first.comments.map(({ id, parentId }) => [id, parentId]), [['abc', null], ['def', 'abc']]);
    assert.equal(first.comments[1].publishedAt, '2026-01-03T14:30+08:00');
    assert.equal(first.source.url, 'https://example.com/record-a');
    assert.equal(first.jobMatch.type, 'reference');
    assert.deepEqual(readFileSync(join(output, imageFile)), readFileSync(join(data, imageFile)));
    assert.equal(json(`jobs/${fixtureJob}.json`).requirements, null);
    for (const path of [`records/${recordId}.json`, `jobs/${fixtureJob}.json`, 'search-index.json']) {
      assert(!readFileSync(join(output, path), 'utf8').includes(privateMarker), path);
    }

    const local = buildSnapshot(localReading(loadTracker(tracker)), data, { isPublic: false });
    assert(local.get(`records/${recordId}.json`).includes(privateMarker));
    assert.equal(JSON.parse(local.get(`records/${nextRecordId}.json`)).contentStatus, 'missing');
    assert.equal(JSON.parse(local.get(`records/${nextRecordId}.json`)).content, null);

    reviews.interviews[nextRecordId].status = 'approved';
    writeJson(reviewFile, reviews);
    const next = generate(root);
    assert.equal(next.manifest.counts.records, 2);
    assert.deepEqual(index().map(row => row.id), [nextRecordId, recordId]);
    assert.equal(article(nextRecordId).contentStatus, 'link');
    assert.notEqual(next.manifest.version, initial.manifest.version);
    assert.equal(generate(root).changed, false);

    const input = join(data, 'interviews.jsonl');
    const duplicate = loadTracker(tracker).interviews.get(recordId);
    appendFileSync(input, JSON.stringify(duplicate) + '\n');
    assert.equal(generate(root).changed, false);
    const lock = join(root, '.interviews-build/lock');
    mkdirSync(lock);
    assert.throws(() => generate(root), /已有公开生成任务运行/);
    rmSync(lock, { recursive: true });
    const fullInput = readFileSync(input, 'utf8');
    for (const bad of ['{broken\n', JSON.stringify({ ...duplicate, role: '冲突的测试岗位' }) + '\n']) {
      appendFileSync(input, bad);
      assert.throws(() => generate(root), /JSON|冲突/);
      assert.deepEqual(verifySnapshot(output), next.manifest);
      writeFileSync(input, fullInput);
    }

    const config = reviews.interviews[recordId];
    const originalPost = config.post;
    config.post = { mode: 'excerpt', content: 'AI 整理结果', basis: '合成测试' };
    writeJson(reviewFile, reviews);
    assert.throws(() => generate(root), /逐字选取/);
    config.post = { mode: 'excerpt', content: '模型显存配额', basis: '合成测试' };
    writeJson(reviewFile, reviews);
    assert.throws(() => generate(root), /重新复核/);
    rehashReviews(tracker, reviews);
    generate(root);
    assert.equal(article(recordId).content, '模型显存配额');
    assert.equal(existsSync(join(output, imageFile)), false);

    config.post = { ...originalPost };
    delete config.post.basis;
    writeJson(reviewFile, reviews);
    assert.throws(() => generate(root), /缺少公开依据/);
    config.post = originalPost;
    const originalComments = config.comments;
    config.comments = [originalComments[1]];
    writeJson(reviewFile, reviews);
    assert.throws(() => generate(root), /上级评论/);
    config.comments = originalComments;

    reviews.jobs[fixtureJob].status = 'withheld';
    rehashReviews(tracker, reviews);
    assert.equal(generate(root).changed, true);
    assert.equal(article(recordId).jobMatch, null);
    assert(!existsSync(join(output, `jobs/${fixtureJob}.json`)));
    const valid = verifySnapshot(output);
    appendFileSync(join(data, imageFile), 'tampered');
    assert.throws(() => generate(root), /图片格式或摘要无效/);
    assert.deepEqual(verifySnapshot(output), valid);

    reviews.interviews[recordId].status = 'withheld';
    writeJson(reviewFile, reviews);
    assert.equal(generate(root).manifest.counts.records, 1);
    assert(!existsSync(join(output, `records/${recordId}.json`)));
    assert(!existsSync(join(output, imageFile)));
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
