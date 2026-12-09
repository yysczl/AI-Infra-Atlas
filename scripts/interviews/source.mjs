import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { byId, hash, ID, keysAre, publicUrl, requireThat, unknown, validDate } from './format.mjs';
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
  const publicationPath = join(root, 'data/publication-reading.json');
  const publication = existsSync(publicationPath) ? readJson(publicationPath)
    : { schemaVersion: 2, interviews: {}, jobs: {} };
  requireThat(keysAre(publication, ['schemaVersion', 'interviews', 'jobs']) && publication.schemaVersion === 2,
    'publication-reading.json 的格式或版本无效');
  const tracker = {
    interviews: read('interviews', 'records'), jobs: read('jobs', 'jobs'), sources: read('sources', 'sources'),
    posts: originals.posts ?? read('post-originals', 'records', true),
    descriptions: originals.descriptions ?? read('job-originals', 'jobs', true),
    recruitmentGroups: readJson(join(root, 'config/taxonomy.json')).recruitment_groups,
    publication,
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
    postBody(post.content, post.images, false);
    validateThread(post.comments, comment => row.source_ids.includes(comment.sourceId)
      && Boolean(inspectMarkdown(comment.content, new Set(), false)));
  }
  for (const job of tracker.descriptions.values()) {
    requireThat(tracker.jobs.get(job.id)?.source_id === job.sourceId && isBody(job.title)
      && ['full', 'partial'].includes(job.scope)
      && [job.content ?? null, job.responsibilities, job.requirements].every(value => value === null || isOriginalBody(value))
      && (job.content ? job.responsibilities === null && job.requirements === null : job.responsibilities || job.requirements),
    `${job.id} 原始岗位描述无效`);
    for (const value of [job.content, job.responsibilities, job.requirements]) {
      if (value) inspectMarkdown(value, new Set(), false);
    }
  }
  return tracker;
}

function sourceView(tracker, id, isPublic) {
  const row = tracker.sources.get(id);
  requireThat(row, `${id} 缺少来源`);
  if (isPublic) {
    requireThat(!row.disposition && !/登录|付费|私有|下架|移除|访问受限/.test(row.access || '')
      && !['未读', '仅页面框架'].includes(row.access), `${id} 来源当前无法公开核验`);
  }
  let url;
  try {
    url = publicUrl(row.url);
  } catch (error) {
    if (isPublic) throw error;
    url = null;
  }
  return { id: row.id, platform: row.platform, url,
    ...(!isPublic && isBody(row.archive_credit) ? { attribution: row.archive_credit } : {}) };
}

function sourceIdentity(tracker, row) {
  const visited = new Set();
  let source = tracker.sources.get(row.source_ids[0]);
  while (source?.relation === 'duplicate') {
    requireThat(!visited.has(source.id), '转载来源存在循环引用');
    visited.add(source.id);
    source = tracker.sources.get(source.related_source_id);
  }
  requireThat(source, '转载缺少原始来源');
  const url = new URL(publicUrl(source.url));
  url.hash = '';
  url.pathname = url.pathname.replace(/\/$/, '');
  return [url.href, row.comment_id ?? null, row.segment_id ?? null];
}

function postBody(content, images, isPublic) {
  requireThat(images.every(image => typeof image.file === 'string' && mediaPath.test(image.file)), '原图路径无效');
  const inline = content === null ? new Set() : inspectMarkdown(content, new Set(images.map(image => image.file)), isPublic);
  return { content, images: images.map(({ file, alt, ocr }) => ({ file, alt, ocr, inline: inline.has(file) })) };
}

function reviewContent(review, original, context) {
  requireThat(isBody(review.basis), `${context} 缺少公开依据`);
  if (review.mode === 'full') {
    requireThat(original.scope === 'full', `${context} 完整发布需要完整原文`);
    return original.content;
  }
  requireThat(review.mode === 'excerpt' && isBody(review.content) && original.content?.includes(review.content),
    `${context} 公开摘录须从原文逐字选取`);
  return review.content;
}

function selectPost(post, config) {
  if (config.post.mode === 'link') return { contentStatus: 'link', content: null, images: [] };
  requireThat(post, '公开原文需要对应的归档记录');
  const content = reviewContent(config.post, post, post.id);
  const selected = config.post.images ?? [];
  requireThat(Array.isArray(selected) && new Set(selected).size === selected.length
    && selected.every(file => post.images.some(image => image.file === file)), '公开图片须从原始图片中选取');
  const images = post.images.filter(image => selected.includes(image.file));
  requireThat(content || images.length, '公开原文须包含正文或图片');
  return { contentStatus: config.post.mode, ...postBody(content, images, true) };
}

function commentView(tracker, comment, content, contentStatus, isPublic) {
  const { id, parentId, kind, publishedAt, sourceId } = comment;
  return { id, parentId, kind, publishedAt, content, contentStatus, source: sourceView(tracker, sourceId, isPublic) };
}

