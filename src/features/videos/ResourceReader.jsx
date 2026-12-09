import { useEffect, useState } from 'react';
import { ArrowLeft, Download } from 'lucide-react';
import MarkdownDocument from '../../components/MarkdownDocument.jsx';
import { publicFileHref, videosHref } from './routes.js';

export default function ResourceReader({ video, resource, section }) {
  const [document, setDocument] = useState({ body: '', status: 'loading' });
  const [attempt, setAttempt] = useState(0);
  const fileHref = publicFileHref(resource.path);
  useEffect(() => {
    const controller = new AbortController();
    setDocument({ body: '', status: 'loading' });
    fetch(fileHref, { signal: controller.signal }).then(async response => {
      if (!response.ok || response.headers.get('content-type')?.includes('text/html')) throw new Error('missing');
      const body = await response.text();
      if (!body.trim()) throw new Error('empty');
      if (!controller.signal.aborted) setDocument({ body, status: 'ready' });
    }).catch(error => { if (error.name !== 'AbortError') setDocument({ body: '', status: 'error' }); });
    return () => controller.abort();
  }, [fileHref, attempt]);
  return <>
    <div className="video-reader-toolbar"><a href={videosHref(video.id)}><ArrowLeft size={15} />返回本期资料</a><a href={fileHref} download><Download size={15} />下载 Markdown</a></div>
    {document.status === 'loading' && <p role="status">正在加载补充资料…</p>}
    {document.status === 'error' && <div role="alert"><h1>资料加载失败</h1><p>请检查网络后重试，或直接下载文档。</p><button className="btn btn-primary" onClick={() => setAttempt(value => value + 1)}>重新加载</button></div>}
    {document.status === 'ready' && <MarkdownDocument body={document.body} title={resource.title}
      section={section} sectionHref={id => videosHref(video.id, resource.id, id)} fileHref={fileHref}
      namespace="video" layoutClass="video-reader-layout" tocClass="video-toc" articleClass="video-markdown" />}
  </>;
}
