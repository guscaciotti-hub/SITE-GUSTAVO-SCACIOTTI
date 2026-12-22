// Fonte única dos fatos do site. O que está null aparece como [PREENCHER: ...] na página
// e fica fora dos dados estruturados até ser confirmado.
export const site = {
  nome: 'Gustavo Scaciotti',
  cargo: 'Estrategista de tráfego pago e growth',
  descricao:
    'Gustavo Scaciotti é estrategista de tráfego pago e growth e fundador da Evoluze, assessoria de marketing estratégico em São Vicente/SP. Meta Ads e Google Ads.',
  cidade: 'São Vicente',
  uf: 'SP',
  regiao: 'Baixada Santista',
  anosMarketing: 'Mais de 15 anos',
  anosTrafego: 'Mais de 10 anos',

  verba: null as string | null, // ex.: 'Mais de R$ 3 milhões'
  clientes: null as string | null, // ex.: 'Mais de 00'
  whatsapp: null as string | null, // só dígitos, com 55 e DDD. ex.: '5513999999999'
  linkedin: null as string | null, // URL completa do perfil

  instagram: 'https://www.instagram.com/gustavo.scaciotti/',
  sites: ['https://evoluzemarketing.com.br/', 'https://gustavoodonto.com.br/', 'https://conveniozero.netlify.app/'],
};

export const evoluze = {
  nome: 'Evoluze',
  url: 'https://evoluzemarketing.com.br/',
  natureza: 'Assessoria de marketing estratégico',
};

export const falta = (o: string) => `[PREENCHER: ${o}]`;

/** 5513999999999 -> (13) 99999-9999 */
export const telefone = (n: string) => n.replace(/^55(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');

export const categorias = {
  'clinicas-e-consultorios': {
    nome: 'Clínicas e consultórios',
    descricao: 'Aquisição de paciente particular, atendimento e método para clínicas e consultórios. Artigos de Gustavo Scaciotti.',
  },
  'publicidade-na-saude': {
    nome: 'Publicidade na saúde',
    descricao: 'O que os conselhos permitem e vedam na divulgação de serviços de saúde, explicado por quem opera anúncio. Artigos de Gustavo Scaciotti.',
  },
  'trafego-pago': {
    nome: 'Tráfego pago',
    descricao: 'Meta Ads, Google Ads, rastreamento e o caminho do anúncio até a venda. Artigos de Gustavo Scaciotti.',
  },
  'gestores-de-trafego': {
    nome: 'Gestores de tráfego',
    descricao: 'Operação, carteira e clientes em dólar para gestores de tráfego e agências. Artigos de Gustavo Scaciotti.',
  },
} as const;
export type Categoria = keyof typeof categorias;
