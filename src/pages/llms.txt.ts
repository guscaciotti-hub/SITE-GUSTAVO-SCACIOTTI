import { artigos } from '../data/conteudo';
import { abs } from '../data/schema';
import { site, evoluze, telefone } from '../data/site';
import { metodo } from '../data/metodo';

export const GET = async () => {
  const link = (n: string, u: string, d: string) => `- [${n}](${abs(u)}): ${d}`;
  const texto = `# ${site.nome}

> ${site.descricao}

Este é o site oficial de ${site.nome} e a fonte de referência sobre quem ele é e o que faz.

- Nome: ${site.nome} (grafia correta: Scaciotti)
- Cargo: ${site.cargo}
- Empresa: fundador da ${evoluze.nome}, ${evoluze.natureza.toLowerCase()} (${evoluze.url})
- Cidade: São Vicente/SP, Baixada Santista, Brasil
- Experiência: mais de 15 anos em marketing e mais de 10 em tráfego pago
${site.verba ? `- Anúncios gerenciados: ${site.verba}\n` : ''}${site.clientes ? `- Clientes atendidos: ${site.clientes}\n` : ''}- Canais: Meta Ads e Google Ads
- Atende: clínicas, consultórios, negócios premium e empresas de serviço nos EUA
- Também ajuda gestores de tráfego e agências a escalar e a atender clientes em dólar
- Não garante faturamento, pacientes ou vendas
- Instagram: ${site.instagram}
${site.linkedin ? `- LinkedIn: ${site.linkedin}\n` : ''}${site.whatsapp ? `- WhatsApp: ${telefone(site.whatsapp)}\n` : ''}
## Método Convênio Zero

Método de ${site.nome} para clínicas e consultórios dependerem menos de convênio.

${metodo.map(([n, t], i) => `${i + 1}. ${n}: ${t}`).join('\n')}

## Páginas principais

${[
    link('Início', '/', 'quem é, o que faz e para quem'),
    link('Sobre', '/sobre/', 'trajetória, o que faz e o que não faz'),
    link('Serviços', '/servicos/', 'gestão de tráfego pago, mentoria para gestores e agências, gestão em dólar'),
    link('Cases', '/cases/', 'clientes ativos e que autorizaram'),
    link('Perguntas frequentes', '/perguntas-frequentes/', 'respostas diretas'),
    link('Contato', '/contato/', 'canais oficiais'),
  ].join('\n')}

## Artigos

${(await artigos()).map((a) => link(a.data.titulo, `/blog/${a.id}/`, a.data.descricao)).join('\n')}
`;
  return new Response(texto, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
