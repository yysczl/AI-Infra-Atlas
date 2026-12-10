import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { hash, ID, publicUrl, requireThat, unknown } from './format.mjs';
import { inspectMarkdown, isBody, isOriginalBody, mediaPath, validateThread } from './validate.mjs';

export const readJson = path => JSON.parse(readFileSync(path, 'utf8'));

function readJsonl(path, kind, optional = false) {
  const rows = new Map();
  if (optional && !existsSync(path)) return rows;
  for (const [index, line] of readFileSync(path, 'utf8').split(/\r?\n/).entries()) {
    if (!line.trim()) continue;
    let row;
    try {
      row = JSON.parse(line);
    } catch {
      throw new Error(`${kind} 第 ${index + 1} 行无法解析为 JSON`);
    }
    requireThat(ID[kind].test(row?.id), `${kind} 第 ${index + 1} 行 ID 无效`);
    if (rows.has(row.id)) requireThat(hash(rows.get(row.id)) === hash(row), `${row.id} 存在冲突的重复记录`);
    else rows.set(row.id, row);
  }
  return rows;
}

export function loadTracker(root, originals = {}) {
  const read = (file, kind, optional) => readJsonl(join(root, 'data', `${file}.jsonl`), kind, optional);
  const tracker = {
    interviews: read('interviews', 'records'), jobs: read('jobs', 'jobs'), sources: read('sources', 'sources'),
    posts: originals.posts ?? read('post-originals', 'records', true),
    descriptions: originals.descriptions ?? read('job-originals', 'jobs', true),
    recruitmentGroups: readJson(join(root, 'config/taxonomy.json')).recruitment_groups,
  };
  for (const row of tracker.interviews.values()) {
    requireThat(row.source_ids?.length && row.source_ids.every(id => tracker.sources.has(id))
      && (!row.parent_source_id || tracker.sources.has(row.parent_source_id)), `${row.id} 缺少面经来源`);
    for (const match of row.job_matches ?? []) {
      requireThat(tracker.jobs.has(match.job_id) && ['matched', 'reference'].includes(match.type),
        `${row.id} 岗位关联无效`);
    }
  }
  for (const row of tracker.jobs.values()) {
    requireThat(tracker.sources.has(row.source_id), `${row.id} 缺少岗位来源`);
  }
  for (const post of tracker.posts.values()) {
    const row = tracker.interviews.get(post.id);
    requireThat(row && post.sourceId === row.source_ids[0] && isBody(post.title)
      && ['full', 'partial', 'missing'].includes(post.scope)
      && Array.isArray(post.images) && (post.content === null || isOriginalBody(post.content))
      && post.content?.trim() !== post.title.trim()
      && (post.scope === 'missing' ? post.content === null && !post.images.length : post.content || post.images.length),
    `${post.id} 原帖归档无效`);
    postBody(post.content, post.images);
    validateThread(post.comments, comment => row.source_ids.includes(comment.sourceId)
      && Boolean(inspectMarkdown(comment.content, new Set())));
  }
  for (const job of tracker.descriptions.values()) {
    requireThat(tracker.jobs.get(job.id)?.source_id === job.sourceId && isBody(job.title)
      && ['full', 'partial'].includes(job.scope)
      && [job.content ?? null, job.responsibilities, job.requirements].every(value => value === null || isOriginalBody(value))
      && (job.content ? job.responsibilities === null && job.requirements === null : job.responsibilities || job.requirements),
    `${job.id} 原始岗位描述无效`);
    for (const value of [job.content, job.responsibilities, job.requirements]) {
      if (value) inspectMarkdown(value, new Set());
    }
  }
  return tracker;
}

function sourceView(tracker, id) {
  const row = tracker.sources.get(id);
  requireThat(row, `${id} 缺少来源`);
  return { id, platform: row.platform, url: publicUrl(row.url),
    ...(isBody(row.archive_credit) ? { attribution: row.archive_credit } : {}) };
}

function postBody(content, images) {
  requireThat(images.every(image => typeof image.file === 'string' && mediaPath.test(image.file)), '原图路径无效');
  const inline = content === null ? new Set() : inspectMarkdown(content, new Set(images.map(image => image.file)));
  return { content, images: images.map(({ file, alt, ocr }) => ({ file, alt, ocr, inline: inline.has(file) })) };
}

function commentView(tracker, comment, content, contentStatus) {
  const { id, parentId, kind, publishedAt, sourceId } = comment;
  return { id, parentId, kind, publishedAt, content, contentStatus, source: sourceView(tracker, sourceId) };
}

function jobView(tracker, row, original, responsibilities, requirements, status) {
  return { id: row.id, company: row.company, title: original.title, responsibilities, requirements,
    ...(original.content ? { content: original.content } : {}),
    publishedAt: row.posted_at ?? null, contentStatus: status, source: sourceView(tracker, row.source_id) };
}

function recordView(tracker, row, title, body, comments, jobMatch) {
  return { id: row.id, company: row.company, role: row.role, grade: row.grade, recruitmentType: row.recruitment_type,
    recruitmentGroup: tracker.recruitmentGroups[row.recruitment_type] ?? row.recruitment_type ?? unknown,
    rounds: row.rounds, interviewDate: row.interview_date ?? null, publishedAt: row.published_at ?? null,
    title, ...body, comments, jobMatch, source: sourceView(tracker, row.source_ids[0]) };
}

function matchFor(tracker, row, id) {
  const job = tracker.jobs.get(id);
  const match = row.job_matches?.find(item => item.job_id === id);
  requireThat(job && match && row.company === job.company && row.company !== unknown, `${row.id} 缺少同公司岗位关联`);
  if (match.type === 'matched') {
    requireThat(isBody(match.evidence)
      && (row.department === job.department || [row.department, job.department].includes(unknown))
      && (row.recruitment_type === job.recruitment_type
        || tracker.recruitmentGroups[row.recruitment_type] && tracker.recruitmentGroups[row.recruitment_type] === tracker.recruitmentGroups[job.recruitment_type]),
    `${row.id} 岗位关联缺少证据，或部门、招聘类型不一致`);
  }
  return { id, type: match.type };
}

export function readingData(tracker) {
  const jobs = [...tracker.descriptions.values()].map(original => jobView(tracker, tracker.jobs.get(original.id),
    original, original.responsibilities, original.requirements, original.scope));
  const records = [...tracker.interviews.values()].flatMap(row => {
    const post = tracker.posts.get(row.id);
    if (!post || post.scope === 'missing') return [];
    const match = row.job_matches?.find(item => item.type === 'matched' && tracker.descriptions.has(item.job_id));
    const body = postBody(post.content, post.images);
    const comments = post.comments.map(comment => commentView(tracker, comment, comment.content, 'full'));
    return [recordView(tracker, row, post.title, { ...body, contentStatus: post.scope },
      comments, match ? matchFor(tracker, row, match.job_id) : null)];
  });
  return { records, jobs };
}
