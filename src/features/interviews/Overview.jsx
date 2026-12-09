import { ArrowRight, BriefcaseBusiness, Building2, FileText, ListChecks } from 'lucide-react';
import { Empty, PageHeading } from './components.jsx';
import { interviewsHref } from './routes.js';

const stats = [
  ['companies', '收录公司', Building2], ['records', '独立面经', FileText],
  ['questions', '标准化面试题', ListChecks], ['jobs', '招聘岗位', BriefcaseBusiness],
];

function SummaryPanel({ title, section, rows, detail, link = row => interviewsHref(section, row.id), empty }) {
  return <section className="interview-panel">
    <header><h2>{title}</h2><a aria-label={`查看${title}`} href={interviewsHref(section)}><ArrowRight size={17} /></a></header>
    {rows.length ? <ul className="interview-summary-list">{rows.map(row => <li key={row.id || row.label}>
      <a href={link(row)}><strong>{row.title || row.label}</strong><small>{detail(row)}</small></a>
    </li>)}</ul> : <Empty>{empty}</Empty>}
  </section>;
}
function Bars({ title, rows, total }) {
  return <section className="interview-panel">
    <header><h2>{title}</h2></header>
    {total > 0 && rows.length ? <ul className="interview-bars">{rows.map(row => <li key={row.label}>
      <div><span>{row.label}</span><strong>{row.count}</strong></div>
      <div className="interview-bar-track" aria-hidden="true"><i style={{ width: `${100 * row.count / total}%` }} /></div>
    </li>)}</ul> : <Empty />}
  </section>;
}

export default function Overview({ manifest, data }) {
  const { counts } = manifest;
  return <>
    <PageHeading title="面试与求职">{manifest.updatedAt
      ? `公开数据更新于 ${manifest.updatedAt}，采集样本截至 ${manifest.collectedThrough}。`
      : '暂无已审核的公开样本。'}</PageHeading>
    <div className="interview-stats">
      {stats.map(([key, label, Icon]) => <div key={key}>
        <Icon size={21} aria-hidden="true" /><strong>{counts[key]}</strong><span>{label}</span>
      </div>)}
    </div>
    <div className="interview-overview">
      <SummaryPanel title="最新面经" section="companies" rows={data.latestRecords}
        link={row => interviewsHref('records', row.id)} detail={row => `${row.recruitmentType} · ${row.collectedAt} 收录`} />
      <SummaryPanel title="最近新增技术考点" section="questions" rows={data.recentTopics}
        link={row => interviewsHref('questions', null, { tag: row.label })} detail={row => `${row.date} 首次收录`} />
      <SummaryPanel title="高频面试题" section="questions" rows={data.frequentQuestions}
        detail={row => `${row.count} 条独立面经`} empty="目前没有在两条及以上公开面经中出现的题目。" />
      <SummaryPanel title="热门公司" section="companies" rows={data.popularCompanies}
        detail={row => `${row.count} 条独立面经`} />
      <Bars title="面经招聘类型分布" rows={data.recruitment} total={counts.records} />
      <Bars title="岗位招聘类型分布" rows={data.jobRecruitment} total={counts.jobs} />
      <Bars title="技术方向分布" rows={data.technology.slice(0, 10)} total={counts.records} />
      <SummaryPanel title="最新报告" section="reports" rows={data.latestReports}
        detail={row => `${row.recordCount} 条面经 · ${row.jobCount} 条岗位`} />
    </div>
  </>;
}
