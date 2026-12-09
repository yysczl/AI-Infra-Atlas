import { loadManifest, loadPublic, matchesText } from './data.js';
import { interviewsHref } from './routes.js';

const labels = { companies: '面经公司', records: '面经', questions: '面试题', jobs: '岗位' };

export async function searchInterviews(query) {
  const manifest = await loadManifest();
  const rows = await loadPublic(manifest.files.search);
  const term = query.trim().toLowerCase();
  return rows.filter(row => matchesText(term, row.title, row.subtitle, row.terms))
    .sort((a, b) => Number(b.title.toLowerCase().includes(term)) - Number(a.title.toLowerCase().includes(term)))
    .slice(0, 5)
    .map(row => ({ ...row, kind: labels[row.type], href: interviewsHref(row.type, row.id) }));
}
