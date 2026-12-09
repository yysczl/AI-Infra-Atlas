import { byId, canonical, compareText, hash, unknown } from './format.mjs';
import { validateDetails } from './validate.mjs';

const markdownText = text => text.replace(/[\\`*_{}\[\]()#!|]/g, '\\$&');
const sourceLink = (label, source) => `- [${markdownText(label)} · ${markdownText(source.platform)}](<${source.url}>)`;

function legacyContent(row) {
  const sections = row.rounds.flatMap(round => {
    const items = row.wordings.filter(item => item.round === round);
    if (!items.length) return [];
    const lines = items.map((item, index) => {
      const parent = items.findIndex(other => other.id === item.followUpTo);
      const prefix = parent >= 0 ? `追问第 ${parent + 1} 项：` : item.followUpTo ? '延续前一轮的追问：' : '';
      return `${index + 1}. ${prefix}${markdownText(item.wording)}`;
    });
    return [`### ${markdownText(round)}\n\n${lines.join('\n')}`];
  });
  if (row.projectFollowups.length) {
    sections.push(row.projectFollowups.map(markdownText).join('\n\n'));
  }
  return sections.join('\n\n') || '暂无已审核的面试正文。';
}

function article(row, job) {
  const [main, ...others] = row.sources;
  const reading = row.reading;
  const sections = ['## 面经正文'];
  if (row.grade === 'C') sections.push('根据公开题单或转述整理。发帖者是否亲历尚未确认。');
  sections.push(reading?.content ?? legacyContent(row));

  const comments = reading?.comments ?? row.commentNotes
    .filter(note => note !== '复核时原帖未显示可见评论。')
    .map(note => ({ kind: 'discussion', content: markdownText(note), sourceId: main.id }));
  if (comments.length) {
    sections.push('## 评论区补充');
    for (const { kind, content } of comments) {
      const label = kind === 'author' ? '原帖作者补充' : '评论者补充';
      sections.push(`### ${label}\n\n${content}`);
    }
  }

  if (job) {
    const match = reading.jobMatch;
    const lines = [`### ${markdownText(job.role)}`];
    const context = [job.department, job.recruitmentType, job.location].filter(value => value !== unknown);
    if (context.length) lines.push(markdownText(context.join(' · ')));
    lines.push(match.type === 'reference' ? `**参考岗位描述。** ${markdownText(match.note)}` : markdownText(match.note));
    lines.push(job.description?.content ?? markdownText(job.summary));
    sections.push('## 岗位描述（JD）', ...lines);
  }

  const commentIds = new Set(comments.map(item => item.sourceId));
  const links = [sourceLink(row.grade === 'B' ? '原始面经评论' : '原始面经', main)];
  for (const source of others) {
    links.push(sourceLink(commentIds.has(source.id) ? '评论或补充' : '补充来源', source));
  }
  if (commentIds.has(main.id)) links.push(sourceLink('原帖内的评论或补充', main));
  if (job) links.push(sourceLink('招聘 JD', job.source));

  const searchable = sections.join('\n\n');
  return { body: `${searchable}\n\n## 信息来源\n\n${links.join('\n')}\n`, searchable };
}

export function buildSnapshot(details) {
  validateDetails(details);
  const files = new Map();
  const jobs = new Map(details.jobs.map(row => [row.id, row]));
  const rows = details.records.map(row => ({
    id: row.id, company: row.company, role: row.role, title: row.reading?.title ?? null,
    recruitmentType: row.recruitmentType, recruitmentGroup: row.recruitmentGroup, rounds: row.rounds,
    interviewDate: row.interviewDate, publishedAt: row.publishedAt,
  })).sort((a, b) => compareText(b.interviewDate || b.publishedAt || '', a.interviewDate || a.publishedAt || '') || byId(a, b));

  const records = new Map(details.records.map(row => [row.id, row]));
  const search = rows.map(summary => {
    const row = records.get(summary.id);
    const job = jobs.get(row.reading?.jobMatch?.id);
    if (job) files.set(`jobs/${job.id}.json`, job);
    const { body, searchable } = article(row, job);
    files.set(`records/${row.id}.json`, row);
    files.set(`records/${row.id}.md`, body);
    return { id: row.id, title: `${row.company} — ${row.role}`, subtitle: summary.title,
      terms: [row.department, row.recruitmentType, searchable].join(' ').replace(/\s+/g, ' ') };
  });

  files.set('records/index.json', rows);
  files.set('search-index.json', search);
  files.set('manifest.json', {
    schemaVersion: 2,
    version: hash(Object.fromEntries(files)).slice(0, 20),
    counts: { records: rows.length },
    files: { records: 'records/index.json', search: 'search-index.json' },
  });
  return new Map([...files].map(([path, data]) => [path, typeof data === 'string'
    ? data : `${JSON.stringify(canonical(data), null, 2)}\n`]));
}
