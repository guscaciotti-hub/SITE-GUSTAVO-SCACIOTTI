# Site pessoal de Gustavo Scaciotti

Site estático em [Astro](https://astro.build), sem JavaScript no navegador. Todo o conteúdo sai no HTML.

```bash
npm install
npm run dev         # abre em http://localhost:4321
npm run build       # gera a pasta dist/
npm run validar     # confere títulos, links, canonical e dados estruturados
npm run pendencias  # lista os [PREENCHER] que ainda aparecem no site
```

## Onde mexer

| O quê | Onde |
|---|---|
| Verba, clientes, WhatsApp, LinkedIn | `src/data/site.ts`. O que está `null` aparece como [PREENCHER] |
| Domínio | `site` em `astro.config.mjs` |
| Fotos | `src/assets/fotos/` (veja o LEIA-ME de lá) |
| Artigos | `src/content/blog/` |
| Cases | `src/content/cases/`. Só aparece com `ativo: true` e `autorizado: true` |
| Perguntas frequentes | `src/data/faq.ts` |
| Textos das páginas | `src/pages/` |

## Novo artigo

Crie `src/content/blog/minha-pergunta.md`. O nome do arquivo vira o endereço.

```markdown
---
titulo: A pergunta que o artigo responde?
descricao: Resumo de até 160 caracteres.
data: 2027-01-10
atualizado: 2027-02-01   # opcional
categoria: trafego-pago  # clinicas-e-consultorios, publicidade-na-saude, trafego-pago ou gestores-de-trafego
rascunho: true           # opcional; tire para publicar
faq:
  - p: Pergunta?
    r: Resposta.
---

Resposta direta no primeiro parágrafo. Depois o detalhe, com subtítulos ##.
```

O bloco de perguntas, os dados estruturados, o sitemap, o `llms.txt` e a página da categoria se atualizam sozinhos.

## Regras de conteúdo

- Nenhum número sem confirmação de Gustavo Scaciotti.
- Cliente só com autorização e ativo. Clientes dos EUA sempre anônimos: sem nome, dono, site ou cidade.
- Sem CRO e sem faturamento de cliente. Sem garantia de resultado.
- A Evoluze é "assessoria de marketing estratégico".

## Publicação

No Netlify, o `netlify.toml` bloqueia a produção enquanto houver [PREENCHER]. As prévias sobem normalmente.
