import { learningLinks } from '../../src/features/interviews/learning.js';
import { byId, canonical, companyId, compareText, hash, kinds, reportTypes, unknown } from './format.mjs';
import { validateDetails } from './validate.mjs';

const ordered = values => [...new Set(values.filter(Boolean))].sort();
const latest = (a, b) => compareText(b.sortDate || '', a.sortDate || '') || byId(a, b);
const byCount = (a, b) => b.count - a.count || compareText(a.label, b.label);
const pick = (row, keys) => Object.fromEntries(keys.map(key => [key, row[key]]));
const summaryFields = [
  'id', 'company', 'companyType', 'department', 'role', 'roleCategory', 'roleLabel',
  'recruitmentType', 'recruitmentGroup', 'collectedAt', 'grade',
];
const titleFor = row => `${row.company === unknown ? '公司未明确' : row.company} · ${row.role}`;
const searchTerms = (...values) => ordered(values.flat(Infinity)).join(' ');
const dateOf = row => row.interviewDate || row.publishedAt || row.collectedAt;

function distribution(rows, getEntries) {
  const counts = new Map();
  for (const row of rows) {
    for (const label of new Set(getEntries(row))) counts.set(label, (counts.get(label) || 0) + 1);
  }
  return [...counts].map(([label, count]) => ({ label, count })).sort(byCount);
}

function recruitmentDistribution(rows) {
  const counts = distribution(rows, row => [row.recruitmentGroup]);
  const labels = [...new Set(['校招', '社招', '实习', ...counts.map(row => row.label)])];
  return labels.map(label => ({ label, count: counts.find(row => row.label === label)?.count || 0 }));
}

function group(items, key) {
  const map = new Map();
  for (const item of items) {
    const id = key(item);
    if (!map.has(id)) map.set(id, []);
    map.get(id).push(item);
  }
  return map;
}

