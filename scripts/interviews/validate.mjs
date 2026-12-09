import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import { ID, keysAre, publicUrl, requireThat, safeText, validDate } from './format.mjs';

export const mediaPath = /^media\/[a-f0-9]{64}\.(png|jpe?g|webp|gif)$/;
const commentId = /^[\w-]{1,100}$/;
const markdown = unified().use(remarkParse).use(remarkGfm).use(remarkMath);
const contact = /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]|\b(?:Bearer|Cookie|Token)\s*[:=]|\b1[3-9]\d{9}\b|[\w.+-]+@[\w.-]+\.[a-z]{2,}/i;
const optionalDate = value => value === null || validDate(value);
const isList = (value, test) => Array.isArray(value) && value.every(test);
export function timestamp(value) {
  return optionalDate(value) || (typeof value === 'string' && validDate(value.slice(0, 10))
    && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})$/.test(value)
    && !Number.isNaN(Date.parse(value)));
}
export const isBody = value => typeof value === 'string' && Boolean(value.trim()) && !value.includes('\0');
export const isOriginalBody = value => isBody(value) && !/^(?:请(?:前往|到|查看)原帖(?:阅读|查看)?(?:完整)?(?:正文|原文)?|待补充(?:正文|原文)|暂无(?:正文|原文|岗位描述)|原文待补|仅保存链接)[。.!！\s]*$/u.test(value.trim());

export function publicSourceOk(source) {
  try {
    return keysAre(source, ['id', 'platform', 'url']) && ID.sources.test(source.id)
      && safeText(source.platform, 100) && source.url === publicUrl(source.url);
  } catch {
    return false;
  }
}

export function inspectMarkdown(value, media, isPublic) {
  requireThat(isOriginalBody(value) && (!isPublic || !contact.test(value)), '正文为空、含有占位文字或不得公开的信息');
  const inline = new Set();
  function visit(node) {
    if (node.type === 'image') {
      requireThat(media.has(node.url), 'Markdown 图片未登记在原图列表中');
      inline.add(node.url);
    }
    if (node.type === 'imageReference') {
      requireThat(false, '图片请使用正文内的 media/… 链接');
    }
    if (isPublic) {
      requireThat(node.type !== 'html', '公开 Markdown 不支持 HTML');
      if (['link', 'definition'].includes(node.type)) {
        const target = node.url;
        const allowed = target.startsWith('#') && !target.startsWith('#/')
          || /^https?:\/\//.test(target) && target === publicUrl(target);
        requireThat(allowed, '公开 Markdown 链接存在私有路径或未核验参数');
      }
    }
    node.children?.forEach(visit);
  }
  visit(markdown.parse(value));
  return inline;
}

export function validateThread(comments, check) {
  const visited = new Set();
  requireThat(isList(comments, comment => {
    if (!comment || !commentId.test(comment.id) || typeof comment.id !== 'string' || visited.has(comment.id)
      || (comment.parentId !== null && !visited.has(comment.parentId))
      || !['author', 'discussion'].includes(comment.kind) || !timestamp(comment.publishedAt) || !check(comment)) return false;
    visited.add(comment.id);
    return true;
  }), '评论字段无效，或回复缺少排在前面的上级评论');
}

const fields = [
  'id', 'company', 'role', 'grade', 'recruitmentType', 'recruitmentGroup', 'rounds', 'interviewDate', 'publishedAt',
  'title', 'content', 'contentStatus', 'images', 'comments', 'jobMatch', 'source',
];

export function validateDetails({ records, jobs }, isPublic) {
  const sourceOk = source => isPublic ? publicSourceOk(source) : source && ID.sources.test(source.id);
  const jobIds = new Map();
  for (const job of jobs) {
    requireThat(keysAre(job, ['id', 'company', 'title', 'responsibilities', 'requirements', 'publishedAt', 'contentStatus', 'source',
      ...(Object.hasOwn(job, 'content') ? ['content'] : [])])
      && ID.jobs.test(job.id) && !jobIds.has(job.id) && sourceOk(job.source)
      && [job.title, job.company].every(value => safeText(value, 240))
      && optionalDate(job.publishedAt) && ['full', 'excerpt', 'partial'].includes(job.contentStatus)
      && (!isPublic || job.contentStatus !== 'partial')
      && (job.content || job.responsibilities !== null || job.requirements !== null), '岗位阅读数据无效');
    for (const value of [job.content ?? null, job.responsibilities, job.requirements]) {
      if (value !== null) inspectMarkdown(value, new Set(), isPublic);
    }
    jobIds.set(job.id, job);
  }
  const ids = new Set();
  for (const row of records) {
    requireThat(keysAre(row, fields) && ID.records.test(row.id) && !ids.has(row.id)
      && ['A', 'B', 'C'].includes(row.grade)
      && [row.company, row.role, row.recruitmentType, row.recruitmentGroup].every(value => safeText(value, 240))
      && isList(row.rounds, value => safeText(value, 120))
      && optionalDate(row.interviewDate) && optionalDate(row.publishedAt)
      && (row.title === null || (isPublic ? safeText(row.title, 300) : isBody(row.title))) && sourceOk(row.source)
      && ['link', 'missing', 'full', 'excerpt', 'partial'].includes(row.contentStatus)
      && (!isPublic || !['missing', 'partial'].includes(row.contentStatus))
      && isList(row.images, image => keysAre(image, ['file', 'alt', 'ocr', 'inline'])
        && typeof image.file === 'string' && mediaPath.test(image.file) && typeof image.alt === 'string'
        && (!isPublic || !contact.test(image.alt))
        && (image.ocr === null || isBody(image.ocr)) && typeof image.inline === 'boolean')
      && (!['link', 'missing'].includes(row.contentStatus) || (row.content === null && !row.images.length))
      && (!['full', 'excerpt', 'partial'].includes(row.contentStatus) || (isBody(row.content) || row.images.length > 0)),
    `${row.id} 面经阅读数据无效`);
    ids.add(row.id);
    const media = new Set(row.images.map(image => image.file));
    const embedded = row.content === null ? new Set() : inspectMarkdown(row.content, media, isPublic);
    requireThat(row.images.every(image => image.inline === embedded.has(image.file)
      && (image.ocr === null || !isPublic || !contact.test(image.ocr))), `${row.id} 图片或识别文本无效`);
    validateThread(row.comments, comment =>
      keysAre(comment, ['id', 'parentId', 'kind', 'publishedAt', 'content', 'contentStatus', 'source'])
      && ['full', 'excerpt'].includes(comment.contentStatus) && sourceOk(comment.source)
      && Boolean(inspectMarkdown(comment.content, new Set(), isPublic)));
    if (row.jobMatch !== null) {
      const match = row.jobMatch;
      const job = jobIds.get(match.id);
      requireThat(keysAre(match, ['id', 'type']) && match.type === 'matched'
        && job?.company === row.company, `${row.id} 缺少匹配岗位`);
    }
  }
}
