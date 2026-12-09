import { fileURLToPath } from 'node:url';
import { modules } from '../../src/content/curriculum.js';
import { lessons } from '../../src/content/lessons.js';
import { labs } from '../../src/content/labs.js';
import { courseLessons } from '../../src/features/inference-course/data.js';
import { learningLinks } from '../../src/features/interviews/learning.js';
import { ID, keysAre, kinds, publicUrl, requireThat, safeText, validDate } from './format.mjs';
import { readJson } from './source.mjs';

const resources = readJson(fileURLToPath(new URL('../../src/content/resources.json', import.meta.url)));
const linksByKind = {
  topicIds: new Set(modules.flatMap(module => module.topics.filter(topic => lessons[topic.id]).map(topic => topic.id))),
  lessonIds: new Set(courseLessons.map(lesson => lesson.id)),
  labIds: new Set(labs.map(lab => lab.id)),
  resourceIds: new Set(resources.map(resource => resource.id)),
};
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

function sourceOk(source) {
  return keysAre(source, ['id', 'platform', 'url', 'nature']) && ID.sources.test(source.id)
    && isLabel(source.platform) && ['公开来源', '转载或二手资料'].includes(source.nature)
    && source.url === publicUrl(source.url);
}

export function validateDetails({ records, jobs }) {
  for (const [qid, links] of Object.entries(learningLinks)) {
    requireThat(ID.questions.test(qid) && Object.entries(links).every(([field, ids]) =>
      isList(ids, id => linksByKind[field]?.has(id)) && new Set(ids).size === ids.length), `${qid} 学习关联 ID 无效`);
  }
  const ids = new Set();
  for (const [type, rows, fields] of [['records', records, recordFields], ['jobs', jobs, jobFields]]) {
    for (const row of rows) {
      requireThat(keysAre(row, fields) && ID[type].test(row.id) && !ids.has(row.id),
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
      && isList(row.rounds, isLabel) && row.rounds.length > 0
      && [row.interviewDate, row.publishedAt].every(date => optionalDate(date) && (!date || date <= row.collectedAt))
      && isList(row.sources, sourceOk) && row.sources.length > 0
      && isList(row.projectFollowups, item => safeText(item, 160), 8)
      && isList(row.commentNotes, item => safeText(item, 160), 8)
      && Array.isArray(row.wordings), `${row.id} 公开面经字段无效`);
    const sourceIds = new Set(row.sources.map(source => {
      remember(sources, source.id, source.url, row.id);
      return source.id;
    }));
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
    remember(sources, row.source.id, row.source.url, row.id);
    jobUrls.add(row.source.url);
  }
}
