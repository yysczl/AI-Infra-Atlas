import { useEffect, useState } from 'react';
import { Companies, Jobs, Questions, Reports } from './Browse.jsx';
import { Company, Job, Question, Record, Report } from './Details.jsx';
import Overview from './Overview.jsx';
import { PageHeading } from './components.jsx';
import { loadManifest, loadPublic } from './data.js';
import { interviewsHref, sections } from './routes.js';
import './styles.css';

async function fetchPage(section, id) {
  const manifest = await loadManifest();
  if (!id) {
    const data = await loadPublic(manifest.files[section]);
    const records = section === 'companies' ? await loadPublic(manifest.files.records) : null;
    return { manifest, data, records };
  }

  const data = await loadPublic(`${section}/${id}.json`);
  const path = ['records', 'reports'].includes(section) ? `${section}/${id}.md` : null;
  const companyId = ['records', 'jobs'].includes(section)
    ? (await loadPublic(manifest.files.companies)).find(row => row.title === data.company)?.id : null;
  // A missing document for an existing index entry is a load failure, with retry.
  const body = path ? await loadPublic(path).catch(() => { throw new Error('document'); }) : null;
  return { data, body, path, companyId };
}

const listPages = {
  companies: ({ data, records }) => <Companies companies={data} records={records} />,
  jobs: ({ data }) => <Jobs jobs={data} />,
  questions: ({ data, initialTag }) => <Questions questions={data} initialTag={initialTag} />,
  reports: ({ data }) => <Reports reports={data} />,
  overview: Overview,
};
const detailPages = { companies: Company, jobs: Job, questions: Question, records: Record, reports: Report };

export default function InterviewArea({ route }) {
  const { section, id } = route;
  const [result, setResult] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const pageKey = `${section}/${id || ''}`;
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pageKey]);
  useEffect(() => {
    if (section === 'missing') return;
    let active = true;
    fetchPage(section, id).then(data => {
      if (active) setResult({ pageKey, attempt, data });
    }).catch(error => {
      if (active) setResult({ pageKey, attempt, status: error.missing ? 'missing' : 'error' });
    });
    return () => { active = false; };
  }, [pageKey, section, id, attempt]);

  const selected = section === 'records' ? 'companies' : section;
  const Page = id ? detailPages[section] : listPages[section];
  const current = result?.pageKey === pageKey && result.attempt === attempt ? result : null;
  let content;
  if (section === 'missing' || current?.status === 'missing') {
    content = <><PageHeading title="没有找到这条内容">该地址可能有误，或内容已撤回。</PageHeading>
      <a className="btn btn-primary" href={interviewsHref()}>返回面试与求职</a></>;
  } else if (current?.status === 'error') {
    content = <div role="alert"><PageHeading title="面试数据加载失败">请重新加载公开数据。</PageHeading>
      <button className="btn btn-primary" onClick={() => setAttempt(value => value + 1)}>重新加载</button></div>;
  } else if (!current) {
    content = <p className="interview-loading" role="status">正在加载面试数据…</p>;
  } else {
    const tag = section === 'questions' && !id ? route.params.get('tag') : '';
    content = <Page key={`${pageKey}/${tag || ''}`} route={route} initialTag={tag} {...current.data} />;
  }
  return <div className="interview-area">
    <nav className="interview-nav" aria-label="面试与求职导航">{Object.entries(sections).map(([key, label]) =>
      <a key={key} href={interviewsHref(key)} aria-current={selected === key ? 'page' : undefined}>{label}</a>
    )}</nav>
    {content}
  </div>;
}
