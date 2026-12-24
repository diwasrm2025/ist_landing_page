export function assetUrl(path, base = import.meta.env?.BASE_URL || '/') {
  if (!path || path.startsWith('/') || path.split('/').some(part => part === '..' || part === '.')) {
    throw new Error('Use a relative local asset path.');
  }
  // Ampersands and commas are legal path characters. Keep them literal, as in the
  // original URLs; some static servers do not decode their reserved %26/%2C forms.
  return `${base.replace(/\/$/, '')}/${encodeURI(path).replaceAll('#', '%23').replaceAll('?', '%3F')}`;
}
