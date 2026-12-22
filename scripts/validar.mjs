// Confere o dist/: SEO por página, links internos, nome, dados estruturados.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { parse } from 'node-html-parser';

const erros = [];
const vistos = { title: new Map(), description: new Map() };
const obrigatorios = {
  Person: ['name', 'url', 'jobTitle', 'worksFor', 'address', 'sameAs'],
  Organization: ['name', 'url'],
  WebSite: ['name', 'url'],
  BlogPosting: ['headline', 'datePublished', 'dateModified', 'author', 'image'],
  BreadcrumbList: ['itemListElement'],
  FAQPage: ['mainEntity'],
  Service: ['name', 'provider'],
};
const paginas = readdirSync('dist', { recursive: true }).filter((f) => f.endsWith('.html')).sort();
const docs = new Map(paginas.map((f) => ['/' + f.replace(/index\.html$/, ''), parse(readFileSync(`dist/${f}`, 'utf8'))]));

for (const [url, doc] of docs) {
  const erro = (m) => erros.push(`${url}: ${m}`);
  const meta = (s) => doc.querySelector(s)?.getAttribute('content');
  const texto = doc.querySelector('body').text;

  const title = doc.querySelector('title')?.text;
  const description = meta('meta[name=description]');
  for (const [k, v] of Object.entries({ title, description })) {
    if (!v) erro(`sem ${k}`);
    else if (vistos[k].has(v)) erro(`${k} repetido de ${vistos[k].get(v)}`);
    vistos[k].set(v, url);
  }
  if (description?.length > 160) erro(`description com ${description.length} caracteres`);
  if (doc.querySelectorAll('h1').length !== 1) erro('precisa de exatamente um h1');
  let nivel = 0;
  for (const h of doc.querySelectorAll('h1,h2,h3,h4')) {
    const n = +h.tagName[1];
    if (n > nivel + 1) erro(`salto de título em "${h.text}"`);
    nivel = n;
  }
  if (url !== '/404.html') {
    const canonical = doc.querySelector('link[rel=canonical]')?.getAttribute('href');
    if (!canonical || new URL(canonical).pathname !== url) erro('canonical errado');
    if (meta('meta[property="og:url"]') !== canonical) erro('og:url diferente do canonical');
  }
  for (const p of ['og:title', 'og:description', 'og:image']) if (!meta(`meta[property="${p}"]`)) erro(`sem ${p}`);

  for (const a of doc.querySelectorAll('a[href]')) {
    const href = a.getAttribute('href');
    if (!href.startsWith('/') && !href.startsWith('#')) continue;
    const [p, id] = href.split('#');
    const alvo = docs.get(p || url);
    if (!alvo) erro(`link quebrado ${href}`);
    else if (id && !alvo.getElementById(id)) erro(`âncora inexistente ${href}`);
  }
  if (/scacciotti|scacioti\b|scaccioti/i.test(doc.toString())) erro('sobrenome escrito errado');

  const blocos = doc.querySelectorAll('script[type="application/ld+json"]');
  if (blocos.length !== 1) erro('esperava um bloco JSON-LD');
  const json = blocos[0].text;
  if (json.includes('PREENCHER')) erro('marcador dentro do JSON-LD');
  const nos = JSON.parse(json)['@graph'];
  const ids = new Set(nos.map((n) => n['@id']));
  for (const n of nos) for (const c of obrigatorios[n['@type']] ?? []) if (!n[c]) erro(`${n['@type']} sem ${c}`);
  JSON.stringify(nos, (k, v) => {
    if (v && typeof v === 'object' && Object.keys(v).join() === '@id' && !ids.has(v['@id']) && !v['@id'].endsWith('#artigo')) erro(`@id sem definição: ${v['@id']}`);
    return v;
  });
  for (const t of ['Person', 'Organization', 'WebSite']) if (!nos.some((n) => n['@type'] === t)) erro(`falta ${t}`);
  // Perguntas do schema precisam estar visíveis na página, com o mesmo texto.
  for (const q of nos.find((n) => n['@type'] === 'FAQPage')?.mainEntity ?? [])
    if (!texto.includes(q.name) || !texto.includes(q.acceptedAnswer.text)) erro(`FAQ do schema não visível: ${q.name}`);
  console.log(`${url}  ${nos.map((n) => n['@type']).join(', ')}`);
}
for (const f of ['robots.txt', 'llms.txt', 'sitemap-index.xml', 'og.png', 'favicon.svg']) if (!existsSync(`dist/${f}`)) erros.push(`falta ${f}`);

console.log(erros.length ? `\n${erros.length} erro(s):\n${erros.join('\n')}` : `\n${docs.size} páginas, nenhum erro.`);
process.exit(erros.length ? 1 : 0);
