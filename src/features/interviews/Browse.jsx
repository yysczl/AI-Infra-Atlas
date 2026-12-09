import { useState } from 'react';
import { matchesText } from './data.js';
import { Empty, Filters, field, ListLink, PageHeading, Paginated, grades } from './components.jsx';

const timeSort = { value: 'time', label: '时间从新到旧' };
const companySort = { key: 'sort', label: '排序', options: [
  { value: 'count', label: '面经数量从多到少' }, timeSort,
] };
const byDate = (a, b) => (b.sortDate || '').localeCompare(a.sortDate || '');
const keyFor = values => JSON.stringify(values);
const recordFilters = [
  ['department', '部门或业务线'], ['role', '原始岗位名称'], ['roleLabel', '岗位分类'],
  ['recruitmentGroup', '招聘类型'], ['rounds', '轮次'],
];
const reportLabels = { daily: '日报', weekly: '周报', monthly: '月报' };

function fieldsForRecords(records) {
  const grade = field('grade', '来源类型', records);
  return [
    ...recordFilters.map(([key, label]) => field(key, label, records)),
    { ...grade, options: grade.options.map(({ value }) => ({ value, label: `${value} · ${grades[value]}` })) },
    { key: 'from', label: '面试起始日期', type: 'date' },
    { key: 'to', label: '面试截止日期', type: 'date' },
  ];
}
function matchRecord(row, values) {
  return recordFilters.every(([key]) => !values[key] || [row[key]].flat().includes(values[key]))
    && (!values.grade || row.grade === values.grade)
    && (!values.from || (row.interviewDate && row.interviewDate >= values.from))
    && (!values.to || (row.interviewDate && row.interviewDate <= values.to));
}

function renderRecord(row) {
  return <ListLink key={row.id} section="records" item={row}
    subtitle={`${row.department} · ${row.recruitmentType} · ${row.rounds.join('、')} · ${row.interviewDate || '面试日期未明确'}`} />;
}
function renderJob(row) {
  return <ListLink key={row.id} section="jobs" item={row}
    subtitle={`${row.roleLabel} · ${row.recruitmentType} · ${row.location}`}>
    {row.summary && <p>{row.summary}</p>}
    {row.technologies.length > 0 && <small>{row.technologies.join(' · ')}</small>}
  </ListLink>;
}
const noMatches = '没有符合当前筛选条件的结果。';

export function Companies({ companies, records }) {
  const [values, setValues] = useState({});
  const matched = new Map();
  for (const row of records.filter(row => matchRecord(row, values))) {
    if (!matched.has(row.companyId)) matched.set(row.companyId, []);
    matched.get(row.companyId).push(row);
  }
  const filteringRecords = Object.entries(values).some(([key, value]) => !['query', 'sort', 'companyType'].includes(key) && value);
  const rows = companies.filter(row => matchesText(values.query || '', row.title)
    && (!values.companyType || row.companyType === values.companyType)
    && (!filteringRecords || matched.has(row.id)))
    .map(row => filteringRecords ? {
      ...row, count: matched.get(row.id).length, sortDate: matched.get(row.id)[0].sortDate,
    } : row)
    .sort((a, b) => values.sort === 'time' ? byDate(a, b) : b.count - a.count || byDate(a, b));
  return <>
    <PageHeading title="公司面经">按公司和岗位浏览已公开的面试记录。日期筛选以实际面试日期为准。</PageHeading>
    <Filters fields={[field('companyType', '公司类型', companies), ...fieldsForRecords(records), companySort]}
      values={values} setValues={setValues} searchPlaceholder="搜索公司名称" />
    <Paginated rows={rows} key={keyFor(values)} empty={companies.length ? noMatches : undefined}
      render={row => <ListLink key={row.id} section="companies" item={row}
        subtitle={`${row.companyType} · ${row.count} 条面经 · ${row.jobCount} 条岗位`} />} />
  </>;
}

