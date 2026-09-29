import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import {
  prerenderRoutes,
  render,
  renderHead,
  sitemapRoutes,
  siteOrigin,
} from '../dist-server/entry-server.js';

const projectRoot = process.cwd();
const outputRoot = path.join(projectRoot, 'dist');
const template = await readFile(path.join(outputRoot, 'index.html'), 'utf8');

function createDocument(pathname) {
  const { html, language } = render(pathname);
  const direction = language === 'ar' ? 'rtl' : 'ltr';
  const head = renderHead(pathname);

  return template
    .replace(
      /<html\b[^>]*>/i,
      `<html lang="${language}" dir="${direction}" data-language="${language}">`,
    )
    .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
    .replace(
      /<(?:meta|link)\b[^>]*data-sss-route-meta(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?[^>]*>\s*/gi,
      '',
    )
    .replace('</head>', `    ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
}

async function writeRoute(pathname) {
  const outputPath =
    pathname === '/'
      ? path.join(outputRoot, 'index.html')
      : path.join(outputRoot, `${pathname.replace(/^\//, '')}.html`);

  await mkdir(path.dirname(outputPath), { recursive: true });
  await writeFile(outputPath, createDocument(pathname), 'utf8');
}

for (const pathname of prerenderRoutes) {
  await writeRoute(pathname);
}

await writeFile(path.join(outputRoot, '404.html'), createDocument('/404'), 'utf8');

function escapeXml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function absoluteUrl(pathname) {
  return new URL(pathname, siteOrigin).href;
}

const sitemapEntries = sitemapRoutes.flatMap((route) =>
  Object.entries(route.paths).map(([language, pathname]) => {
    const englishUrl = absoluteUrl(route.paths.en);
    const arabicUrl = absoluteUrl(route.paths.ar);
    const currentUrl = absoluteUrl(pathname);

    return [
      '  <url>',
      `    <loc>${escapeXml(currentUrl)}</loc>`,
      `    <xhtml:link rel="alternate" hreflang="en-BH" href="${escapeXml(englishUrl)}" />`,
      `    <xhtml:link rel="alternate" hreflang="ar-BH" href="${escapeXml(arabicUrl)}" />`,
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(englishUrl)}" />`,
      '  </url>',
    ].join('\n');
  }),
);

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
  '        xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...sitemapEntries,
  '</urlset>',
  '',
].join('\n');

const robots = [
  'User-agent: *',
  'Allow: /',
  '',
  `Sitemap: ${siteOrigin}/sitemap.xml`,
  '',
].join('\n');

await writeFile(path.join(outputRoot, 'sitemap.xml'), sitemap, 'utf8');
await writeFile(path.join(outputRoot, 'robots.txt'), robots, 'utf8');

console.log(
  `Prerendered ${prerenderRoutes.length} localized routes plus 404, sitemap, and robots files.`,
);
