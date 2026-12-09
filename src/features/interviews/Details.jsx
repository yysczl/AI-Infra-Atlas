import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import MarkdownDocument from '../../components/MarkdownDocument.jsx';
import { modules } from '../../content/curriculum.js';
import { labs } from '../../content/labs.js';
import resources from '../../content/resources.json';
import { COURSE_LESSON_BY_ID, courseHref } from '../inference-course/data.js';
import { CompanyRecords } from './Browse.jsx';
import { Chips, Empty, grades, Metadata, PageHeading, Paginated, SourceLink } from './components.jsx';
import { fileHref } from './data.js';
import { interviewsHref } from './routes.js';

function Back({ section, children, id }) {
  return <a className="interview-back" href={interviewsHref(section, id)}><ArrowLeft size={16} />{children}</a>;
}

function Reader({ route, title, body, path }) {
  return <MarkdownDocument title={title} body={body} section={route.params.get('section')}
    sectionHref={section => interviewsHref(route.section, route.id, { section })}
    fileHref={fileHref(path)} namespace="interview" layoutClass="interview-reader"
    tocClass="interview-toc" articleClass="interview-markdown" />;
}

export function Company({ data }) {
  return <>
    <Back section="companies">返回公司面经</Back>
    <PageHeading title={data.title}>{data.companyType} · {data.count} 条独立面经 · {data.jobCount} 条岗位 · {data.questionCount} 道标准题</PageHeading>
    {data.tags.length > 0 && <section className="interview-section">
      <h2>技术考点</h2>
      <ul className="interview-chips">{data.tags.map(({ label, count }) => <li key={label}>
        <a href={interviewsHref('questions', null, { tag: label })}>{label} · {count}</a>
      </li>)}</ul>
    </section>}
    <CompanyRecords records={data.records} jobs={data.jobs} />
  </>;
}

export function Record({ data, route, body, path, companyId }) {
  const title = `${data.company} · ${data.role}`;
  return <>
    <Back section="companies" id={companyId}>{companyId ? `返回${data.company}` : '返回公司面经'}</Back>
    <PageHeading title={title}>{data.department} · {data.roleLabel}</PageHeading>
    <Metadata entries={[
      ['招聘类型', data.recruitmentType], ['面试轮次', data.rounds.join('、')], ['实际面试日期', data.interviewDate],
      ['原帖发布时间', data.publishedAt], ['采集时间', data.collectedAt], ['来源等级', `${data.grade} · ${grades[data.grade]}`],
    ]} />
    <section className="interview-section interview-sources">
      <h2>原始来源</h2>
      <div>{data.sources.map(source => <SourceLink key={source.id} source={source} />)}</div>
      <p>若原页失效或仅显示预览，可继续阅读下方的公开技术摘要。</p>
    </section>
    <Reader route={route} title={title} body={body} path={path} />
  </>;
}

function LearningLinks({ related }) {
  const links = [
    ...(related.topicIds || []).map(id => ({
      id, label: modules.flatMap(module => module.topics).find(topic => topic.id === id)?.title,
      type: '微课', href: `#/curriculum?topic=${id}`,
    })),
    ...(related.lessonIds || []).map(id => ({ id, label: COURSE_LESSON_BY_ID[id]?.title, type: '专题', href: courseHref(id) })),
    ...(related.labIds || []).map(id => ({
      id, label: labs.find(lab => lab.id === id)?.title, type: '实验', href: `#/labs?lab=${id}`,
    })),
    ...(related.resourceIds || []).map(id => ({
      id, label: resources.find(resource => resource.id === id)?.title, type: '资源', href: `#/resources?resource=${id}`,
    })),
  ].filter(link => link.label);
  if (!links.length) return null;
  return <section className="interview-section"><h2>相关学习内容</h2>
    <ul className="interview-chips">{links.map(link => <li key={`${link.type}/${link.id}`}>
      <a href={link.href}>{link.type} · {link.label} <ArrowUpRight size={13} /></a>
    </li>)}</ul>
  </section>;
}

function Occurrence({ item }) {
  return <article className="interview-occurrence">
    <p className="interview-occurrence-title">{item.wording}</p>
    <p className="interview-occurrence-meta">
      <a href={interviewsHref('records', item.record.id)}>{item.record.title}</a>
      <span>{item.record.recruitmentType} · {item.round} · {item.record.interviewDate || '面试日期未明确'}</span>
    </p>
    {item.parent && <p>上一问 <a href={interviewsHref('questions', item.parent.questionId)}>{item.parent.wording}</a></p>}
    {item.followUps.length > 0 && <div>相关追问
      <ul>{item.followUps.map(child => <li key={child.id}>
        <a href={interviewsHref('questions', child.questionId)}>{child.wording}</a>
      </li>)}</ul>
    </div>}
    <SourceLink source={item.source} />
  </article>;
}

export function Question({ data }) {
  return <>
    <Back section="questions">返回技术题库</Back>
    <PageHeading title={data.title}>{data.count} 条独立面经 · {data.wordingsCount} 条问法</PageHeading>
    <Chips items={data.tags} />
    <Metadata entries={[
      ['涉及公司', data.companies.join('、')], ['招聘类型', data.recruiting.join('、')],
      ['最早已知面试日期', data.firstSeen], ['最近已知面试日期', data.lastSeen], ['首次收录', data.firstCollected],
    ]} />
    <LearningLinks related={data.related} />
    <section className="interview-section"><h2>原始问法与追问</h2>
      <p>问法保留原始问题的技术条件，并以转述呈现。</p>
      <Paginated rows={data.occurrences} render={item => <Occurrence key={item.id} item={item} />} />
    </section>
  </>;
}

export function Job({ data, companyId }) {
  return <>
    <Back section="jobs">返回岗位地图</Back>
    <PageHeading title={data.role}>{data.company} · {data.roleLabel}</PageHeading>
    <Metadata entries={[
      ['公司', companyId ? <a href={interviewsHref('companies', companyId)}>{data.company}</a> : data.company],
      ['部门', data.department], ['招聘类型', data.recruitmentType], ['工作地点', data.location],
      ['职位状态', data.status], ['发布时间', data.postedAt], ['核验时间', data.checkedAt],
      ['开始投递', data.applicationOpens], ['投递截止', data.applicationCloses],
    ]} />
    <section className="interview-section"><h2>职责摘要</h2><p>{data.summary}</p></section>
    <section className="interview-section"><h2>技术栈</h2>
      {data.technologies.length ? <Chips items={data.technologies} /> : <Empty>来源未列出明确的技术栈。</Empty>}
    </section>
    <section className="interview-section interview-sources"><h2>招聘来源</h2><SourceLink source={data.source} /></section>
  </>;
}

export function Report({ data, route, body, path }) {
  return <>
    <Back section="reports">返回趋势报告</Back>
    <PageHeading title={data.title}>{data.periodStart} 至 {data.periodEnd} · {data.recordCount} 条面经 · {data.jobCount} 条岗位</PageHeading>
    <Reader route={route} title={data.title} body={body} path={path} />
  </>;
}
