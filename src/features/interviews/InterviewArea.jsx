import { useEffect, useState } from 'react';
import Browse, { emptyFilters } from './Browse.jsx';
import Record from './Details.jsx';
import { loadManifest, loadPublic } from './data.js';
import { interviewsHref } from './routes.js';
import './styles.css';

async function fetchPage(id) {
  const manifest = await loadManifest();
  if (!id) return { rows: await loadPublic(manifest.files.records) };
  const path = `records/${id}.md`;
  const row = await loadPublic(`records/${id}.json`);
  const body = await loadPublic(path).catch(() => { throw new Error('document'); });
  return { row, body, path };
}

export default function InterviewArea({ route }) {
  const { id, missing } = route;
  const [result, setResult] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const [filters, setFilters] = useState(emptyFilters);
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [id, missing]);
  useEffect(() => {
    if (missing) return;
    let active = true;
    fetchPage(id).then(data => {
      if (active) setResult({ id, attempt, data });
    }).catch(error => {
      if (active) setResult({ id, attempt, status: error.missing && id ? 'missing' : 'error' });
    });
    return () => { active = false; };
  }, [id, missing, attempt]);

  const current = result?.id === id && result?.attempt === attempt ? result : null;
  let content;
  if (missing || current?.status === 'missing') {
    content = <><h1>没有找到这条面经</h1><a className="interview-back" href={interviewsHref()}>返回面经列表</a></>;
  } else if (current?.status === 'error') {
    content = <div role="alert"><h1>面经加载失败</h1>
      <button className="btn btn-primary" onClick={() => setAttempt(value => value + 1)}>重新加载</button></div>;
  } else if (!current) {
    content = <p className="interview-status" role="status">正在加载面经…</p>;
  } else {
    content = id ? <Record route={route} {...current.data} /> : <Browse {...current.data} filters={filters} setFilters={setFilters} />;
  }
  return <div className="interview-area">{content}</div>;
}
