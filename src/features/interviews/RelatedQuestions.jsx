import { useEffect, useState } from 'react';
import { loadManifest, loadPublic } from './data.js';
import { learningLinks } from './learning.js';
import { interviewsHref } from './routes.js';

export default function RelatedQuestions({ type, id, onNavigate }) {
  const [match, setMatch] = useState(null);
  const key = `${type}/${id}`;
  const mapped = Object.values(learningLinks).some(row => row[type]?.includes(id));
  useEffect(() => {
    if (!mapped) return;
    let active = true;
    loadManifest().then(manifest => loadPublic(manifest.files.related)).then(data => {
      if (active) setMatch({ key, rows: data[key] || [] });
    }).catch(() => {});
    return () => { active = false; };
  }, [mapped, key]);
  if (match?.key !== key || !match.rows.length) return null;
  return <section className="related-interview-questions">
    <h3>相关真实面试题</h3>
    <ul>{match.rows.map(row => <li key={row.id}>
      <a href={interviewsHref('questions', row.id)} onClick={onNavigate}>{row.title}</a>
      <small> · {row.count} 条独立面经</small>
    </li>)}</ul>
  </section>;
}
