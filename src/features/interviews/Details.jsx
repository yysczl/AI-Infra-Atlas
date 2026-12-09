import { ArrowLeft } from 'lucide-react';
import MarkdownDocument from '../../components/MarkdownDocument.jsx';
import { known, RecordMeta } from './components.jsx';
import { fileHref } from './data.js';
import { interviewsHref } from './routes.js';

function SourceLink({ source, children }) {
  return <a href={source.url} target="_blank" rel="noopener noreferrer">{children} · {source.platform}</a>;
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
    fileHref={source.url || fileHref('manifest.json')} resolveImage={fileHref}
    namespace={`interview-${part}`} articleClass="interview-markdown" />;
  const commentSources = [...new Map(row.comments.map(comment => [comment.source.url, comment.source])).values()]
    .filter(source => source.url);

  return <div className="interview-reader">
    <a className="interview-back" href={interviewsHref()}><ArrowLeft size={16} />返回面经列表</a>
    <header className="interview-article-heading">
      <h1>{title}</h1>
      <RecordMeta row={row} detail />
    </header>

    <section className="interview-section">
      <h2>原始帖子</h2>
      {row.title && <h3 className="interview-post-title">{row.title}</h3>}
      {row.grade === 'C' && <p className="interview-status">候选人亲历情况待核实。</p>}
      {row.contentStatus === 'link' && <p className="interview-status">请到原帖阅读正文。</p>}
      {row.contentStatus === 'missing' && <p className="interview-status">待补充原文</p>}
      {row.contentStatus === 'partial' && <p className="interview-status">已归档部分原文</p>}
      {row.contentStatus === 'excerpt' && <p className="interview-status">原文摘录</p>}
      {row.content !== null && renderMarkdown(row.content, 'post')}
      {row.images.filter(image => !image.inline || image.ocr !== null).map(image =>
        <figure className="interview-image" key={image.file}>
          {!image.inline && <img src={fileHref(image.file)} alt={image.alt} referrerPolicy="no-referrer" loading="lazy" />}
          {image.ocr !== null && <figcaption>图片文字识别结果<pre>{image.ocr}</pre></figcaption>}
        </figure>)}
    </section>

    {row.comments.length > 0 && <section className="interview-section">
      <h2>评论区</h2>
      <Comments comments={row.comments} renderMarkdown={renderMarkdown} />
    </section>}

    {job && <section className="interview-section">
      <h2>岗位描述</h2>
      <h3>{job.title}</h3>
      <div className="interview-meta">
        {row.jobMatch.type === 'reference' && <span>参考 JD</span>}
        {job.contentStatus !== 'full' && <span>原文摘录</span>}
        {job.publishedAt && <time dateTime={job.publishedAt}>{job.publishedAt}</time>}
      </div>
      {job.responsibilities !== null && <>
        <h4>岗位职责</h4>{renderMarkdown(job.responsibilities, 'responsibilities', job.source)}
      </>}
      {job.requirements !== null && <>
        <h4>任职要求</h4>{renderMarkdown(job.requirements, 'requirements', job.source)}
      </>}
    </section>}

    {(row.source.url || commentSources.length > 0 || job?.source.url) && <section className="interview-section">
      <h2>原始链接</h2>
      <ul className="interview-source-links">
        {row.source.url && <li><SourceLink source={row.source}>原始面经</SourceLink></li>}
        {commentSources.map(source => <li key={source.url}><SourceLink source={source}>评论来源</SourceLink></li>)}
        {job?.source.url && <li><SourceLink source={job.source}>招聘 JD</SourceLink></li>}
      </ul>
    </section>}
  </div>;
}
