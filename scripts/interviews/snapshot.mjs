import { createHash } from 'node:crypto';
import { lstatSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { byId, canonical, compareText, hash, requireThat } from './format.mjs';
import { mediaPath, validateDetails } from './validate.mjs';

export function mediaExtension(bytes) {
  const header = bytes.toString('ascii', 0, 12);
  if (bytes.subarray(0, 8).toString('hex') === '89504e470d0a1a0a') return 'png';
  if (bytes.subarray(0, 3).toString('hex') === 'ffd8ff') return 'jpeg';
  if (/^GIF8[79]a/.test(header)) return 'gif';
  if (header.startsWith('RIFF') && header.slice(8) === 'WEBP') return 'webp';
  return null;
}

export function readMedia(directory, path) {
  requireThat(mediaPath.test(path), '图片路径无效');
  const file = join(directory, path);
  requireThat(lstatSync(dirname(file)).isDirectory() && lstatSync(file).isFile(), '图片目录和文件必须是实际文件');
  const bytes = readFileSync(file);
  const extension = path.split('.').at(-1);
  requireThat(mediaExtension(bytes) === (extension === 'jpg' ? 'jpeg' : extension)
    && path.includes(createHash('sha256').update(bytes).digest('hex')), `图片格式或摘要无效 ${path}`);
  return bytes;
}

export function buildSnapshot(details, directory, { isPublic = true } = {}) {
  const jobs = new Map(details.jobs.map(row => [row.id, row]));
  const records = details.records.map(row => row.jobMatch && (row.jobMatch.type !== 'matched' || !jobs.has(row.jobMatch.id))
    ? { ...row, jobMatch: null } : row);
  validateDetails({ records, jobs: details.jobs }, isPublic);

  const files = new Map();
  const put = (path, data) => files.set(path, `${JSON.stringify(canonical(data), null, 2)}\n`);
  const rows = records.map(({ id, company, role, title, recruitmentType, recruitmentGroup, rounds, interviewDate, publishedAt, contentStatus }) =>
    ({ id, company, role, title, recruitmentType, recruitmentGroup, rounds, interviewDate, publishedAt, contentStatus }))
    .sort((a, b) => compareText(b.interviewDate || b.publishedAt || '', a.interviewDate || a.publishedAt || '') || byId(a, b));

  const byRecordId = new Map(records.map(row => [row.id, row]));
  const search = rows.map(summary => {
    const row = byRecordId.get(summary.id);
    const job = jobs.get(row.jobMatch?.id);
    if (job) put(`jobs/${job.id}.json`, job);
    put(`records/${row.id}.json`, row);
    for (const image of row.images) {
      if (!files.has(image.file)) files.set(image.file, readMedia(directory, image.file));
    }
    return { id: row.id, title: `${row.company} — ${row.role}`, subtitle: row.title,
      terms: [row.recruitmentType, row.content, ...row.images.map(image => image.ocr)].filter(Boolean).join(' ').replace(/\s+/g, ' ') };
  });

  put('records/index.json', rows);
  put('search-index.json', search);
  put('manifest.json', {
    schemaVersion: 3,
    version: hash([...files].map(([name, body]) => [name, typeof body === 'string' ? body : name])).slice(0, 20),
    counts: { records: rows.length },
    files: { records: 'records/index.json', search: 'search-index.json' },
  });
  return files;
}
