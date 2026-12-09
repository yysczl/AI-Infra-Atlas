import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { interviewDay, known, RecordMeta } from './components.jsx';
import { matchInterviewRows } from './search.js';
import { interviewsHref } from './routes.js';

export const emptyFilters = { company: '', role: '', recruitment: '', from: '', to: '', query: '' };
const options = values => [...new Set(values.filter(known))].sort((a, b) => a.localeCompare(b, 'zh-CN'));

function FilterSelect({ label, all, items, value, onChange, className }) {
  return <label className={className}>{label}
    <select value={value} onChange={event => onChange(event.target.value)}>
      <option value="">{all}</option>
      {items.map(item => <option key={item}>{item}</option>)}
    </select>
  </label>;
}

export default function Browse({ rows, filters, setFilters }) {
  const { company, role, recruitment, from, to, query } = filters;
  const [results, setResults] = useState(null);
  const term = query.trim();
  useEffect(() => {
    if (!term) return;
    let active = true;
    matchInterviewRows(term).then(matches => {
      if (active) setResults({ term, ids: new Set(matches.map(row => row.id)) });
    }).catch(() => { if (active) setResults({ term, error: true }); });
    return () => { active = false; };
  }, [term]);

  const companies = options(rows.map(row => row.company));
  const roles = options(rows.filter(row => !company || row.company === company).map(row => row.role));
  const update = (name, value) => setFilters(current => ({ ...current, [name]: value }));
  const selectCompany = value => setFilters(current => ({ ...current, company: value, role: '' }));
  const filtered = rows.filter(row => {
    const date = interviewDay(row);
    return (!company || row.company === company) && (!role || row.role === role)
      && (!recruitment || row.recruitmentGroup === recruitment)
      && (!from || (date && date >= from)) && (!to || (date && date <= to))
      && (!term || results?.ids?.has(row.id));
  });
  const readable = filtered.filter(row => row.contentStatus !== 'link');
  const linkOnly = filtered.filter(row => row.contentStatus === 'link');
  const renderRows = (items, label) => <ul className="interview-list" aria-label={label}>
    {items.map(row => <li key={row.id}>
      <a className="interview-row" href={interviewsHref(row.id)}>
        <strong>{known(row.company) ? row.company : '公司未明确'} — {row.role}</strong>
        {row.title && <span className="interview-original-title">{row.title}</span>}
        <RecordMeta row={row} />
      </a>
    </li>)}
  </ul>;

  return <>
    <header className="page-title-row interview-heading"><h1>面经</h1></header>
    <div className="interview-library">
      <div className="interview-filters">
        <label className="interview-search">关键词搜索
          <span className="interview-search-box"><Search size={17} aria-hidden="true" />
            <input type="search" value={query} placeholder="搜索原帖标题或正文" onChange={event => update('query', event.target.value)} />
          </span>
        </label>
        <FilterSelect label="公司名称" all="全部公司" items={companies} value={company} onChange={selectCompany} />
        <FilterSelect label="岗位名称" all="全部岗位" items={roles} value={role} onChange={value => update('role', value)} />
        <FilterSelect label="招聘类型" all="全部类型" items={options(rows.map(row => row.recruitmentGroup))} value={recruitment} onChange={value => update('recruitment', value)} />
        <label>起始日期 <input type="date" value={from} onChange={event => update('from', event.target.value)} /></label>
        <label>截止日期 <input type="date" value={to} onChange={event => update('to', event.target.value)} /></label>
      </div>
      {Object.values(filters).some(Boolean) && <button type="button" className="interview-reset"
        onClick={() => setFilters(emptyFilters)}>清除筛选</button>}
      {term && results?.term !== term ? <p className="interview-status" role="status">正在搜索面经…</p>
        : term && results.error ? <p className="interview-status" role="alert">搜索加载失败，请刷新页面重试。</p>
        : filtered.length ? <>
          {readable.length > 0 && renderRows(readable, '面经列表')}
          {linkOnly.length > 0 && <section aria-labelledby="interview-source-index">
            <h2 id="interview-source-index">原帖索引</h2>
            {renderRows(linkOnly, '原帖索引')}
          </section>}
        </> : <p className="interview-status" role="status">{rows.length ? '没有符合筛选条件的面经。' : '暂无已归档的面经。'}</p>}
    </div>
  </>;
}
