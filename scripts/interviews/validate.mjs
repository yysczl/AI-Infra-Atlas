import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import { ID, keysAre, kinds, publicUrl, requireThat, safeText, unknown, validDate } from './format.mjs';

const markdown = unified().use(remarkParse).use(remarkGfm).use(remarkMath);
const mainFields = [
  'id', 'company', 'companyType', 'department', 'role', 'roleCategory', 'roleLabel',
  'recruitmentType', 'recruitmentGroup', 'collectedAt', 'reviewedOn',
];
const recordFields = [
  ...mainFields, 'grade', 'rounds', 'interviewDate', 'publishedAt', 'sources', 'wordings', 'projectFollowups', 'commentNotes',
];
const jobFields = [
  ...mainFields, 'grade', 'technologies', 'summary', 'location', 'status', 'postedAt', 'checkedAt',
  'applicationOpens', 'applicationCloses', 'source',
];
const wordingFields = [
  'id', 'questionId', 'title', 'tags', 'sourceId', 'wording', 'kind', 'round', 'followUpTo', 'collectedAt',
];
const isList = (value, test, max = 60) => Array.isArray(value) && value.length <= max && value.every(test);
const isLabel = value => safeText(value, 100);
const isKey = value => typeof value === 'string' && /^[a-z][a-z0-9-]*$/.test(value);
const optionalDate = value => value === null || validDate(value);

function safeMarkdown(value) {
  if (typeof value !== 'string' || !value || value.length > 60_000 || value.trim() !== value
    || /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]|\b(?:Bearer|Cookie|Token)\s*[:=]|\b1[3-9]\d{9}\b|[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(value)) return false;
  const boundary = '## 信息来源';
  const tree = markdown.parse(`${value}\n\n${boundary}`);
  const last = tree.children.pop();
  if (last?.type !== 'heading' || last.position.start.offset !== value.length + 2) return false;
  function allowed(node) {
    return !['html', 'image', 'imageReference', 'link', 'linkReference', 'definition', 'footnoteDefinition',
      'footnoteReference'].includes(node.type)
      && (node.type !== 'heading' || node.depth >= 3) && (node.children?.every(allowed) ?? true);
  }
  return allowed(tree);
}

function sourceOk(source) {
  return keysAre(source, ['id', 'platform', 'url', 'nature']) && ID.sources.test(source.id)
    && isLabel(source.platform) && ['公开来源', '转载或二手资料'].includes(source.nature)
    && source.url === publicUrl(source.url);
}

