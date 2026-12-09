import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { candidate, loadTracker } from './source.mjs';
import { hash } from './format.mjs';

export const recordId = 'I-20260102-001';
export const nextRecordId = 'I-20260103-002';
const questionId = 'Q-kv-memory-estimate';
const organization = '静态测试公司甲';
const questionTitle = '测试考点 KV Cache 配额';
export const fixtureJob = 'J-20260103-001';
export const privateMarker = 'PRIVATE_FIXTURE_BACKGROUND_8e31';
const secondOrganization = '静态测试公司乙';
const questionSource = 'S-20260102-001';
const sourceTwo = 'S-20260103-002';
const jobSource = 'S-20260103-003';

const source = (id, platform, path) => ({
  id, platform, url: `https://example.com/${path}?tracking=omit-fixture`, access: '正文和当前可见评论',
});
const first = {
  id: recordId, company: organization, department: '推理平台部', role: '测试推理引擎研发', role_category: 'inference',
  recruitment_type: '校园招聘', collected_at: '2026-01-02', interview_date: '2026-01-01', published_at: '2026-01-02',
  grade: 'A', rounds: ['技术一面'], source_ids: [questionSource], candidate_background: privateMarker,
  content_markdown: privateMarker,
  unit: 'single', dedup_status: 'confirmed_unique',
};
const second = {
  ...first, id: nextRecordId, company: secondOrganization, department: '训练平台部', published_at: '2026-01-03',
  collected_at: '2026-01-03', interview_date: '2026-01-02', recruitment_type: '日常实习', source_ids: [sourceTwo], grade: 'C',
};
const occurrence = (id, row, title, qid, parent = null) => ({
  id, interview_id: row.id, question_id: qid, question: title, round: row.rounds[0], kind: 'technical',
  tags: ['kv-cache'], source_id: row.source_ids[0], follow_up_to: parent, wording: privateMarker,
});
const wordings = [
  occurrence('O-20260102-001-01', first, questionTitle, questionId),
  occurrence('O-20260102-001-02', first, questionTitle, questionId, 'O-20260102-001-01'),
  occurrence('O-20260102-001-03', first, '测试追问 Prefix Cache', 'Q-prefix-cache', 'O-20260102-001-01'),
  occurrence('O-20260103-002-01', second, questionTitle, questionId),
];
const fixtures = {
  interviews: [first, second],
  sources: [source(questionSource, '公开测试平台', 'record-a'), source(sourceTwo, '公开测试平台', 'record-b'),
    source(jobSource, '招聘测试平台', 'job-c')],
  questions: wordings,
  jobs: [{
    id: fixtureJob, company: organization, department: '推理平台部', role: '测试推理性能工程师',
    role_category: 'inference', recruitment_type: '社会招聘', collected_at: '2026-01-03', posted_at: null,
    location: '测试城市', status: '归档', last_checked: '2026-01-03', application_opens: null, application_closes: null,
    technologies: ['KV Cache', 'CUDA'], summary: privateMarker, description_markdown: privateMarker, grade: 'D', source_id: jobSource,
  }],
};

export function writeJson(path, data) {
  writeFileSync(path, JSON.stringify(data));
}
export function writeJsonl(path, rows) {
  writeFileSync(path, rows.map(row => JSON.stringify(row)).join('\n') + '\n');
}

export function makeTracker(directory, { secondApproved = true } = {}) {
  mkdirSync(join(directory, 'data'), { recursive: true });
  mkdirSync(join(directory, 'config'));
  for (const [key, rows] of Object.entries(fixtures)) writeJsonl(join(directory, 'data', `${key}.jsonl`), rows);
  writeJson(join(directory, 'config/company-list.json'), {
    watch_groups: { 测试企业组: [organization], 测试实验室组: [secondOrganization] },
  });
  writeJson(join(directory, 'config/taxonomy.json'), {
    roles: { inference: '大模型推理与系统' }, topics: { 'kv-cache': 'KV Cache 与缓存调度' },
    recruitment_groups: { 校园招聘: '校招', 日常实习: '实习', 社会招聘: '社招' },
  });
  const checked = {
    schemaVersion: 1,
    interviews: {
      [recordId]: {
        status: 'approved', reviewedOn: '2026-01-04', sourceIds: [questionSource], digest: '',
        projectFollowups: ['先估算显存再讨论复用。'], commentNotes: ['公开评论技术补充。'],
        wordings: {
          'O-20260102-001-01': '从哪些变量估算测试模型的显存预算？',
          'O-20260102-001-02': '请求数翻倍时重新估算显存。',
          'O-20260102-001-03': '说明测试请求何时能够共享前缀缓存。',
        },
        reading: {
          title: '测试原帖标题', mode: 'summary', content: '### 首轮\n\n先估算显存，再讨论复用。',
          comments: [{ kind: 'author', content: '公开评论技术补充。', sourceId: questionSource }],
          jobMatch: { id: fixtureJob, type: 'reference', note: '同公司其他招聘周期。' },
        },
      },
      [nextRecordId]: {
        status: secondApproved ? 'approved' : 'pending', reviewedOn: '2026-01-04', sourceIds: [sourceTwo], digest: '',
        projectFollowups: [], commentNotes: [],
        wordings: { 'O-20260103-002-01': '用测试序列长度估算 KV 缓存。' },
      },
    },
    jobs: {
      [fixtureJob]: {
        status: 'approved', reviewedOn: '2026-01-04', digest: '', summary: '测试用岗位职责摘要。',
        description: { mode: 'summary', content: '#### 任职要求\n\n- 测试算子调优。' },
      },
    },
  };
  writeJson(join(directory, 'data/publication.json'), checked);
  return rehashReviews(directory, checked);
}

export function rehashReviews(directory, reviews) {
  const tracker = { ...loadTracker(directory), publication: reviews };
  for (const type of ['interviews', 'jobs']) {
    for (const [id, item] of Object.entries(reviews[type])) {
      const { identity, ...view } = candidate(tracker, type, id);
      item.digest = hash(view);
    }
  }
  writeJson(join(directory, 'data/publication.json'), reviews);
  return reviews;
}
