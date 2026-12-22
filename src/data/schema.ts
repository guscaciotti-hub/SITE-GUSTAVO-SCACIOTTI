import { site, evoluze } from './site';

export const BASE = import.meta.env.SITE.replace(/\/$/, '');
export const abs = (p: string) => BASE + p;
const PESSOA = `${BASE}/#pessoa`;
const EMPRESA = `${BASE}/#evoluze`;
const SITE = `${BASE}/#site`;
export const ref = { pessoa: { '@id': PESSOA }, empresa: { '@id': EMPRESA }, site: { '@id': SITE } };

const endereco = {
  '@type': 'PostalAddress',
  addressLocality: site.cidade,
  addressRegion: site.uf,
  addressCountry: 'BR',
};

// Entidades fixas: vão em todas as páginas, sempre com os mesmos @id.
export const entidades = [
  {
    '@type': 'Person',
    '@id': PESSOA,
    name: site.nome,
    url: `${BASE}/`,
    jobTitle: site.cargo,
    description: site.descricao,
    worksFor: ref.empresa,
    address: endereco,
    knowsLanguage: 'pt-BR',
    knowsAbout: ['Tráfego pago', 'Meta Ads', 'Google Ads', 'Growth', 'Aquisição de pacientes particulares', 'Método Convênio Zero'],
    ...(site.whatsapp && { telephone: `+${site.whatsapp}` }),
    sameAs: [site.instagram, ...(site.linkedin ? [site.linkedin] : []), ...site.sites],
  },
  {
    '@type': 'Organization',
    '@id': EMPRESA,
    name: evoluze.nome,
    url: evoluze.url,
    description: `${evoluze.natureza} fundada por ${site.nome}.`,
    founder: ref.pessoa,
    address: endereco,
  },
  {
    '@type': 'WebSite',
    '@id': SITE,
    url: `${BASE}/`,
    name: site.nome,
    inLanguage: 'pt-BR',
    publisher: ref.pessoa,
    about: ref.pessoa,
  },
];

export type Pergunta = { p: string; r: string };
export const faqSchema = (url: string, itens: Pergunta[]) => ({
  '@type': 'FAQPage',
  '@id': `${url}#perguntas`,
  inLanguage: 'pt-BR',
  mainEntity: itens.map(({ p, r }) => ({
    '@type': 'Question',
    name: p,
    acceptedAnswer: { '@type': 'Answer', text: r },
  })),
});
