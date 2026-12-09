import { createHash } from 'node:crypto';
import { existsSync, linkSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { byId, hash, ID, requireThat } from './format.mjs';
import { buildSnapshot, mediaExtension, readMedia } from './snapshot.mjs';
import { loadTracker, localReading, readJson } from './source.mjs';
import { isBody, timestamp } from './validate.mjs';

const tables = { post: ['posts', 'records', 'post-originals'], job: ['descriptions', 'jobs', 'job-originals'] };
const coverage = { missing: 0, partial: 1, full: 2 };

export function archiveOriginals(root, type, input) {
  requireThat(Object.hasOwn(tables, type), '原文类型须为 post 或 job');
  const [key, kind, name] = tables[type];
  const rows = Array.isArray(input) ? input : [input];
  const data = join(root, 'data');
  const lock = join(data, '.archive-lock');
  mkdirSync(lock);
  const staging = join(lock, name);
  try {
    const tracker = loadTracker(root);
    const originals = new Map(tracker[key]);
    const revisions = new Map();
    const seen = new Set();
    for (const row of rows) {
      requireThat(ID[kind].test(row?.id) && !seen.has(row.id) && isBody(row.archiveBasis)
        && row.collectedAt && timestamp(row.collectedAt) && row.updatedAt && timestamp(row.updatedAt),
      '原文须有唯一的既有 ID、采集时间、核验时间和本地归档依据');
      seen.add(row.id);
      const previous = originals.get(row.id);
      if (previous && hash(previous) === hash(row)) continue;
      requireThat(!previous || coverage[row.scope] >= coverage[previous.scope], `${row.id} 原文完整度下降，需复核后再更新`);
      if (previous) revisions.set(row.id, previous);
      originals.set(row.id, row);
    }
    const updated = loadTracker(root, { [key]: originals });
    if (type === 'post') {
      for (const row of rows) for (const image of row.images ?? []) readMedia(data, image.file);
    }
    buildSnapshot(localReading(updated), data, { isPublic: false });
    if (!rows.some(row => originals.get(row.id) !== tracker[key].get(row.id))) return rows.length;

    for (const [id, previous] of revisions) {
      const directory = join(data, 'revisions', id);
      mkdirSync(directory, { recursive: true, mode: 0o700 });
      const file = join(directory, `${hash(previous)}.json`);
      if (!existsSync(file)) writeFileSync(file, JSON.stringify(previous, null, 2) + '\n', { flag: 'wx', mode: 0o600 });
    }
    writeFileSync(staging, [...originals.values()].sort(byId).map(row => JSON.stringify(row) + '\n').join(''), { mode: 0o600 });
    renameSync(staging, join(data, `${name}.jsonl`));
    return rows.length;
  } finally {
    rmSync(lock, { recursive: true, force: true });
  }
}

export function archiveMedia(root, path) {
  const bytes = readFileSync(path);
  const extension = mediaExtension(bytes);
  requireThat(extension, '只支持 PNG、JPEG、GIF 和 WebP 原图');
  const digest = createHash('sha256').update(bytes).digest('hex');
  const data = join(root, 'data');
  const media = join(data, 'media');
  mkdirSync(media, { recursive: true, mode: 0o700 });
  const file = `media/${digest}.${extension}`;
  const staging = mkdtempSync(join(media, '.archive-'));
  try {
    const temporary = join(staging, 'image');
    writeFileSync(temporary, bytes, { flag: 'wx', mode: 0o600 });
    linkSync(temporary, join(data, file));
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
    readMedia(data, file);
  } finally {
    rmSync(staging, { recursive: true, force: true });
  }
  return file;
}

export function archiveStatus(root, tracker) {
  const file = join(root, 'data/backfill.json');
  const reviews = existsSync(file) ? readJson(file) : {};
  const counts = { full: 0, partial: 0, missing: 0 };
  const pending = [];
  for (const row of [...tracker.interviews.values()].sort(byId)) {
    const post = tracker.posts.get(row.id);
    const scope = post?.scope ?? 'missing';
    counts[scope] += 1;
    const review = reviews[row.id];
    const job = row.job_matches?.find(match => match.type === 'matched' && tracker.descriptions.has(match.job_id));
    if (scope !== 'full' || !['checked', 'none'].includes(review?.comments?.status) || tracker.descriptions.get(job?.job_id)?.scope !== 'full') {
      pending.push({
        id: row.id, company: row.company, role: row.role, scope, commentsSaved: post?.comments.length ?? 0,
        jobScope: tracker.descriptions.get(job?.job_id)?.scope ?? 'missing',
        source: tracker.sources.get(row.source_ids[0]).url, review: review ?? null,
      });
    }
  }
  return { total: tracker.interviews.size, ...counts,
    commentsSaved: new Set([...tracker.posts.values()].flatMap(post => post.comments.map(comment => comment.sourceId))).size,
    jobsArchived: tracker.descriptions.size, pending };
}
