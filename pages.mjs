// Writes index.html (English) and ru.html (Russian) with every text already in the HTML, so search engines
// read the page without running its scripts. Run after changing index.html or text.js:  node pages.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const SITE = 'https://artj1.github.io/StreamARTJ/';
const { TEXT, LISTS, TRUST, GAMES, MORE, EVERY, QA, FOUR, STEPS, PACKS } =
  new Function(readFileSync('text.js', 'utf8') + ';return{TEXT,LISTS,TRUST,GAMES,MORE,EVERY,QA,FOUR,STEPS,PACKS}')();
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const src = readFileSync('index.html', 'utf8').replace(/\r\n/g, '\n');
for (const [L, lang, file] of [[0, 'en', 'index.html'], [1, 'ru', 'ru.html']]) {
  const t = p => esc(p[L]), li = (a, b) => `<li><b>${t(a)}</b> <span>${t(b)}</span></li>`;
  const lists = {
    trust: TRUST.map(x => `<li>${t(x)}</li>`), plats: LISTS.plats.map(x => `<li>${t(x)}</li>`),
    soundList: LISTS.soundList.map(x => `<li>${t(x)}</li>`), spec: LISTS.spec.map(x => `<li>${t(x)}</li>`),
    camList: LISTS.camList.map(x => `<li><b>${esc(x[L])}</b> <span>${esc(x[2 + L])}</span></li>`),
    looksList: LISTS.looksList.map(x => `<li><b>${esc(x[L])}</b> <span>${esc(x[2 + L])}</span></li>`),
    gtabs: GAMES.map(([, n, d]) => `<button><b>${t(n)}</b><span>${t(d)}</span></button>`), gchips: MORE.map(x => `<span>${t(x)}</span> `),
    steps: STEPS.map(([a, b]) => li(a, b)), four: FOUR.map(([a, b]) => li(a, b)),
    qa: QA.map(([q, a]) => `<details><summary>${t(q)}</summary><p>${t(a)}</p></details>`),
    every: EVERY.map(([n, rows]) => `<section class="grp"><h3>${t(n)}</h3><ul>${rows.map(r => `<li>${esc(r[L].split(' ~')[0])}</li>`).join('')}</ul></section>`),
  };
  const url = L ? SITE + 'ru.html' : SITE, title = t(TEXT.seoT), about = t(TEXT.seoD);
  const head = `<!--seo-->
<title>${title}</title>
<meta name="description" content="${about}">
<meta name="robots" content="index, follow, max-image-preview:large, max-video-preview:-1">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${SITE}">
<link rel="alternate" hreflang="ru" href="${SITE}ru.html">
<link rel="alternate" hreflang="x-default" href="${SITE}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="StreamARTJ">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${about}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}media/og-${lang}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="${L ? 'ru_RU' : 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebPage', '@id': url, url, name: TEXT.seoT[L], description: TEXT.seoD[L], inLanguage: lang, image: `${SITE}media/og-${lang}.jpg`, author: { '@id': 'https://artj1.github.io/#person' } }).replace(/</g, '\\u003c')}</script>
<!--/seo-->`;
  let h = src.replace(/<html lang="\w+"[^>]*>/, `<html lang="${lang}" data-page="${lang}">`).replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, () => head);
  h = h.replace(/(<(\w+)[^>]*\bdata-t="(\w+)"[^>]*>)[^<]*(<\/\2>)/g, (_, a, __, k, z) => a + t(TEXT[k]) + z)
    .replace(/(<img[^>]*data-alt="(\w+)"[^>]*alt=")[^"]*/g, (_, a, k) => a + t(TEXT[k]));
  for (const [id, items] of Object.entries(lists)) {
    const n = h.length, was = h;
    h = h.replace(new RegExp(`(<(\\w+)[^>]*\\bid="${id}"[^>]*>)(?:<!--list-->[\\s\\S]*?<!--/list-->)?(</\\2>)`), (_, a, __, z) => `${a}<!--list-->${items.join('')}<!--/list-->${z}`);
    if (!h.includes(`id="${id}"`) || (h === was && file === 'ru.html')) throw new Error(`no place for ${id}`);
  }
  writeFileSync(file, h);
  console.log(file, h.length);
}
const day = new Date().toISOString().slice(0, 10), alt = `<xhtml:link rel="alternate" hreflang="en" href="${SITE}"/><xhtml:link rel="alternate" hreflang="ru" href="${SITE}ru.html"/>`;
writeFileSync('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[SITE, SITE + 'ru.html'].map(u => `<url><loc>${u}</loc><lastmod>${day}</lastmod>${alt}</url>`).join('\n')}
</urlset>
`);
