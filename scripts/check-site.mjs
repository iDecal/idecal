import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { parse } from 'parse5';
import { interiorFilmProductIntros } from '../src/data/interior-film-product-intros.ts';

// Validate generated output, including dynamic content links and local image references.
const root = path.resolve('dist');
async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(entries.map(entry => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(file) : [file];
  }));
  return files.flat();
}
async function exists(file) {
  return stat(file).then(value => value.isFile()).catch(() => false);
}
for (const adminArtifact of ['admin', 'quan-ly-noi-dung', '_routes.json']) {
  const present = await stat(path.join(root, adminArtifact)).then(() => true, error => {
    if (error.code !== 'ENOENT') throw error;
    return false;
  });
  assert.ok(!present, `Unexpected administration artifact: ${adminArtifact}`);
}
const files = (await walk(root)).filter(file => file.endsWith('.html'));
assert.ok(files.length > 0, 'Build must produce HTML pages');
for (const [collection, route] of [['blog', 'blog'], ['projects', 'cong-trinh-hoan-thanh']]) {
  const entries = (await walk(path.resolve('src/content', collection))).filter(file => file.endsWith('.md'));
  assert.ok(entries.length > 0, `${collection} must contain entries`);
  for (const entry of entries) {
    const id = path.basename(entry, '.md').toLowerCase();
    assert.ok(await exists(path.join(root, route, id, 'index.html')), `Missing content page: ${route}/${id}`);
  }
}
const blogIndex = await readFile(path.join(root, 'blog/index.html'), 'utf8');
const blogCategorySamples = [
  ['huong-dan','cach-do-kich-thuoc-kinh-truoc-khi-dat-decal'],
  ['so-sanh-vat-lieu','so-sanh-decal-sua-trong-va-luoi'],
  ['mau-thiet-ke','nam-bo-cuc-decal-kinh-van-phong'],
  ['bao-gia','cach-doc-bao-gia-decal-theo-hang-muc'],
  ['tin-khuyen-mai','cach-cap-nhat-thong-tin-khuyen-mai-idecal'],
];
for (const [category,sample] of blogCategorySamples) {
  const html = await readFile(path.join(root, 'blog', category, 'index.html'), 'utf8');
  assert.ok(blogIndex.includes(`href="/blog/${category}/"`), `Blog index must link to ${category}`);
  assert.ok(html.includes(`href="/blog/${sample}"`), `Category ${category} must include its sample article`);
}
const home = await readFile(path.join(root, 'index.html'), 'utf8');
const projectIndex = await readFile(path.join(root, 'cong-trinh-hoan-thanh/index.html'), 'utf8');
const projectFiles = (await walk(path.resolve('src/content/projects'))).filter(file => file.endsWith('.md'));
const indexProjects = projectIndex.match(/class="project-card(?=[\s"])/g) ?? [];
assert.equal(indexProjects.length, projectFiles.length, 'Project index must display every project');
assert.equal((projectIndex.match(/class="project-photo-card-link(?=[\s"])/g) ?? []).length, projectFiles.length, 'Project index must use the shared photo cards');
assert.ok(home.includes('href="/cong-trinh-hoan-thanh/"'), 'Home must link to the full project index');
// Verify the approved homepage source.
const sourceAudit = JSON.parse(await readFile('src/content/homepage/source-audit.json', 'utf8'));
const sourceMain = home.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '';
const decodeText = value => value.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&apos;|&#039;/g, "'").replace(/&nbsp;/g, ' ').replace(/&#(\d+);/g, (_,code) => String.fromCodePoint(Number(code))).replace(/&#x([0-9a-f]+);/gi, (_,code) => String.fromCodePoint(parseInt(code,16)));
const normalizeText = value => value.replace(/\s+/g, ' ').trim();
assert.doesNotMatch(sourceMain, /\bdata-recent-projects\b/, 'Homepage must omit the recent projects section');
const actualHomeText = normalizeText(decodeText(sourceMain.replace(/<[^>]*>/g, ' ')));
assert.equal(actualHomeText, normalizeText(sourceAudit.mainText), 'Homepage must preserve approved content, including requested service and CTA revisions');
for (const id of sourceAudit.sections) assert.ok(home.includes(`id="${id}"`), `Missing source homepage section: ${id}`);
assert.ok(!home.includes('id="wpadminbar"'), 'WordPress administration must not be published');
assert.ok(!home.includes('google_gtagjs-js'), 'Saved administration/tracking scripts must not be imported');


