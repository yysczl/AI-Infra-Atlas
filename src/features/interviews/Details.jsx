import { ArrowLeft } from 'lucide-react';
import MarkdownDocument from '../../components/MarkdownDocument.jsx';
import { known, RecordMeta } from './components.jsx';
import { fileHref } from './data.js';
import { markdownSources } from './markdownLinks.js';
import { interviewsHref } from './routes.js';

function SourceLink({ source, children }) {
  return <>{source.url
    ? <a href={source.url} target="_blank" rel="noopener noreferrer">{children} · {source.platform}</a>
    : <span>{children} · {source.platform}</span>}
    {source.attribution && <span> · {source.attribution}</span>}</>;
}

function InlineLink({ href, children }) {
  return href?.startsWith('#') ? <a href={href}>{children}</a> : <span>{children}</span>;
}

function Comments({ comments, renderMarkdown }) {
  const replies = new Map();
  for (const comment of comments) {
    const siblings = replies.get(comment.parentId) ?? [];
    siblings.push(comment);
    replies.set(comment.parentId, siblings);
  }
  const list = parent => <ol className="interview-comments">
    {replies.get(parent).map(comment => <li key={comment.id} id={`comment-${comment.id}`}>
      <header className="interview-meta">
        <strong>{comment.kind === 'author' ? '原帖作者' : '评论者'}</strong>
        {comment.publishedAt && <time dateTime={comment.publishedAt}>{comment.publishedAt.replace('T', ' ')}</time>}
        {comment.contentStatus === 'excerpt' && <span>原文摘录</span>}
      </header>
      {renderMarkdown(comment.content, `comment-${comment.id}`, comment.source)}
      {replies.has(comment.id) && list(comment.id)}
    </li>)}
  </ol>;
  return list(null);
}

export default function Record({ row, job, route }) {
  const title = `${known(row.company) ? row.company : '公司未明确'} — ${row.role}`;
  const section = route.params.get('section');
  const renderMarkdown = (body, part, source = row.source) => <MarkdownDocument body={body}
    title={title} section={part === 'post' ? section : undefined} showToc={false}
    sectionHref={anchor => interviewsHref(row.id, { section: anchor })}
    fileHref={source.url || fileHref('manifest.json')} resolveImage={fileHref} renderLink={InlineLink}
    namespace={`interview-${part}`} articleClass="interview-markdown" />;
  const sourceLinks = new Map();
  for (const [source, label] of [[row.source, '原始面经'],
    ...row.comments.map(comment => [comment.source, '评论来源']), [job?.source, '招聘 JD']]) {
    if (source && (source.url || source.attribution)) sourceLinks.set(source.id, { source, label });
  }
  const knownUrls = new Set([...sourceLinks.values()].map(({ source }) => source.url));
  const embeddedLinks = new Map();
  for (const [body, source] of [[row.content, row.source], ...row.comments.map(comment => [comment.content, comment.source]),
    ...[job?.content, job?.responsibilities, job?.requirements].map(body => [body, job?.source])]) {
    for (const link of markdownSources(body, source?.url)) {
      if (!knownUrls.has(link.url) && !embeddedLinks.has(link.url)) embeddedLinks.set(link.url, link.label);
    }
  }

  return <div className="interview-reader">
    <a className="interview-back" href={interviewsHref()}><ArrowLeft size={16} />返回面经列表</a>
    <header className="interview-article-heading">
      <h1>{title}</h1>
      <RecordMeta row={row} detail />
    </header>

    {(row.title || row.content || row.images.length > 0) && <section className="interview-section">
      <h2>原始帖子</h2>
      {row.title && <h3 className="interview-post-title">{row.title}</h3>}
      {row.contentStatus === 'partial' && <p className="interview-status">已归档部分原文</p>}
      {row.contentStatus === 'excerpt' && <p className="interview-status">原文摘录</p>}
      {row.content !== null && renderMarkdown(row.content, 'post')}
      {row.images.filter(image => !image.inline).map(image =>
        <figure className="interview-image" key={image.file}>
          <img src={fileHref(image.file)} alt={image.alt} referrerPolicy="no-referrer" loading="lazy" />
        </figure>)}
    </section>}

    {row.comments.length > 0 && <section className="interview-section">
      <h2>评论区</h2>
      <Comments comments={row.comments} renderMarkdown={renderMarkdown} />
    </section>}

    {job && <section className="interview-section">
      <h2>岗位描述</h2>
      <h3>{job.title}</h3>
      {job.contentStatus !== 'full' && <p className="interview-status">原文摘录</p>}
      {job.content && renderMarkdown(job.content, 'job', job.source)}
      {job.responsibilities !== null && <>
        <h4>岗位职责</h4>{renderMarkdown(job.responsibilities, 'responsibilities', job.source)}
      </>}
      {job.requirements !== null && <>
        <h4>任职要求</h4>{renderMarkdown(job.requirements, 'requirements', job.source)}
      </>}
    </section>}

    {(sourceLinks.size > 0 || embeddedLinks.size > 0) && <section className="interview-section">
      <h2>原始链接</h2>
      <ul className="interview-source-links">
        {[...sourceLinks].map(([id, { source, label }]) => <li key={id}><SourceLink source={source}>{label}</SourceLink></li>)}
        {[...embeddedLinks].map(([url, label]) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer">{label}</a></li>)}
      </ul>
    </section>}
  </div>;
}
