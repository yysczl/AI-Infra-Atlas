import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import remarkParse from 'remark-parse';
import { unified } from 'unified';

const markdown = unified().use(remarkParse).use(remarkGfm).use(remarkMath);

export function markdownSources(body, base) {
  if (!body) return [];
  const definitions = new Map();
  const links = [];
  function visit(node) {
    if (node.type === 'definition' && !definitions.has(node.identifier)) definitions.set(node.identifier, node.url);
    if (node.type === 'link' || node.type === 'linkReference') links.push(node);
    node.children?.forEach(visit);
  }
  function label(node) {
    return node.value ?? node.alt ?? node.children?.map(label).join('') ?? '';
  }
  visit(markdown.parse(body));
  return links.flatMap(node => {
    const target = node.url ?? definitions.get(node.identifier);
    if (!target || target.startsWith('#')) return [];
    try {
      const url = new URL(target, base || undefined);
      return ['https:', 'http:'].includes(url.protocol) && !url.username && !url.password
        ? [{ url: url.href, label: label(node) || url.hostname }] : [];
    } catch {
      return [];
    }
  });
}
