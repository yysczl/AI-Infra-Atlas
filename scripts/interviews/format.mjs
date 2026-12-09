import { createHash } from 'node:crypto';

export const ID = {
  records: /^I-\d{8}-\d{3,}$/,
  occurrences: /^O-\d{8}-\d{3,}-\d{2,}$/,
  questions: /^Q-[a-z0-9]+(?:-[a-z0-9]+)*$/,
  jobs: /^J-\d{8}-\d{3,}$/,
  sources: /^S-\d{8}-\d{3,}$/,
  companies: /^company-[a-f0-9]{16}$/,
};
export const unknown = '未明确';
export const kinds = {
  technical: '技术问题', project: '项目追问', coding: '编程题',
  'system-design': '系统设计题', behavioral: '行为面',
};
export const reportTypes = { daily: '日报', weekly: '周报', monthly: '月报' };

export function requireThat(condition, message) {
  if (!condition) throw new Error(message);
}
export function canonical(value) {
  if (Array.isArray(value)) return value.map(canonical);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.keys(value).sort().map(key => [key, canonical(value[key])]));
  }
  return value;
}
export function hash(value) {
  return createHash('sha256').update(JSON.stringify(canonical(value))).digest('hex');
}
export function compareText(a, b) {
  if (a === b) return 0;
  return a < b ? -1 : 1;
}
export function byId(a, b) {
  return compareText(a.id, b.id);
}
export function validDate(value) {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
    && !Number.isNaN(Date.parse(value)) && new Date(value).toISOString().startsWith(value);
}
export function safeText(value, max = 180) {
  return typeof value === 'string' && value.length > 0 && value.length <= max
    && value.trim() === value && !/[\u0000-\u001f\u007f<>@]|https?:\/\/|\b(?:Bearer|Cookie|Token)\s*[:=]|\b1[3-9]\d{9}\b/i.test(value);
}
export function keysAre(value, keys) {
  return value && typeof value === 'object' && !Array.isArray(value)
    && Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key));
}

const safeParams = {
  'www.shlab.org.cn': ['mode'],
  'mianstack.com': ['view'],
};
export function publicUrl(value) {
  const url = new URL(value);
  requireThat(['https:', 'http:'].includes(url.protocol) && !url.username && !url.password && !url.port
    && url.hostname.includes('.') && !/^(?:\d+\.|.*\.(?:internal|local)$)/.test(url.hostname),
  '来源须为可公开访问的 HTTP(S) 地址');
  if (['nowcoder.com', 'm.nowcoder.com', 'api-cdn.nowcoder.com'].includes(url.hostname)) {
    url.hostname = 'www.nowcoder.com';
  }
  const allow = safeParams[url.hostname] || [];
  for (const key of [...url.searchParams.keys()]) {
    if (!allow.includes(key) || !/^[\w-]{1,24}$/.test(url.searchParams.get(key))) url.searchParams.delete(key);
  }
  url.searchParams.sort();
  // Preserve a reviewed direct comment anchor where the platform provides one.
  if (!/^#(?:comment[-_])\d+$/.test(url.hash)) url.hash = '';
  return url.href;
}

export function companyId(name) {
  return `company-${hash(name).slice(0, 16)}`;
}