export function validateDetails({ records, jobs }) {
  const ids = new Set();
  for (const [type, rows, fields] of [['records', records, recordFields], ['jobs', jobs, jobFields]]) {
    for (const row of rows) {
      const extra = type === 'records' ? 'reading' : 'description';
      requireThat(keysAre(row, Object.hasOwn(row, extra) ? [...fields, extra] : fields) && ID[type].test(row.id) && !ids.has(row.id),
        `公开详情格式或 ID 无效（${type}）`);
      ids.add(row.id);
      requireThat(mainFields.slice(1, 9).every(key => isLabel(row[key])) && isKey(row.roleCategory)
        && validDate(row.collectedAt) && validDate(row.reviewedOn) && row.collectedAt <= row.reviewedOn,
      `${row.id} 公开元数据无效`);
    }
  }

  const questions = new Map();
  const sources = new Map();
  const technology = new Map();
  function remember(map, id, value, context) {
    requireThat(!map.has(id) || map.get(id) === value, `${context} 的 ${id} 口径不一致`);
    map.set(id, value);
  }
  for (const row of records) {
    requireThat(['A', 'B', 'C'].includes(row.grade)
      && isList(row.rounds, isLabel)
      && [row.interviewDate, row.publishedAt].every(date => optionalDate(date) && (!date || date <= row.collectedAt))
      && isList(row.sources, sourceOk) && row.sources.length > 0
      && isList(row.projectFollowups, item => safeText(item, 160), 8)
      && isList(row.commentNotes, item => safeText(item, 160), 8)
      && Array.isArray(row.wordings), `${row.id} 公开面经字段无效`);
    const sourceIds = new Set(row.sources.map(source => {
      remember(sources, source.id, source.url, row.id);
      return source.id;
    }));
    if (Object.hasOwn(row, 'reading')) {
      const reading = row.reading;
      requireThat(keysAre(reading, ['title', 'mode', 'content', 'comments', 'jobMatch'])
        && (reading.title === null || safeText(reading.title, 240))
        && ['summary', 'authorized'].includes(reading.mode) && safeMarkdown(reading.content)
        && isList(reading.comments, comment => keysAre(comment, ['kind', 'content', 'sourceId'])
          && ['author', 'discussion'].includes(comment.kind) && safeMarkdown(comment.content)
          && sourceIds.has(comment.sourceId)), `${row.id} 公开阅读稿或评论无效`);
      const match = reading.jobMatch;
      requireThat(match === null || (keysAre(match, ['id', 'type', 'note']) && ID.jobs.test(match.id)
        && ['matched', 'reference'].includes(match.type) && safeText(match.note, 300)), `${row.id} JD 关联无效`);
    }
    const local = new Map();
    for (const item of row.wordings) {
      requireThat(keysAre(item, wordingFields) && ID.occurrences.test(item.id) && !ids.has(item.id)
        && ID.questions.test(item.questionId) && safeText(item.title) && safeText(item.wording)
        && sourceIds.has(item.sourceId) && row.rounds.includes(item.round) && Object.hasOwn(kinds, item.kind)
        && validDate(item.collectedAt) && item.collectedAt >= row.collectedAt && item.collectedAt <= row.reviewedOn
        && (item.followUpTo === null || local.has(item.followUpTo))
        && item.tags && Object.entries(item.tags).length && Object.entries(item.tags).every(([key, label]) => isKey(key) && isLabel(label)),
      `${row.id} 有无效的公开问法`);
      ids.add(item.id);
      local.set(item.id, item);
      remember(questions, item.questionId, item.title, row.id);
      for (const [id, label] of Object.entries(item.tags)) remember(technology, id, label, item.id);
    }
  }
  const jobUrls = new Set();
  for (const row of jobs) {
    requireThat(row.grade === 'D' && safeText(row.summary, 220) && isLabel(row.location) && isLabel(row.status)
      && isList(row.technologies, isLabel) && sourceOk(row.source)
      && [row.postedAt, row.checkedAt, row.applicationOpens, row.applicationCloses].every(optionalDate)
      && (!row.applicationOpens || !row.applicationCloses || row.applicationOpens <= row.applicationCloses)
      && !jobUrls.has(row.source.url), `${row.id} 岗位公开字段无效或来源重复`);
    if (Object.hasOwn(row, 'description')) {
      requireThat(keysAre(row.description, ['mode', 'content']) && ['summary', 'authorized'].includes(row.description.mode)
        && safeMarkdown(row.description.content), `${row.id} 公开岗位描述无效`);
    }
    remember(sources, row.source.id, row.source.url, row.id);
    jobUrls.add(row.source.url);
  }
  const jobsById = new Map(jobs.map(job => [job.id, job]));
  for (const record of records) {
    const match = record.reading?.jobMatch;
    const job = jobsById.get(match?.id);
    if (!job) continue;
    requireThat(job.company === record.company && job.company !== unknown
      && (match.type === 'reference'
        || ((job.department === record.department || [job.department, record.department].includes(unknown))
          && (job.recruitmentGroup === record.recruitmentGroup || [job.recruitmentGroup, record.recruitmentGroup].includes(unknown)))),
    `${record.id} 岗位与面经的公司、部门或招聘类型不匹配`);
  }
}