export function CompanyRecords({ records, jobs }) {
  const [values, setValues] = useState({});
  const rows = records.filter(row => matchesText(values.query || '', row.role, row.department, row.tags) && matchRecord(row, values));
  return <>
    <section className="interview-section">
      <h2>面试记录</h2>
      {records.length > 0 && <Filters fields={fieldsForRecords(records)} values={values} setValues={setValues}
        searchPlaceholder="搜索岗位、部门或考点" />}
      <Paginated rows={rows} key={keyFor(values)} empty={records.length ? noMatches : undefined} render={renderRecord} />
    </section>
    <section className="interview-section"><h2>公司岗位</h2>
      <Paginated rows={jobs} render={renderJob} />
    </section>
  </>;
}

export function Questions({ questions, initialTag }) {
  const [values, setValues] = useState(() => ({ tags: initialTag || '' }));
  const rows = questions.filter(row => matchesText(values.query || '', row.title, row.tags, row.companies)
    && ['tags', 'kinds', 'recruiting'].every(key => !values[key] || row[key].includes(values[key])));
  return <>
    <PageHeading title="技术面试题库">同一道题在同一条独立面经中只计一次。</PageHeading>
    <Filters fields={[
      field('tags', '技术方向', questions), field('kinds', '题型', questions),
      field('recruiting', '招聘类型', questions),
    ]} values={values} setValues={setValues} searchPlaceholder="搜索题目、技术或公司" />
    <Paginated rows={rows} key={keyFor(values)} empty={questions.length ? noMatches : undefined}
      render={row => <ListLink key={row.id} section="questions" item={row}
        subtitle={`${row.count} 条独立面经 · ${row.tags.join('、')}`} />} />
  </>;
}

export function Jobs({ jobs }) {
  const [values, setValues] = useState({});
  const rows = jobs.filter(row => matchesText(values.query || '', row.title, row.roleLabel, row.technologies, row.summary)
    && ['roleLabel', 'recruitmentGroup', 'company'].every(key => !values[key] || row[key] === values[key])
    && (!values.technologies || row.technologies.includes(values.technologies)));
  return <>
    <PageHeading title="岗位地图">按实际职责和技能浏览招聘样本。职位状态来自记录中的核验时间。</PageHeading>
    <Filters fields={[
      field('roleLabel', '岗位分类', jobs), field('recruitmentGroup', '招聘类型', jobs),
      field('company', '公司', jobs), field('technologies', '技术栈', jobs),
    ]} values={values} setValues={setValues} searchPlaceholder="搜索岗位、公司或技术栈" />
    <Paginated rows={rows} key={keyFor(values)} empty={jobs.length ? noMatches : undefined} render={renderJob} />
  </>;
}

export function Reports({ reports }) {
  const [type, setType] = useState('');
  const [sort, setSort] = useState('desc');
  const rows = reports.filter(row => !type || row.type === type).sort((a, b) => sort === 'desc' ? byDate(a, b) : byDate(b, a));
  return <>
    <PageHeading title="趋势报告">按采集批次查看技术考点和岗位技能需求。</PageHeading>
    <div className="interview-filters">
      <label><span>报告类型</span><select value={type} onChange={event => setType(event.target.value)}>
        <option value="">全部</option>
        {Object.entries(reportLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
      </select></label>
      <label><span>报告排序</span><select value={sort} onChange={event => setSort(event.target.value)}>
        <option value="desc">从新到旧</option><option value="asc">从旧到新</option>
      </select></label>
    </div>
    {rows.length ? <Paginated rows={rows} key={`${type}/${sort}`} render={row => <ListLink key={row.id}
      section="reports" item={row} subtitle={`${row.periodStart} 至 ${row.periodEnd} · ${row.recordCount} 条面经 · ${row.jobCount} 条岗位`} />}
    /> : <Empty>{reports.length ? noMatches : undefined}</Empty>}
  </>;
}
