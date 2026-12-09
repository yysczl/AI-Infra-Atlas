export function interviewsHref(id, params) {
  const query = new URLSearchParams(params).toString();
  return `#/interviews${id ? `/records/${encodeURIComponent(id)}` : ''}${query ? `?${query}` : ''}`;
}

export function parseInterviewRoute(hash) {
  const [path, query] = hash.replace(/^#\/?/, '').split('?');
  const parts = path.replace(/\/$/, '').split('/');
  if (parts[0] !== 'interviews') return null;
  const [, section, id] = parts;
  const params = new URLSearchParams(query);
  if (section === 'records' && id && parts.length === 3) {
    return /^I-\d{8}-\d{3,}$/.test(id) ? { id, params } : { missing: true };
  }
  if (parts.length === 1 || ['companies', 'questions', 'jobs', 'reports'].includes(section)) return { params };
  return { missing: true };
}
