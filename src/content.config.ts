import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { categorias, type Categoria } from './data/site';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    titulo: z.string(),
    descricao: z.string().max(160),
    data: z.coerce.date(),
    atualizado: z.coerce.date().optional(),
    categoria: z.enum(Object.keys(categorias) as [Categoria, ...Categoria[]]),
    autor: z.literal('Gustavo Scaciotti').default('Gustavo Scaciotti'),
    rascunho: z.boolean().default(false),
    faq: z.array(z.object({ p: z.string(), r: z.string() })).min(1),
  }),
});

const cases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cases' }),
  schema: z.object({
    cliente: z.string(),
    segmento: z.string(),
    ordem: z.number().default(0),
    // Só aparece no site com os dois em true.
    ativo: z.boolean(),
    autorizado: z.boolean(),
    contexto: z.string(),
    feito: z.array(z.string()),
    resultado: z.string(),
  }),
});

export const collections = { blog, cases };
