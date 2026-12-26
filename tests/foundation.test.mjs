import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { legacyTarget, pageRoutes } from '../src/routes/routeConfig.js';
import { assetUrl } from '../src/utils/assetUrl.js';

test('legacy URLs retain query strings and target hashes without introducing extra pages', () => {
  const expected = { 'index': '/', 'programmes': '/programmes', 'national': '/national', 'international': '/international', 'trichy': '/trichy', 'chennai': '/chennai' };
  for (const [name, target] of Object.entries(expected)) {
    assert.equal(legacyTarget(`/${name}.html`, '?source=legacy', '#documents'), `${target}?source=legacy#documents`);
  }
  assert.equal(legacyTarget('/not-a-page.html'), null);
  assert.equal(pageRoutes.length, 6);
});

test('institution entry points preserve distinct initial selections', () => {
  assert.equal(pageRoutes.find(page => page.path === '/trichy').initialLocation, 'trichy');
  assert.equal(pageRoutes.find(page => page.path === '/chennai').initialLocation, 'ramapuram');
});

test('asset URLs preserve exact names, punctuation, and deployment base path', () => {
  assert.equal(assetUrl('img/logos/SRM Institute of Science & Technology.webp'), '/img/logos/SRM%20Institute%20of%20Science%20&%20Technology.webp');
  assert.equal(assetUrl('img/building/SRM School of Environment, Architecture & Design.jpg'), '/img/building/SRM%20School%20of%20Environment,%20Architecture%20&%20Design.jpg');
  assert.equal(assetUrl('img/apple-touch-icon - Copy.png', '/admissions/'), '/admissions/img/apple-touch-icon%20-%20Copy.png');
  assert.throws(() => assetUrl('../img/logo.png'));
  assert.throws(() => assetUrl('/img/logo.png'));
});

test('every copied raster asset matches its original bytes and the CSS cascade is unchanged', async () => {
  const root = fileURLToPath(new URL('../../', import.meta.url));
  const walk = async directory => {
    const entries = await readdir(directory, { withFileTypes: true });
    return (await Promise.all(entries.map(async entry => entry.isDirectory() ? walk(`${directory}/${entry.name}`) : `${directory}/${entry.name}`))).flat();
  };
  const files = await walk(`${root}img`);
  assert.equal(files.length, 35);
  const hash = buffer => createHash('sha256').update(buffer).digest('hex');
  for (const original of files) {
    const relative = original.slice(root.length);
    const target = relative === 'img/banner.jpg' ? 'img/shared/students/banner.jpg'
      : relative.split('/').length === 2 ? relative.replace('img/', 'img/shared/brand/')
      : relative;
    assert.equal(hash(await readFile(original)), hash(await readFile(new URL(`../public/${target}`, import.meta.url))), relative);
  }
  assert.equal(hash(await readFile(`${root}styles.css`)), hash(await readFile(new URL('../src/styles/reference.css', import.meta.url))));
});
