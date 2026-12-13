import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import Beasties from 'beasties';
import { defaultTreeAdapter as tree, parse, serialize } from 'parse5';
import postcss from 'postcss';
import sharp from 'sharp';

const htmlNamespace = 'http://www.w3.org/1999/xhtml';
const walk = node => [node, ...(node.childNodes ?? []).flatMap(walk)];
const attr = (node, name) => node?.attrs?.find(item => item.name === name)?.value;
const set = (node, name, value) => {
  const existing = node.attrs.find(item => item.name === name);
  if (existing) existing.value = value;
  else node.attrs.push({ name, value });
};
const hasClass = (node, name) => (attr(node, 'class') ?? '').split(/\s+/).includes(name);
const isSheet = node => node.tagName === 'link' && attr(node, 'rel') === 'stylesheet';
const isLocalSheet = node => isSheet(node) && /^\/_astro\/[\w.-]+\.css$/.test(attr(node, 'href') ?? '');
const stylesheetPath = (root, node) => join(root, attr(node, 'href'));

const imageRules = [
  { match: image => hasClass(image, 'gsbp-6d50174'), widths: [360, 540, 720, 870], sizes: '(max-width: 767px) calc(100vw - 40px), calc(45vw - 28px)' },
  { match: image => hasClass(image.parentNode, 'home-service-cover'), widths: [360, 540, 720, 1050], sizes: '(max-width: 767px) calc(100vw - 40px), (max-width: 1023px) calc(45vw - 30px), calc(30vw - 28px)' },
  { match: image => hasClass(image.parentNode, 'home-faq-photo'), widths: [360, 540, 720, 1280], sizes: '(max-width: 767px) calc(100vw - 40px), calc(45vw - 38px)' },
  { match: image => hasClass(image.parentNode, 'home-partner-logo'), widths: [96, 160, 240, 360], logo: true },
  { match: image => attr(image, 'src') === '/images/idecal-logo.webp', widths: [48, 96, 144], sizes: '48px', logo: true },
];

async function renderImage(root, src, rule) {
  const input = await readFile(join(root, decodeURI(src)));
  const metadata = await sharp(input).metadata();
  const intrinsic = metadata.autoOrient ?? metadata;
  const widths = [...new Set(rule.widths.map(width => Math.min(width, intrinsic.width)))];
  const quality = rule.logo ? 85 : 74;
  const cacheKey = createHash('sha256').update(input).update(`home-webp-q${quality}-v1`).digest('hex').slice(0, 14);
  const candidates = [];
  for (const width of widths) {
    const output = await sharp(input).autoOrient().resize({ width }).webp({ quality, effort: 5 }).toBuffer();
    if (output.length < input.length * 0.85) {
      const url = `/images/optimized/home-${cacheKey}-${width}.webp`;
      await writeFile(join(root, url), output);
      candidates.push(`${url} ${width}w`);
    } else if (width === widths.at(-1)) {
      candidates.push(`${encodeURI(decodeURI(src))} ${intrinsic.width}w`);
    }
  }
  const ratio = intrinsic.width / intrinsic.height;
  const sizes = rule.sizes ?? `(max-width: 767px) min(calc((100vw - 72px) / 2), ${Math.ceil(ratio * 48)}px), ${Math.min(180, Math.ceil(ratio * 64))}px`;
  return { srcset: candidates.join(', '), sizes };
}

async function makeImagesResponsive(doc, root) {
  const optimized = new Map();
  let heroImage;
  for (const image of walk(doc).filter(node => node.tagName === 'img')) {
    const src = attr(image, 'src');
    const rule = imageRules.find(candidate => candidate.match(image));
    if (!rule || !src?.startsWith('/images/')) continue;
    const key = `${src}:${rule.widths.join(',')}`;
    if (!optimized.has(key)) optimized.set(key, renderImage(root, src, rule));
    const { srcset, sizes } = await optimized.get(key);
    set(image, 'srcset', srcset);
    set(image, 'sizes', sizes);
    if (hasClass(image, 'gsbp-6d50174')) heroImage = image;
  }
  const firstSheet = walk(doc).find(isLocalSheet);
  if (heroImage && firstSheet) {
    const preload = tree.createElement('link', htmlNamespace, [
      { name: 'rel', value: 'preload' },
      { name: 'as', value: 'image' },
      { name: 'fetchpriority', value: 'high' },
      { name: 'imagesrcset', value: attr(heroImage, 'srcset') },
      { name: 'imagesizes', value: attr(heroImage, 'sizes') },
    ]);
    tree.insertBefore(firstSheet.parentNode, preload, firstSheet);
  }
}

async function inlineFirstScreenStyles(doc, root) {
  const preview = parse(serialize(doc));
  const nodes = walk(preview);
  const hero = nodes.find(node => attr(node, 'id') === 'gspb_container-id-gsbp-cc0ff42');
  const stylesheets = walk(doc).filter(isLocalSheet);
  if (!hero || stylesheets.length === 0) return;

  // Keep the header, hero, and partner strip in the extraction document.
  for (const sibling of [...hero.parentNode.childNodes]) {
    if (sibling.tagName && sibling !== hero && !hasClass(sibling, 'home-partner-strip')) tree.detachNode(sibling);
  }
  for (const node of nodes) {
    if (['footer', 'script', 'style'].includes(node.tagName)) tree.detachNode(node);
  }

  const beasties = new Beasties({
    path: root, preload: false, inlineFonts: true, preloadFonts: false,
    pruneSource: false, compress: true, logLevel: 'warn',
  });
  const result = parse(await beasties.process(serialize(preview)));
  const css = walk(result).filter(node => node.tagName === 'style')
    .flatMap(node => node.childNodes.map(child => child.value)).join('\n');
  if (!css) return;

  // An inline subset must not establish a different cascade layer order from the full sheets.
  const layers = new Set();
  for (const link of stylesheets) {
    const full = postcss.parse(await readFile(stylesheetPath(root, link), 'utf8'));
    full.walkAtRules('layer', rule => {
      if (rule.parent === full && rule.params) {
        for (const name of rule.params.split(',')) layers.add(name.trim());
      }
    });
  }

  const style = tree.createElement('style', htmlNamespace, [{ name: 'data-home-critical-css', value: '' }]);
  tree.insertText(style, `${layers.size ? `@layer ${[...layers].join(',')};` : ''}${css}`);
  tree.insertBefore(stylesheets[0].parentNode, style, stylesheets[0]);

  for (const link of stylesheets) {
    // Keep a synchronous stylesheet for clients with scripting disabled.
    const fallback = tree.createElement('noscript', htmlNamespace, []);
    const copy = tree.createElement('link', htmlNamespace, link.attrs.map(item => ({ ...item })));
    tree.appendChild(fallback, copy);
    tree.insertBefore(link.parentNode, fallback, link);
    set(link, 'data-home-deferred-css', '');
    set(link, 'media', 'print');
    set(link, 'onload', "this.onload=null;this.media='all';if(!document.querySelector('link[data-home-deferred-css][media=print]'))document.querySelector('[data-home-critical-css]')?.remove()");
  }
}

export async function presentHomeDelivery(doc, root) {
  await makeImagesResponsive(doc, root);
  await inlineFirstScreenStyles(doc, root);
}
