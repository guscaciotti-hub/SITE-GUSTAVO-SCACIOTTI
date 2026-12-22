import { getCollection } from 'astro:content';

export const artigos = async () =>
  (await getCollection('blog', (a) => !a.data.rascunho)).sort(
    (a, b) => b.data.data.valueOf() - a.data.data.valueOf() || a.id.localeCompare(b.id),
  );

export const casesPublicaveis = async () =>
  (await getCollection('cases', (c) => c.data.ativo && c.data.autorizado)).sort((a, b) => a.data.ordem - b.data.ordem);

export const dataBR = (d: Date) =>
  d.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
