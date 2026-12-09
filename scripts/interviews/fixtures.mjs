import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { candidate, loadTracker } from './source.mjs';
import { hash } from './format.mjs';

export const recordId = 'I-20260102-001';
export const nextRecordId = 'I-20260103-002';
export const fixtureJob = 'J-20260103-001';
export const privateMarker = 'PRIVATE_FIXTURE_BACKGROUND_8e31';
const sourceId = 'S-20260102-001';
const nextSourceId = 'S-20260103-002';
const jobSourceId = 'S-20260103-003';
const company = '测试公司甲';
const pixel = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aX1sAAAAASUVORK5CYII=', 'base64');
export const imageFile = `media/${createHash('sha256').update(pixel).digest('hex')}.png`;
const original = '## 原编号\n\n3. 模型显存配额 $x^2$\n\n```cpp\nauto n = 3;\n```\n\n[原帖资料][ref]\n\n[ref]: https://example.com/reference\n';
const material = `${original}\n![合成原图](${imageFile})`;
const commentMeta = { publishedAt: '2026-01-03T14:30+08:00', sourceId };
const first = {
  id: recordId, company, department: '推理平台部', role: '测试推理引擎研发', role_category: 'inference',
  recruitment_type: '校园招聘', collected_at: '2026-01-02', interview_date: '2026-01-01', published_at: '2026-01-02',
  grade: 'A', rounds: ['技术一面'], source_ids: [sourceId], candidate_background: privateMarker,
  content_markdown: privateMarker, unit: 'single', dedup_status: 'confirmed_unique',
  job_matches: [{ job_id: fixtureJob, type: 'matched', evidence: '测试岗位编号一致' }],
};
const second = {
  ...first, id: nextRecordId, company: '测试公司乙', published_at: '2026-01-03', collected_at: '2026-01-03',
  interview_date: null, recruitment_type: '日常实习', source_ids: [nextSourceId], job_matches: [],
};
const source = (id, path) => ({ id, platform: '测试平台', title: '测试原帖标题',
  url: `https://example.com/${path}?tracking=omitted`, access: '正文和当前可见评论' });

export function writeJson(path, data) {
  writeFileSync(path, JSON.stringify(data));
}

export function writeJsonl(path, rows) {
  writeFileSync(path, rows.map(row => JSON.stringify(row)).join('\n') + '\n');
}

export function makeTracker(directory) {
  const data = join(directory, 'data');
  mkdirSync(join(data, 'media'), { recursive: true });
  mkdirSync(join(directory, 'config'));
  writeFileSync(join(data, imageFile), pixel);
  writeJsonl(join(data, 'interviews.jsonl'), [first, second]);
  writeJsonl(join(data, 'sources.jsonl'), [source(sourceId, 'record-a'), source(nextSourceId, 'record-b'), source(jobSourceId, 'job-c')]);
  writeJsonl(join(data, 'jobs.jsonl'), [{ id: fixtureJob, company, source_id: jobSourceId, role: '测试岗位',
    department: '推理平台部', recruitment_type: '校园招聘', collected_at: '2026-01-03', posted_at: null, summary: privateMarker }]);
  writeJsonl(join(data, 'post-originals.jsonl'), [{
    id: recordId, title: '测试原帖标题', scope: 'full', content: material, sourceId,
    images: [{ file: imageFile, alt: '合成原图', sourceUrl: privateMarker, ocr: '样例图片识别文字' }],
    comments: [
      { ...commentMeta, id: 'abc', parentId: null, kind: 'discussion', content: '测试提问。' },
      { ...commentMeta, id: 'def', parentId: 'abc', kind: 'author', content: '测试作者回复。' },
      { ...commentMeta, id: 'private', parentId: null, kind: 'author', content: privateMarker },
    ],
  }]);
  writeJsonl(join(data, 'job-originals.jsonl'), [{ id: fixtureJob, sourceId: jobSourceId, title: '测试岗位',
    scope: 'full', responsibilities: '- 测试职责。\n- 私有要求 ' + privateMarker, requirements: '1. 测试要求。' }]);
  writeJson(join(directory, 'config/taxonomy.json'), { recruitment_groups: { 校园招聘: '校招', 日常实习: '实习', 社会招聘: '社招' } });
  const entry = { status: 'approved', reviewedOn: '2026-01-04', digest: '' };
  const reviews = {
    schemaVersion: 2,
    interviews: {
      [recordId]: {
        ...entry, title: '测试原帖标题', post: { mode: 'full', basis: '合成测试数据', images: [imageFile] },
        comments: [{ id: 'abc', mode: 'full', basis: '合成测试' }, { id: 'def', mode: 'full', basis: '合成测试' }],
        jobId: fixtureJob,
      },
      [nextRecordId]: { ...entry, status: 'pending', title: '测试原帖标题', post: { mode: 'link' }, comments: [], jobId: null },
    },
    jobs: { [fixtureJob]: { ...entry, mode: 'excerpt', basis: '合成测试', responsibilities: '- 测试职责。', requirements: null } },
  };
  writeJson(join(data, 'publication-reading.json'), reviews);
  return rehashReviews(directory, reviews);
}

export function rehashReviews(directory, reviews) {
  const tracker = { ...loadTracker(directory), publication: reviews };
  for (const type of ['interviews', 'jobs']) {
    for (const [id, item] of Object.entries(reviews[type])) {
      const { identity, ...view } = candidate(tracker, type, id);
      item.digest = hash({ ...view, reviewedOn: item.reviewedOn });
    }
  }
  writeJson(join(directory, 'data/publication-reading.json'), reviews);
  return reviews;
}
