import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { approved, candidate, loadTracker } from './source.mjs';
import { hash } from './format.mjs';
import { buildSnapshot } from './snapshot.mjs';

export const recordId = 'I-20260102-001';
export const nextRecordId = 'I-20260103-002';
export const questionId = 'Q-kv-memory-estimate';
export const organization = '静态测试公司甲';
export const questionTitle = '测试考点 KV Cache 配额';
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
    id: 'J-20260103-001', company: organization, department: '推理平台部', role: '测试推理性能工程师',
    role_category: 'inference', recruitment_type: '社会招聘', collected_at: '2026-01-03', posted_at: null,
    location: '测试城市', status: '归档', last_checked: '2026-01-03', application_opens: null, application_closes: null,
    technologies: ['KV Cache', 'CUDA'], summary: privateMarker, grade: 'D', source_id: jobSource,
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
      },
      [nextRecordId]: {
        status: secondApproved ? 'approved' : 'pending', reviewedOn: '2026-01-04', sourceIds: [sourceTwo], digest: '',
        projectFollowups: [], commentNotes: [],
        wordings: { 'O-20260103-002-01': '用测试序列长度估算 KV 缓存。' },
      },
    },
    jobs: {
      'J-20260103-001': {
        status: 'approved', reviewedOn: '2026-01-04', digest: '', summary: '测试用岗位职责摘要。',
      },
    },
  };
  const tracker = loadTracker(directory);
  tracker.publication = checked;
  for (const type of ['interviews', 'jobs']) {
    for (const [id, item] of Object.entries(checked[type])) {
      const { identity, ...view } = candidate(tracker, type, id);
      item.digest = hash(view);
    }
  }
  writeJson(join(directory, 'data/publication.json'), checked);
  return checked;
}

export function fixtureSnapshot() {
  const directory = mkdtempSync(join(tmpdir(), 'atlas-interviews-ui-'));
  try {
    makeTracker(directory);
    return buildSnapshot(approved(loadTracker(directory)));
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}
