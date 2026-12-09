import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  byId, canonical, hash, ID, keysAre, kinds, publicUrl, requireThat, safeText, unknown, validDate,
} from './format.mjs';

export function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'));
}

function readJsonl(path, kind) {
  const rows = new Map();
  for (const [index, line] of readFileSync(path, 'utf8').split(/\r?\n/).entries()) {
    if (!line.trim()) continue;
    let row;
    try {
      row = JSON.parse(line);
    } catch {
      throw new Error(`${kind} 第 ${index + 1} 行无法解析为 JSON`);
    }
    requireThat(ID[kind].test(row?.id), `${kind} 第 ${index + 1} 行 ID 无效`);
    if (rows.has(row.id)) {
      requireThat(hash(rows.get(row.id)) === hash(row), `${row.id} 存在冲突的重复记录`);
    } else {
      rows.set(row.id, row);
    }
  }
  return rows;
}

export function loadTracker(root) {
  const read = (file, kind) => readJsonl(join(root, 'data', `${file}.jsonl`), kind);
  const publicationPath = join(root, 'data/publication.json');
  const publication = existsSync(publicationPath) ? readJson(publicationPath)
    : { schemaVersion: 1, interviews: {}, jobs: {} };
  requireThat(keysAre(publication, ['schemaVersion', 'interviews', 'jobs'])
    && publication.schemaVersion === 1, 'publication.json 的格式或版本无效');
  const tracker = {
    interviews: read('interviews', 'records'), jobs: read('jobs', 'jobs'),
    wordings: read('questions', 'occurrences'), sources: read('sources', 'sources'),
    taxonomy: readJson(join(root, 'config/taxonomy.json')),
    groups: readJson(join(root, 'config/company-list.json')).watch_groups,
    publication,
  };
  // Reject broken fact links even if the affected rows await review.
  for (const row of tracker.interviews.values()) {
    requireThat(row.source_ids?.length && row.source_ids.every(id => tracker.sources.has(id))
      && (!row.parent_source_id || tracker.sources.has(row.parent_source_id)), `${row.id} 缺少面经来源`);
  }
  for (const row of tracker.wordings.values()) {
    const interview = tracker.interviews.get(row.interview_id);
    const parent = tracker.wordings.get(row.follow_up_to);
    requireThat(interview?.source_ids.includes(row.source_id) && ID.questions.test(row.question_id)
      && (!row.follow_up_to || (parent?.interview_id === row.interview_id && parent.id < row.id)),
    `${row.id} 问法引用无效`);
  }
  for (const row of tracker.jobs.values()) {
    requireThat(tracker.sources.has(row.source_id), `${row.id} 缺少岗位来源`);
  }
  return tracker;
}

function sourceView(row) {
  requireThat(row && !row.disposition && !/登录|付费|私有|下架|移除|访问受限/.test(row.access || '')
    && !['未读', '仅页面框架'].includes(row.access), '公开来源不可用或访问范围未经确认');
  return {
    id: row.id, platform: row.platform, url: publicUrl(row.url),
    nature: /转载|转录|二手|镜像/.test(row.access) ? '转载或二手资料' : '公开来源',
  };
}

function sourceIdentity(sources, source) {
  const visited = new Set();
  while (source?.relation === 'duplicate') {
    requireThat(!visited.has(source.id), '转载来源存在循环引用');
    visited.add(source.id);
    source = sources.get(source.related_source_id);
  }
  requireThat(source, '转载缺少原始来源');
  const url = new URL(publicUrl(source.url));
  url.hash = '';
  url.pathname = url.pathname.replace(/\/$/, '');
  return url.href;
}

function metadata(tracker, row, reviewedOn) {
  const { taxonomy, groups } = tracker;
  const companyType = Object.entries(groups).find(([, companies]) => companies.includes(row.company))?.[0] || unknown;
  return {
    id: row.id, company: row.company, companyType, department: row.department, role: row.role,
    roleCategory: row.role_category, roleLabel: taxonomy.roles[row.role_category],
    recruitmentType: row.recruitment_type, recruitmentGroup: taxonomy.recruitment_groups[row.recruitment_type],
    collectedAt: row.collected_at, reviewedOn,
  };
}

function reviewedMarkdown(row, config, field) {
  const draft = config[field];
  if (draft === undefined) return {};
  requireThat(draft && ['summary', 'authorized'].includes(draft.mode), `${row.id} 缺少公开稿类型`);
  if (draft.mode === 'authorized') {
    requireThat(typeof row.republication_permission === 'string' && row.republication_permission.trim(),
      `${row.id} 缺少转载授权记录`);
  }
  return { [field]: draft };
}

