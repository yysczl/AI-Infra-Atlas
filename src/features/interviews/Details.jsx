import { ArrowLeft } from 'lucide-react';
import MarkdownDocument from '../../components/MarkdownDocument.jsx';
import { known, RecordMeta } from './components.jsx';
import { fileHref } from './data.js';
import { interviewsHref } from './routes.js';

export default function Record({ row, body, path, route }) {
  const title = `${known(row.company) ? row.company : '公司未明确'} — ${row.role}`;
  return <div className="interview-reader">
    <a className="interview-back" href={interviewsHref()}><ArrowLeft size={16} />返回面经列表</a>
    <header className="interview-article-heading">
      <h1>{title}</h1>
      <RecordMeta row={row} />
      {known(row.department) && <p className="interview-department">{row.department}</p>}
    </header>
    <MarkdownDocument body={body} title={title} section={route.params.get('section')} showToc={false}
      sectionHref={section => interviewsHref(row.id, { section })} fileHref={fileHref(path)}
      namespace="interview" articleClass="interview-markdown" />
  </div>;
}
