import { loadManifest, loadPublic } from './data.js';
import { interviewsHref } from './routes.js';

export async function matchInterviewRows(query) {
  const manifest = await loadManifest();
  const rows = await loadPublic(manifest.files.search);
  const terms = query.trim().toLowerCase().split(/\s+/);
  return rows.filter(row => {
    const text = [row.title, row.subtitle, row.terms].join(' ').toLowerCase();
    return terms.every(term => text.includes(term));
  });
}

export async function searchInterviews(query) {
  const rows = await matchInterviewRows(query);
  const term = query.trim().toLowerCase();
  return rows.sort((a, b) => Number(b.title.toLowerCase().includes(term)) - Number(a.title.toLowerCase().includes(term)))
    .slice(0, 5)
    .map(({ id, title, subtitle }) => ({ id, title, subtitle, kind: '面经', href: interviewsHref(id) }));
}
