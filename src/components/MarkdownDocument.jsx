import { useEffect, useMemo } from 'react';
import ReactMarkdown, { defaultUrlTransform } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import 'katex/dist/katex.min.css';

function documentHeadings(body) {
  let fence = null;
  const counts = new Map();
  return body.split('\n').flatMap((line, index) => {
    const marker = line.match(/^ {0,3}(`{3,}|~{3,})/);
    if (marker) {
      if (!fence) fence = marker[1];
      else if (marker[1][0] === fence[0] && marker[1].length >= fence.length) fence = null;
      return [];
    }
    const match = !fence && line.match(/^ {0,3}(#{1,6})\s+(.+?)\s*#*\s*$/);
    if (!match) return [];
    const title = match[2].replace(/[`*_]/g, '');
    const slug = title.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s+/g, '-') || 'section';
    const count = counts.get(slug) || 0;
    counts.set(slug, count + 1);
    return [{ line: index + 1, title, level: match[1].length, id: count ? `${slug}-${count}` : slug }];
  });
}

export default function MarkdownDocument({ body, title, section, sectionHref, fileHref, namespace,
  layoutClass, tocClass, articleClass, resolveImage, renderLink, showToc = true }) {
  const headings = useMemo(() => documentHeadings(body), [body]);
  const headingsByLine = useMemo(() => new Map(headings.map(item => [item.line, item])), [headings]);
  const anchorId = id => `${namespace}-section-${id}`;
  useEffect(() => {
    if (!section) return;
    document.getElementById(`${namespace}-section-${section}`)?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, [section, namespace, body]);

  const components = Object.fromEntries([1, 2, 3, 4, 5, 6].map(level => [`h${level}`, ({ node, children, ...props }) => {
    const Tag = `h${level}`;
    const heading = headingsByLine.get(node.position?.start.line);
    return <Tag {...props} id={heading ? anchorId(heading.id) : undefined}>{children}</Tag>;
  }]));
  components.a = renderLink ?? (({ node, href, children, ...props }) => <a {...props} href={href}
    {...(/^https?:\/\//.test(href || '') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}</a>);

  function resolveUrl(value, attribute) {
    if (attribute === 'src' && resolveImage) return value ? resolveImage(value) : undefined;
    if (!value) return '';
    if (value.startsWith('#/')) return value;
    if (value.startsWith('#')) {
      try { return sectionHref(decodeURIComponent(value.slice(1))); } catch { return ''; }
    }
    const safe = defaultUrlTransform(value);
    return safe ? new URL(safe, new URL(fileHref, window.location.href)).href : '';
  }

  const toc = headings.filter(item => item.level === 2 || item.level === 3);
  return <div className={layoutClass}>
    {showToc && toc.length > 0 && <aside className={tocClass} aria-label="文章目录"><strong>本文目录</strong><nav>
      {toc.map(item => <a key={item.id} className={item.level === 3 ? 'is-subheading' : ''}
        href={sectionHref(item.id)} aria-current={section === item.id ? 'location' : undefined}>{item.title}</a>)}
    </nav></aside>}
    <article className={`markdown-body ${articleClass}`} aria-label={title}>
      <ReactMarkdown remarkPlugins={[remarkGfm, remarkMath]} rehypePlugins={[rehypeKatex]}
        components={components} urlTransform={resolveUrl}>{body}</ReactMarkdown>
    </article>
  </div>;
}