const regionSlugs = ['tp-ho-chi-minh', 'vung-tau', 'dong-nai', 'nha-trang', 'quy-nhon', 'binh-duong', 'da-nang', 'ha-noi'];
const regionIndex = await readFile(path.join(root, 'khu-vuc/index.html'), 'utf8');
const regionDescriptions = new Set();
for (const slug of regionSlugs) {
  const file = path.join(root, 'khu-vuc', slug, 'index.html');
  assert.ok(await exists(file), `Missing regional page: ${slug}`);
  assert.ok(regionIndex.includes(`href="/khu-vuc/${slug}/"`), `Region index must link to ${slug}`);
  const html = await readFile(file, 'utf8');
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert.ok(description, `${slug} must have a description`);
  regionDescriptions.add(description);
  assert.ok(html.includes('href="/khu-vuc"'), `${slug} must link back to the regional index`);
}
assert.equal(regionDescriptions.size, regionSlugs.length, 'Regional descriptions must be distinct');

const catalogueProducts = JSON.parse(await readFile('src/data/products.json', 'utf8'));
const catalogueCategories = JSON.parse(await readFile('src/data/product-categories.json', 'utf8'));
assert.equal(new Set(catalogueProducts.map(product => product.slug)).size, catalogueProducts.length, 'Product slugs must be unique');
const catalogueIndex = await readFile(path.join(root, 'san-pham/index.html'), 'utf8');
const legacyRedirects = await readFile('public/_redirects', 'utf8');
const completedProjectDir = path.join(root, 'cong-trinh-hoan-thanh');
const projectSubroutes = (await readdir(completedProjectDir, { withFileTypes: true })).filter(entry => entry.isDirectory());
for (const suffix of ['', ...projectSubroutes.map(entry => '/' + entry.name)]) {
  const canonical = '/cong-trinh-hoan-thanh' + suffix + '/';
  for (const oldPath of ['/du-an' + suffix, '/du-an' + suffix + '/']) {
    assert.ok(legacyRedirects.split('\n').includes(`${oldPath} ${canonical} 301`), `Missing project redirect: ${oldPath}`);
  }
}
for (const category of catalogueCategories) {
  const categoryPage = path.join(root, category.slug, 'index.html');
  const expected = catalogueProducts.filter(product => product.category === category.slug).length;
  if (category.catalogueOnly) {
    assert.ok(!(await exists(categoryPage)), `Catalogue-only category must not have a landing page: ${category.slug}`);
    assert.ok(catalogueIndex.includes(`href="/san-pham/?danh-muc=${category.slug}#danh-muc"`), `Missing catalogue link: ${category.slug}`);
    assert.equal((catalogueIndex.match(new RegExp(`data-category="${category.slug}"`, 'g')) ?? []).length, expected);
    continue;
  }
  assert.ok(await exists(categoryPage), `Missing product category: ${category.slug}`);
  const html = await readFile(categoryPage, 'utf8');
  if (category.slug === 'phim-cach-nhiet') {
    assert.ok(html.includes('href="/phim-cach-nhiet/nha-kinh/"'), 'Thermal category must link to its new residential subcategory');
  } else if (!['decal-mo-dan-kinh', 'decal-pvc', 'phim-bao-ve'].includes(category.slug)) assert.equal((html.match(/class="catalogue-card\b/g) ?? []).length, expected, `Legacy category count mismatch: ${category.slug}`);
}
// New navigation groups may overlap by application while preserving original product URLs.
const landingSamples = [
  ['decal-mo-dan-kinh', 'decal-mo-in-logo-thuong-hieu'],
  ['decal-pvc', 'decal-mau-xam-dam-nhat-co-san-keo'],
  ['phim-cach-nhiet-nha-kinh', 'phim-cach-nhiet-rs20'],
  ['film-dan-noi-that', 'film-dan-noi-that-van-go'],
  ['decal-dan-kinh-van-phong', 'decal-mo-cat-logo-thuong-hieu'],
  ['film-bao-ve-noi-that', 'phim-ppf-tph'],
  ['decal-quang-cao', 'decal-trong-dan-kinh-quang-cao'],
];
for (const [slug, sample] of landingSamples) {
  const html = await readFile(path.join(root, slug, 'index.html'), 'utf8');
  assert.ok(catalogueIndex.includes(`href="/${slug}"`), `Product index must link to landing ${slug}`);
  if (slug === 'decal-dan-kinh-van-phong') {
    assert.ok(html.includes('office-glass-page') && html.includes('id="bao-gia-van-phong"'), 'Office landing must render imported editorial content and prices');
    continue;
  }
  if (slug === 'phim-cach-nhiet-nha-kinh') {
    assert.ok(html.includes('data-film-products') && html.includes('id="mau-san-pham"'), 'Thermal landing must show the imported film catalogue');
    continue;
  }
  assert.ok(html.includes(`data-product-id="${sample}"`) || html.includes(`data-protection-film="${sample}"`), `Landing ${slug} must show relevant sample ${sample}`);
  assert.ok(html.includes('id="mau-san-pham"'), `Landing ${slug} must contain a product catalogue`);
  if (slug === 'film-bao-ve-noi-that') assert.ok(html.includes('data-protection-film="phim-bao-ve-kinh-safety-4ml"'), 'Protection landing must include glass safety film alongside PPF');
}
// Flat material URLs must retain permanent redirects from both legacy URL variants.
for (const slug of new Set([...catalogueCategories.filter(category => !category.catalogueOnly).map(category => category.slug), ...landingSamples.map(([slug]) => slug)])) {
  for (const suffix of ['', '/']) {
    const destination=slug==='phim-cach-nhiet'?'phim-cach-nhiet-nha-kinh':slug==='phim-bao-ve'?'film-bao-ve-noi-that':slug;
    assert.ok(legacyRedirects.split('\n').includes(`/danh-muc-san-pham/${slug}${suffix} /${destination}/ 301`), `Missing material URL redirect: ${slug}${suffix}`);
  }
  const html = await readFile(path.join(root, slug, 'index.html'), 'utf8');
  const canonicalSlug=slug==='phim-cach-nhiet'?'phim-cach-nhiet-nha-kinh':slug;
  assert.ok(html.includes(`rel="canonical" href="https://idecal.vn/${canonicalSlug}/"`), `Wrong material canonical: ${slug}`);
}
assert.ok(!(await readFile(path.join(root, 'sitemap.xml'), 'utf8')).includes('/danh-muc-san-pham/'), 'Sitemap must use flat material URLs');
const pvcPalette = JSON.parse(await readFile('src/data/pvc-colors.json', 'utf8'));
const pvcLanding = await readFile(path.join(root, 'decal-pvc/index.html'), 'utf8');
assert.equal(new Set(pvcPalette.colors.map(color => color.productSlug)).size, pvcPalette.colors.length, 'Every color must link to a distinct product');
for (const color of pvcPalette.colors) {
  assert.ok(catalogueProducts.some(product => product.slug === color.productSlug), `Missing color product: ${color.productSlug}`);
  assert.ok(pvcLanding.includes(`href="/san-pham/${color.productSlug}"`), `Missing color link: ${color.name}`);
  assert.match(color.hex, /^#[0-9a-f]{6}$/i, `Invalid swatch color: ${color.name}`);
}
const serviceIndex = await readFile(path.join(root, 'dich-vu/index.html'), 'utf8');
for (const slug of ['thiet-ke-decal','in-an-gia-cong-decal','cat-decal-theo-yeu-cau']) {
  assert.ok(await exists(path.join(root, 'dich-vu', slug, 'index.html')), `Missing service offering ${slug}`);
  assert.ok(serviceIndex.includes(`href="/dich-vu/${slug}/"`), `Service index must link to ${slug}`);
}
for (const [name, href] of [
  ['Thi công decal dán kính', '/decal-dan-kinh-van-phong/'],
  ['Thi công phim cách nhiệt', '/phim-cach-nhiet-nha-kinh/'],
]) {
  assert.ok(await exists(path.join(root, href, 'index.html')), `Missing service destination ${href}`);
  assert.ok(new RegExp(`<a href="${href}"[^>]*>${name}</a>`).test(home), `Header must link to ${name}`);
  assert.ok(new RegExp(`<a href="${href}"[^>]*>${name}</a>`).test(serviceIndex), `Service index must link to ${name}`);
}
for (const product of catalogueProducts) {
  assert.ok(catalogueCategories.some(category => category.slug === product.category), `Unknown category for ${product.slug}`);
  const productPage = path.join(root, 'san-pham', product.slug, 'index.html');
  assert.ok(await exists(productPage), `Missing product page: ${product.slug}`);
  const html = await readFile(productPage, 'utf8');
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
  const schema = schemas.flatMap(item => item['@graph'] ?? [item]).find(item => item['@type'] === 'Product') ?? {};
  assert.equal(schema['@type'], 'Product', `Missing Product structured data: ${product.slug}`);
  assert.equal(schema.name, product.name, `Product schema mismatch: ${product.slug}`);
  // The custom interior-film pages cover furniture and other non-glass surfaces.
  if (!interiorFilmProductIntros[product.slug]) {
    assert.ok(html.includes('data-measurement-open'), 'Product must offer a glass measurement guide: ' + product.slug);
    assert.ok(html.includes('/huong-dan-do-kinh/?san-pham=' + encodeURIComponent(product.slug)), 'Measurement guide must preserve product context: ' + product.slug);
  }
  assert.ok(legacyRedirects.includes(`/${product.slug} /san-pham/${product.slug}/ 301`), `Missing legacy redirect: ${product.slug}`);
}
assert.equal((catalogueIndex.match(/class="catalogue-card\b/g) ?? []).length, catalogueProducts.length, 'Product index must list all products');
assert.ok(catalogueIndex.includes('data-catalog-filters'), 'Product index must offer catalogue filters');
assert.equal((catalogueIndex.match(/<dt[^>]*>Giá tham khảo<\/dt>/g) ?? []).length, catalogueProducts.length, 'Each catalogue card shows its reference price');

// The generic action pass must leave dedicated Hero V4 buttons and their arrows intact.
for (const route of ['lien-he-idecal', 'mau-component', 'component']) {
  const document = parse(await readFile(path.join(root, route, 'index.html'), 'utf8'));
  const descendants = node => [node, ...(node.childNodes ?? []).flatMap(descendants)];
  const hero = descendants(document).find(node => node.tagName === 'section'
    && node.attrs.some(attr => attr.name === 'class' && attr.value.split(' ').includes('contact-hero-block')));
  assert.ok(hero, `Hero V4: ${route}`);
  const buttons = descendants(hero).filter(node =>
    node.tagName === 'a' && node.attrs.some(attr => attr.name === 'data-cta-custom')
  );
  assert.equal(buttons.length, 2, `Hero V4 buttons: ${route}`);
  for (const button of buttons) {
    assert.ok(!button.attrs.some(attr => ['data-site-cta', 'data-cta-text'].includes(attr.name)),
      `Hero V4 must retain its button presentation: ${route}`);
    assert.ok(button.childNodes.some(node => node.tagName === 'svg'), `Missing Hero V4 arrow: ${route}`);
  }
}

let references = 0;
const failures = [];
for (const file of files) {
  const html = await readFile(file, 'utf8');
  const route = '/' + path.relative(root, file).replaceAll(path.sep, '/').replace(/index\.html$/, '');
  const check = (condition, message) => { if (!condition) failures.push(`${route}: ${message}`); };
  check(/<title>[^<]+<\/title>/.test(html), 'missing title');
  check((html.match(/<h1\b/g) ?? []).length === 1, 'expected exactly one h1');
  check((html.match(/<main\b/g) ?? []).length === 1, 'expected exactly one main landmark');
  check(/rel="canonical" href="https:\/\/idecal\.vn\//.test(html), 'invalid canonical URL');
  for (const match of html.matchAll(/<(?:a|img|script|link|button)\b[^>]*>/g)) {
    const tag = match[0];
    if (tag.startsWith('<img')) {
      check(/\salt="[^"]*"/.test(tag), 'image missing alt attribute');
    }
    for (const attribute of tag.matchAll(/\b(?:href|src|data-src)="([^"]*)"/g)) {
      const value = attribute[1].replaceAll('&amp;', '&');
      check(!value.includes('undefined'), `undefined reference: ${value}`);
      if (!value || /^(?:https?:|tel:|mailto:|data:)/.test(value)) continue;
      check(value !== '#', 'placeholder anchor');
      const url = new URL(value, `https://idecal.vn${route}`);
      const pathname = decodeURIComponent(url.pathname).replace(/^\/+/, '');
      const target = path.join(root, pathname);
      const resolved = await exists(target) ? target : path.join(target, 'index.html');
      check(await exists(resolved), `missing local reference: ${value}`);
      if (url.hash && resolved.endsWith('.html') && await exists(resolved)) {
        const destination = await readFile(resolved, 'utf8');
        const id = decodeURIComponent(url.hash.slice(1));
        check(destination.includes(`id="${id}"`), `missing anchor: ${value}`);
      }
      references++;
    }
  }
}
assert.deepEqual(failures, [], failures.join('\n'));
console.log(`Passed: ${files.length} pages, ${references} local references; titles, headings, metadata, images and anchors verified.`);