function markdownText(text) {
  return text.replace(/[\\`*_{}\[\]()#!|]/g, '\\$&');
}

function recordMarkdown(row) {
  const lines = [];
  for (const round of row.rounds) {
    const items = row.wordings.filter(item => item.round === round);
    if (!items.length) continue;
    lines.push(`## ${markdownText(round)}`, '');
    const children = group(items, item => item.followUpTo);
    const write = (item, depth) => {
      lines.push(`${'  '.repeat(depth)}- **${kinds[item.kind]}** · [${markdownText(item.wording)}](#/interviews/questions/${item.questionId})`);
      for (const child of children.get(item.id) || []) write(child, depth + 1);
    };
    for (const item of items.filter(item => !item.followUpTo || !items.some(parent => parent.id === item.followUpTo))) {
      write(item, 0);
    }
    lines.push('');
  }
  const crossRound = row.wordings.filter(item => item.followUpTo
    && row.wordings.find(parent => parent.id === item.followUpTo)?.round !== item.round);
  if (crossRound.length) {
    lines.push('## 跨轮次追问', '', ...crossRound.map(item => {
      const parent = row.wordings.find(other => other.id === item.followUpTo);
      return `- ${markdownText(item.wording)} · 关联[${markdownText(parent.title)}](#/interviews/questions/${parent.questionId})`;
    }), '');
  }
  for (const [title, items] of [['项目追问脉络', row.projectFollowups], ['评论区补充', row.commentNotes]]) {
    if (items.length) lines.push(`## ${title}`, '', ...items.map(item => `- ${markdownText(item)}`), '');
  }
  return lines.length ? `${lines.join('\n').trim()}\n` : '## 面试问题\n\n暂无已审核的公开问法。\n';
}

function shiftDay(day, offset) {
  const date = new Date(`${day}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + offset);
  return date.toISOString().slice(0, 10);
}
function periodOf(day, type) {
  if (type === 'daily') return day;
  if (type === 'monthly') return `${day.slice(0, 7)}-01`;
  return shiftDay(day, -((new Date(day).getUTCDay() + 6) % 7));
}
function previousPeriod(day, type) {
  return periodOf(shiftDay(day, -1), type);
}
function reportDistribution(current, previous) {
  const counts = new Map(previous.map(({ label, count }) => [label, count]));
  const now = new Map(current.map(({ label, count }) => [label, count]));
  return ordered([...counts.keys(), ...now.keys()]).map(label => {
    const count = now.get(label) || 0;
    return { label, count, previous: counts.get(label) || 0 };
  }).sort(byCount);
}
function distributionMarkdown(rows, comparable) {
  if (!rows.length) return ['本期没有可统计的样本。'];
  const headings = comparable ? ['考点或技能', '本期', '上期', '变化'] : ['考点或技能', '本期'];
  const table = cells => `| ${cells.join(' | ')} |`;
  return [table(headings), table(headings.map(() => '---')), ...rows.slice(0, 12).map(row => {
    const change = row.count - row.previous;
    const cells = [markdownText(row.label), row.count];
    return table(comparable ? [...cells, row.previous, change > 0 ? `+${change}` : change] : cells);
  })];
}

function buildReports(records, jobs, tagsOf, files) {
  const reports = [];
  for (const [type, label] of Object.entries(reportTypes)) {
    const interviews = group(records, row => periodOf(row.collectedAt, type));
    const positions = group(jobs, row => periodOf(row.collectedAt, type));
    for (const period of ordered([...interviews.keys(), ...positions.keys()])) {
      const id = `${type}-${period}`;
      const rows = interviews.get(period) || [];
      const openings = positions.get(period) || [];
      const end = ordered([...rows, ...openings].map(row => row.collectedAt)).at(-1);
      const previous = previousPeriod(period, type);
      const priorRows = interviews.get(previous) || [];
      const priorJobs = positions.get(previous) || [];
      const tech = distribution(rows, tagsOf);
      const skills = distribution(openings, row => row.technologies);
      const techRows = reportDistribution(tech, priorRows.length ? distribution(priorRows, tagsOf) : []);
      const skillRows = reportDistribution(skills, priorJobs.length ? distribution(priorJobs, row => row.technologies) : []);
      const displayPeriod = type === 'monthly' ? period.slice(0, 7) : period;
      const title = `${displayPeriod}${type === 'weekly' ? ' 起' : ''} · ${label}`;
      const summary = { id, title, type, periodStart: period, periodEnd: end, sortDate: period, recordCount: rows.length, jobCount: openings.length };
      reports.push(summary);
      files.set(`reports/${id}.json`, summary);
      const body = [
        '## 数据范围', '',
        `按 Asia/Shanghai 采集日期统计 ${period} 至 ${end} 的已审核样本，共 ${rows.length} 条独立面经、${openings.length} 条岗位。缺少上期公开样本时只展示本期计数，不能据此推断市场变化。`, '',
        '## 技术考点', '',
        ...(priorRows.length ? [`相邻上期起始 ${previous}，共 ${priorRows.length} 条独立面经。标签按每条面经去重。`, ''] : []),
        ...distributionMarkdown(techRows, priorRows.length > 0), '',
        '## 岗位技能需求', '',
        ...(priorJobs.length ? [`相邻上期起始 ${previous}，共 ${priorJobs.length} 条岗位。技能按每条岗位去重。`, ''] : []),
        ...distributionMarkdown(skillRows, priorJobs.length > 0), '',
      ];
      if (rows.length) body.push('## 本期收录面经', '', ...rows.map(row => `- [${markdownText(titleFor(row))}](#/interviews/records/${row.id})`), '');
      if (openings.length) body.push('## 本期收录岗位', '', ...openings.map(row => `- [${markdownText(titleFor(row))}](#/interviews/jobs/${row.id})`), '');
      files.set(`reports/${id}.md`, body.join('\n'));
    }
  }
  return reports.sort(latest);
}

export function buildSnapshot(details) {
  validateDetails(details);
  const records = [...details.records].sort(byId);
  const jobs = [...details.jobs].sort(byId);
  const files = new Map();
  const relevance = new Map();
  const tagsOf = row => row.wordings.flatMap(item => Object.values(item.tags));
  const namedCompany = row => row.company !== unknown;
  const companyKey = row => namedCompany(row) ? companyId(row.company) : null;
  function recordSummary(row) {
    return {
      ...pick(row, summaryFields), companyId: companyKey(row), title: titleFor(row), sortDate: dateOf(row),
      ...pick(row, ['interviewDate', 'publishedAt', 'rounds']), wordingsCount: row.wordings.length,
      platforms: ordered(row.sources.map(source => source.platform)), tags: ordered(tagsOf(row)),
    };
  }
  const recordSummaries = records.map(recordSummary).sort(latest);
  const jobSummaries = jobs.map(row => ({
    ...pick(row, summaryFields), companyId: companyKey(row), title: titleFor(row), sortDate: row.postedAt || row.collectedAt,
    ...pick(row, ['technologies', 'summary', 'location', 'status', 'postedAt', 'checkedAt']),
  })).sort(latest);
  const recordIndex = new Map(recordSummaries.map(row => [row.id, row]));
  const jobIndex = new Map(jobSummaries.map(row => [row.id, row]));
  const wordingsById = new Map(records.flatMap(row => row.wordings.map(item => [item.id, item])));
  const children = group([...wordingsById.values()], item => item.followUpTo);
  const questionGroups = group(records.flatMap(row => row.wordings.map(item => ({ ...item, row }))), item => item.questionId);

  for (const row of records) {
    files.set(`records/${row.id}.json`, row);
    files.set(`records/${row.id}.md`, recordMarkdown(row));
  }
  for (const row of jobs) files.set(`jobs/${row.id}.json`, row);

  const questions = [...questionGroups].map(([id, items]) => {
    const rows = [...new Set(items.map(item => item.row))];
    const dates = ordered(rows.map(row => row.interviewDate));
    const collected = ordered(items.map(item => item.collectedAt));
    const summary = {
      id, title: items[0].title, tags: ordered(items.flatMap(item => Object.values(item.tags))),
      count: rows.length, wordingsCount: items.length, firstSeen: dates[0] || null, lastSeen: dates.at(-1) || null,
      firstCollected: collected[0], sortDate: collected.at(-1),
      companies: ordered(rows.filter(namedCompany).map(row => row.company)),
      recruiting: ordered(rows.map(row => row.recruitmentGroup)),
      kinds: ordered(items.map(item => kinds[item.kind])),
    };
    const related = learningLinks[id] || {};
    const occurrences = items.map(({ row, ...item }) => ({
      ...item, record: recordIndex.get(row.id), source: row.sources.find(source => source.id === item.sourceId),
      parent: item.followUpTo ? pick(wordingsById.get(item.followUpTo), ['id', 'questionId', 'wording']) : null,
      followUps: (children.get(item.id) || []).map(child => pick(child, ['id', 'questionId', 'wording'])),
    }));
    files.set(`questions/${id}.json`, { ...summary, related, occurrences });
    for (const [type, ids] of Object.entries(related)) {
      for (const linked of ids) {
        const key = `${type}/${linked}`;
        if (!relevance.has(key)) relevance.set(key, []);
        relevance.get(key).push({ id, title: summary.title, count: summary.count });
      }
    }
    return summary;
  }).sort((a, b) => b.count - a.count || latest(a, b));
  files.set('related.json', Object.fromEntries(relevance));

  const recordsByCompany = group(records.filter(namedCompany), row => row.company);
  const jobsByCompany = group(jobs.filter(namedCompany), row => row.company);
  const companies = ordered([...recordsByCompany.keys(), ...jobsByCompany.keys()]).map(name => {
    const rows = recordsByCompany.get(name) || [];
    const openings = jobsByCompany.get(name) || [];
    const id = companyId(name);
    const summary = {
      id, title: name, companyType: (rows[0] || openings[0]).companyType,
      count: rows.length, jobCount: openings.length,
      sortDate: ordered(rows.length ? rows.map(dateOf) : openings.map(row => row.postedAt || row.collectedAt)).at(-1),
    };
    const questionIds = new Set(rows.flatMap(row => row.wordings.map(item => item.questionId)));
    files.set(`companies/${id}.json`, {
      ...summary, tags: distribution(rows, tagsOf), questionCount: questionIds.size,
      records: rows.map(row => recordIndex.get(row.id)).sort(latest),
      jobs: openings.map(row => jobIndex.get(row.id)).sort(latest),
    });
    return summary;
  }).sort((a, b) => b.count - a.count || latest(a, b));
  const reports = buildReports(records, jobs, tagsOf, files);
  for (const [key, rows] of Object.entries({ records: recordSummaries, jobs: jobSummaries, questions, companies, reports })) {
    files.set(`${key}/index.json`, rows);
  }

  const search = [
    ...companies.map(row => ({ id: row.id, type: 'companies', title: row.title, subtitle: row.companyType, terms: row.title })),
    ...records.map(row => ({
      id: row.id, type: 'records', title: titleFor(row), subtitle: `${row.roleLabel} · ${row.recruitmentType}`,
      terms: searchTerms(row.department, row.roleLabel, row.recruitmentType, tagsOf(row), row.wordings.map(item => item.title)),
    })),
    ...questions.map(row => ({ id: row.id, type: 'questions', title: row.title, subtitle: `${row.count} 条独立面经`, terms: searchTerms(row.tags, row.companies) })),
    ...jobs.map(row => ({ id: row.id, type: 'jobs', title: titleFor(row), subtitle: row.roleLabel, terms: searchTerms(row.technologies, row.department, row.roleLabel) })),
  ];
  files.set('search-index.json', search);
  const topics = Object.fromEntries(records.flatMap(row => row.wordings.flatMap(item => Object.entries(item.tags))));
  files.set('taxonomy.json', {
    topics, kinds, reportTypes,
    roles: Object.fromEntries([...records, ...jobs].map(row => [row.roleCategory, row.roleLabel])),
    recruitment: distribution([...records, ...jobs], row => [row.recruitmentGroup]).map(row => row.label),
  });

  const topicsByFirstCollection = new Map();
  for (const row of records) {
    for (const item of row.wordings) {
      for (const label of Object.values(item.tags)) {
        if (!topicsByFirstCollection.has(label) || topicsByFirstCollection.get(label) > item.collectedAt) {
          topicsByFirstCollection.set(label, item.collectedAt);
        }
      }
    }
  }
  const technology = distribution(records, tagsOf);
  const dates = ordered([...records, ...jobs].map(row => row.collectedAt));
  files.set('overview.json', {
    latestRecords: [...recordSummaries].sort((a, b) => compareText(b.collectedAt, a.collectedAt) || byId(a, b)).slice(0, 5),
    frequentQuestions: questions.filter(row => row.count > 1).slice(0, 5),
    popularCompanies: companies.filter(row => row.count > 0).slice(0, 5),
    latestReports: reports.slice(0, 4), technology,
    recentTopics: [...topicsByFirstCollection].map(([label, date]) => ({ label, date }))
      .sort((a, b) => compareText(b.date, a.date) || compareText(a.label, b.label)).slice(0, 6),
    recruitment: recruitmentDistribution(records),
    jobRecruitment: recruitmentDistribution(jobs),
  });
  const indexes = Object.fromEntries(['records', 'jobs', 'questions', 'companies', 'reports'].map(key => [key, `${key}/index.json`]));
  const manifest = {
    schemaVersion: 1,
    version: hash(Object.fromEntries(files)).slice(0, 20),
    updatedAt: ordered([...records, ...jobs].map(row => row.reviewedOn)).at(-1) || null,
    collectedThrough: dates.at(-1) || null,
    counts: { companies: companies.length, records: records.length, questions: questions.length, jobs: jobs.length, reports: reports.length },
    files: { ...indexes, overview: 'overview.json', search: 'search-index.json', taxonomy: 'taxonomy.json', related: 'related.json' },
  };
  files.set('manifest.json', manifest);
  return new Map([...files].map(([path, data]) => [path, typeof data === 'string'
    ? data : `${JSON.stringify(canonical(data), null, 2)}\n`]));
}
