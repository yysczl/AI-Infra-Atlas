import { useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { interviewsHref } from './routes.js';

export const grades = {
  A: '候选人公开自述，未经独立核实',
  B: '评论区候选人自述，未经独立核实',
  C: '转载、转述或作者身份未确认',
  D: '招聘信息',
};

export function PageHeading({ title, children }) {
  return <header className="page-title-row interview-heading"><div>
    <div className="eyebrow">Interview Atlas</div>
    <h1>{title}</h1>
    {children && <p>{children}</p>}
  </div></header>;
}

export function Empty({ children = '暂无已审核的公开内容。' }) {
  return <p className="interview-empty" role="status">{children}</p>;
}

export function SourceLink({ source }) {
  return <a className="interview-source-link" href={source.url} target="_blank" rel="noopener noreferrer">
    {source.platform} · {source.nature} <ArrowUpRight size={14} />
  </a>;
}

export function Metadata({ entries }) {
  return <dl className="interview-metadata">
    {entries.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value || '未明确'}</dd></div>)}
  </dl>;
}

export function Chips({ items }) {
  if (!items.length) return null;
  return <ul className="interview-chips">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

export function ListLink({ section, item, subtitle, children }) {
  return <a className="interview-row" href={interviewsHref(section, item.id)}>
    <span><strong>{item.title}</strong>{subtitle && <small>{subtitle}</small>}{children}</span>
    <ArrowUpRight size={17} aria-hidden="true" />
  </a>;
}

export function Paginated({ rows, render, empty, size = 12 }) {
  const [page, setPage] = useState(1);
  const lastPage = Math.ceil(rows.length / size);
  const current = Math.min(page, lastPage);
  if (!rows.length) return <Empty>{empty}</Empty>;
  return <>
    <div className="interview-list">{rows.slice((current - 1) * size, current * size).map(render)}</div>
    <div className="interview-pagination">
      <span role="status">共 {rows.length} 条{lastPage > 1 && ` · 第 ${current} / ${lastPage} 页`}</span>
      {lastPage > 1 && <div>
        <button className="btn btn-ghost" onClick={() => setPage(current - 1)} disabled={current === 1} aria-label="上一页"><ChevronLeft size={16} /></button>
        <button className="btn btn-ghost" onClick={() => setPage(current + 1)} disabled={current === lastPage} aria-label="下一页"><ChevronRight size={16} /></button>
      </div>}
    </div>
  </>;
}

export function Filters({ fields, values, setValues, searchPlaceholder }) {
  function update(key, value) {
    setValues({ ...values, [key]: value });
  }
  return <div className="interview-filters">
    <label className="interview-search"><Search size={18} aria-hidden="true" />
      <input aria-label={searchPlaceholder} placeholder={searchPlaceholder} value={values.query || ''}
        onChange={event => update('query', event.target.value)} />
    </label>
    {fields.map(({ key, label, options, type }) => <label key={key}>
      <span>{label}</span>
      {options ? <select aria-label={label} value={values[key] || ''} onChange={event => update(key, event.target.value)}>
        <option value="">{key === 'sort' ? '默认' : '全部'}</option>
        {options.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
      </select> : <input aria-label={label} type={type} value={values[key] || ''} onChange={event => update(key, event.target.value)} />}
    </label>)}
    {Object.values(values).some(Boolean) && <button className="btn btn-ghost interview-clear" onClick={() => setValues({})}>清除筛选</button>}
  </div>;
}

export function field(key, label, items, get = row => row[key]) {
  const options = [...new Set(items.flatMap(get).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'zh-CN'));
  return { key, label, options: options.map(value => ({ value, label: value })) };
}