function jobView(tracker, row, original, responsibilities, requirements, status, isPublic) {
  return { id: row.id, company: row.company, title: original.title, responsibilities, requirements,
    ...(original.content ? { content: original.content } : {}),
    publishedAt: row.posted_at ?? null, contentStatus: status, source: sourceView(tracker, row.source_id, isPublic) };
}

function recordView(tracker, row, title, body, comments, jobMatch, isPublic) {
  return { id: row.id, company: row.company, role: row.role, grade: row.grade, recruitmentType: row.recruitment_type,
    recruitmentGroup: tracker.recruitmentGroups[row.recruitment_type] ?? row.recruitment_type ?? unknown,
    rounds: row.rounds, interviewDate: row.interview_date ?? null, publishedAt: row.published_at ?? null,
    title, ...body, comments, jobMatch, source: sourceView(tracker, row.source_ids[0], isPublic) };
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

export function candidate(tracker, type, id) {
  const config = tracker.publication[type]?.[id];
  const row = tracker[type]?.get(id);
  requireThat(row && config && validDate(config.reviewedOn) && config.reviewedOn >= row.collected_at,
    `${id} 找不到事实或有效的审核日期`);
  if (type === 'jobs') {
    const original = tracker.descriptions.get(id);
    requireThat(original && ['full', 'excerpt'].includes(config.mode) && isBody(config.basis),
      `${id} 缺少岗位原文或公开依据`);
    if (original.content) {
      const content = reviewContent(config, original, id);
      return jobView(tracker, row, { ...original, content }, null, null, config.mode, true);
    }
    const select = field => config.mode === 'full'
      ? reviewContent(config, { scope: original.scope, content: original[field] }, id)
      : config[field] === null ? null : reviewContent({ ...config, content: config[field] },
        { content: original[field] }, `${id} ${field}`);
    return jobView(tracker, row, original, select('responsibilities'), select('requirements'), config.mode, true);
  }

  requireThat(row.unit === 'single' && row.dedup_status === 'confirmed_unique',
    `${id} 只有已去重的独立面经可以公开`);
  const post = tracker.posts.get(id);
  requireThat(config.post && (config.title === null || config.title === (post?.title ?? tracker.sources.get(row.source_ids[0]).title))
    && Array.isArray(config.comments), `${id} 缺少审核范围或标题与原帖不一致`);
  const seen = new Set();
  const reviews = new Map(config.comments.map(review => [review.id, review]));
  const comments = (post?.comments ?? []).flatMap(comment => {
    const review = reviews.get(comment.id);
    if (!review) return [];
    seen.add(comment.id);
    const content = reviewContent(review, { ...comment, scope: 'full' }, `${id} 评论 ${comment.id}`);
    return [commentView(tracker, comment, content, review.mode, true)];
  });
  requireThat(seen.size === config.comments.length, `${id} 评论审核条目无效或重复`);
  validateThread(comments, () => true);
  const match = config.jobId === null ? null : matchFor(tracker, row, config.jobId);
  return { ...recordView(tracker, row, config.title, selectPost(post, config), comments, match, true),
    reviewedOn: config.reviewedOn, identity: sourceIdentity(tracker, row) };
}

export function approved(tracker) {
  const identities = new Set();
  const select = type => Object.entries(tracker.publication[type]).flatMap(([id, entry]) => {
    requireThat(tracker[type].has(id) && ['pending', 'approved', 'withheld'].includes(entry.status), `${id} 审核状态无效`);
    if (entry.status !== 'approved') return [];
    const { identity, reviewedOn, ...view } = candidate(tracker, type, id);
    requireThat(hash({ ...view, reviewedOn: reviewedOn ?? entry.reviewedOn }) === entry.digest,
      `${id} 当前公开投影与已审核摘要不同，请重新复核`);
    if (identity) {
      const key = JSON.stringify(identity);
      requireThat(!identities.has(key), `${id} 和已公开记录属于同一来源场次`);
      identities.add(key);
    }
    return [view];
  }).sort(byId);
  return { records: select('interviews'), jobs: select('jobs') };
}

export function localReading(tracker) {
  const jobs = [...tracker.descriptions.values()].map(original => jobView(tracker, tracker.jobs.get(original.id),
    original, original.responsibilities, original.requirements, original.scope, false));
  const records = [...tracker.interviews.values()].flatMap(row => {
    const post = tracker.posts.get(row.id);
    if (!post || post.scope === 'missing') return [];
    const match = row.job_matches?.find(item => item.type === 'matched' && tracker.descriptions.has(item.job_id));
    const body = postBody(post.content, post.images, false);
    const comments = post.comments.map(comment => commentView(tracker, comment, comment.content, 'full', false));
    return [recordView(tracker, row, post.title, { ...body, contentStatus: post.scope },
      comments, match ? matchFor(tracker, row, match.job_id) : null, false)];
  });
  return { records, jobs };
}