export function candidate(tracker, type, id) {
  const config = tracker.publication[type]?.[id];
  const row = tracker[type]?.get(id);
  requireThat(row && config, `${id} 找不到事实或审核条目`);
  requireThat(validDate(config.reviewedOn) && config.reviewedOn >= row.collected_at, `${id} 审核日期无效`);
  const main = metadata(tracker, row, config.reviewedOn);
  if (type === 'jobs') {
    requireThat(keysAre(config, ['status', 'reviewedOn', 'digest', 'summary',
      ...(Object.hasOwn(config, 'description') ? ['description'] : [])]), `${id} JD 审核字段无效`);
    return {
      ...main, grade: row.grade, technologies: row.technologies, summary: config.summary,
      location: row.location, status: row.status, postedAt: row.posted_at, checkedAt: row.last_checked,
      applicationOpens: row.application_opens, applicationCloses: row.application_closes,
      source: sourceView(tracker.sources.get(row.source_id)),
      ...reviewedMarkdown(row, config, 'description'),
    };
  }

  requireThat(keysAre(config, ['status', 'reviewedOn', 'digest', 'sourceIds', 'wordings', 'projectFollowups', 'commentNotes',
    ...(Object.hasOwn(config, 'reading') ? ['reading'] : [])]),
    `${id} 面经审核字段无效`);
  requireThat(row.unit === 'single' && row.dedup_status === 'confirmed_unique',
    `${id} 只有已去重并可归属的独立面经可以公开`);
  requireThat(Array.isArray(config.sourceIds) && config.sourceIds.includes(row.source_ids[0])
    && config.sourceIds.every(sid => row.source_ids.includes(sid)), `${id} 公开来源与面经不一致`);
  const sources = [...new Set([row.source_ids[0], ...config.sourceIds])].map(sid => sourceView(tracker.sources.get(sid)));
  const match = config.reading?.jobMatch;
  if (match) {
    const job = tracker.jobs.get(match.id);
    requireThat(job && job.company === row.company && row.company !== unknown, `${id} 岗位关联缺少同公司来源`);
  }
  const wordings = Object.entries(config.wordings).map(([oid, wording]) => {
    const item = tracker.wordings.get(oid);
    requireThat(item?.interview_id === id && config.sourceIds.includes(item.source_id)
      && row.rounds.includes(item.round) && Object.hasOwn(kinds, item.kind), `${oid} 未找到匹配的问法、轮次或来源`);
    return {
      id: oid, questionId: item.question_id, title: item.question,
      tags: Object.fromEntries(item.tags.map(tag => [tag, tracker.taxonomy.topics[tag]])),
      sourceId: item.source_id, wording, kind: item.kind, round: item.round,
      followUpTo: Object.hasOwn(config.wordings, item.follow_up_to) ? item.follow_up_to : null,
      collectedAt: item.collected_at ?? row.collected_at,
    };
  }).sort(byId);
  // These keys are used only to reject duplicate publication, never emitted.
  const source = tracker.sources.get(row.source_ids[0]);
  return {
    ...main, grade: row.grade, rounds: row.rounds, interviewDate: row.interview_date, publishedAt: row.published_at,
    sources, wordings, projectFollowups: config.projectFollowups, commentNotes: config.commentNotes,
    ...reviewedMarkdown(row, config, 'reading'),
    identity: [sourceIdentity(tracker.sources, source), row.comment_id ?? null, row.segment_id ?? null],
  };
}

export function approved(tracker) {
  const identities = new Set();
  const select = type => Object.entries(tracker.publication[type]).flatMap(([id, entry]) => {
    requireThat(tracker[type].has(id) && ['pending', 'approved', 'withheld'].includes(entry.status),
      `${id} 审核状态无效或事实记录不存在`);
    if (entry.status !== 'approved') return [];
    const { identity, ...view } = candidate(tracker, type, id);
    requireThat(hash(view) === entry.digest, `${id} 当前公开投影与已审核摘要不同，请重新复核`);
    if (identity) {
      const key = JSON.stringify(identity);
      requireThat(!identities.has(key), `${id} 和已公开记录属于同一来源场次`);
      identities.add(key);
    }
    return [canonical(view)];
  }).sort(byId);
  return { records: select('interviews'), jobs: select('jobs') };
}
