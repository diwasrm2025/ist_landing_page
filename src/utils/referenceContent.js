export function textContent(node) {
  return typeof node === 'string' ? node : (node?.children || []).map(textContent).join('');
}

export function descendants(node, predicate) {
  if (!node || typeof node === 'string') return [];
  return [...(predicate(node) ? [node] : []), ...node.children.flatMap(child => descendants(child, predicate))];
}

export function first(node, tag) {
  return descendants(node, child => child.tag === tag)[0];
}

export function institutionDiscipline(name) {
  if (/medical|health|nursing|dental|hospital/i.test(name)) return 'health';
  if (/engineering|technology|architecture/i.test(name)) return 'engineering';
  if (/arts|science|hotel/i.test(name)) return 'arts';
  return 'other';
}
