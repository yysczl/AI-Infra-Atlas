export const sections = {
  overview: '情报总览',
  companies: '公司面经',
  questions: '技术题库',
  jobs: '岗位地图',
  reports: '趋势报告',
};

export function interviewsHref(section = 'overview', id, params = {}) {
  const path = section === 'overview' ? '#/interviews' : `#/interviews/${section}`;
  const query = new URLSearchParams(params).toString();
  return `${path}${id ? `/${encodeURIComponent(id)}` : ''}${query ? `?${query}` : ''}`;
}

export function parseInterviewRoute(hash) {
  const [path, query] = hash.replace(/^#\/?/, '').split('?');
  const parts = path.replace(/\/$/, '').split('/');
  if (parts[0] !== 'interviews') return null;
  const [, section = 'overview', id] = parts;
  if (parts.length > 3 || (!Object.hasOwn(sections, section) && section !== 'records')
    || (section === 'overview' && id) || (section === 'records' && !id)
    || (id && !/^[A-Za-z0-9-]+$/.test(id))) return { section: 'missing' };
  return { section, id, params: new URLSearchParams(query) };
}
