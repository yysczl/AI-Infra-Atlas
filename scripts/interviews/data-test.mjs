import assert from 'node:assert/strict';
import { appendFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { generate, verifySnapshot } from '../interviews.mjs';
import { loadTracker, readJson } from './source.mjs';
import { makeTracker, nextRecordId, privateMarker, questionId, recordId, writeJson } from './fixtures.mjs';

test('新增审核记录自动发布，独立频次去重，失败和并行锁保留上一快照', () => {
  const root = mkdtempSync(join(tmpdir(), 'atlas-interviews-test-'));
  try {
    const tracker = join(root, 'interview-tracker');
    const output = join(root, 'public/interviews');
    const reviewFile = join(tracker, 'data/publication.json');
    const data = makeTracker(tracker, { secondApproved: false });
    const initial = generate(root);
    assert.equal(initial.manifest.counts.records, 1);
    assert.equal(initial.changed, true);
    const detail = () => readJson(join(output, `questions/${questionId}.json`));
    assert.equal(detail().count, 1);
    assert.equal(detail().wordingsCount, 2);
    assert.equal(detail().occurrences[0].followUps.length, 2);
    assert.equal(detail().occurrences[1].parent.id, 'O-20260102-001-01');
    assert.equal(detail().occurrences[0].source.url, 'https://example.com/record-a');
    assert(!readFileSync(join(output, `records/${recordId}.json`), 'utf8').includes(privateMarker));

    data.interviews[nextRecordId].status = 'approved';
    writeJson(reviewFile, data);
    const next = generate(root);
    assert.equal(next.manifest.counts.records, 2);
    assert.equal(detail().count, 2);
    assert.equal(detail().wordingsCount, 3);
    assert.notEqual(next.manifest.version, initial.manifest.version);
    const duplicate = loadTracker(tracker).interviews.get(recordId);
    const input = join(tracker, 'data/interviews.jsonl');
    appendFileSync(input, JSON.stringify(duplicate) + '\n');
    assert.equal(generate(root).changed, false);
    const lock = join(root, '.interviews-build/lock');
    mkdirSync(lock);
    assert.throws(() => generate(root), /已有公开生成任务运行/);
    assert.deepEqual(verifySnapshot(output), next.manifest);
    rmSync(lock, { recursive: true });

    appendFileSync(input, '{broken\n');
    assert.throws(() => generate(root));
    assert.deepEqual(verifySnapshot(output), next.manifest);
    const fullInput = readFileSync(input, 'utf8').replace('{broken\n', '');
    writeFileSync(input, fullInput);
    appendFileSync(input, JSON.stringify({ ...duplicate, role: '冲突的测试岗位' }) + '\n');
    assert.throws(() => generate(root), /冲突/);
    assert.deepEqual(verifySnapshot(output), next.manifest);
    writeFileSync(input, fullInput);

    data.interviews[recordId].wordings['O-20260102-001-01'] = '审核后新增的内容';
    writeJson(reviewFile, data);
    assert.throws(() => generate(root), /重新复核/);
    assert.deepEqual(verifySnapshot(output), next.manifest);
    data.interviews[recordId].status = 'withheld';
    writeJson(reviewFile, data);
    assert.equal(generate(root).manifest.counts.records, 1);
    assert.equal(detail().count, 1);
    assert.equal(verifySnapshot(output).counts.records, 1);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
