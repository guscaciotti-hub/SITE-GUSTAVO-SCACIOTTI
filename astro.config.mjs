import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Único lugar onde o domínio é definido. Canonical, sitemap, robots.txt, llms.txt e JSON-LD saem daqui.
  site: 'https://gustavoscaciotti.com.br',
  trailingSlash: 'always',
  integrations: [mdx(), sitemap()],
  build: { inlineStylesheets: 'always' },
});
