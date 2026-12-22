// Lista todo [PREENCHER] que aparece no site gerado. Com --bloquear, sai com erro se houver algum.
import { readdirSync, readFileSync } from 'node:fs';
import { parse } from 'node-html-parser';
let total = 0;
for (const f of readdirSync('dist', { recursive: true }).filter((f) => /\.(html|txt)$/.test(f)).sort()) {
  const bruto = readFileSync(`dist/${f}`, 'utf8');
  const texto = f.endsWith('.html') ? parse(bruto).querySelector('body').text : bruto;
  const achados = texto.match(/\[PREENCHER: [^\]]+\]/g) ?? [];
  if (!achados.length) continue;
  console.log(`\n/${f.replace(/index\.html$/, '')}`);
  achados.forEach((a) => console.log(`  ${a}`));
  total += achados.length;
}
console.log(`\n${total} pendência(s) visível(is).`);
if (total && process.argv.includes('--bloquear')) process.exit(1);
