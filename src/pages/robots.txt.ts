import { abs } from '../data/schema';
const robos = ['Googlebot', 'Google-Extended', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', '*'];
export const GET = () =>
  new Response(robos.map((r) => `User-agent: ${r}\nAllow: /\n`).join('\n') + `\nSitemap: ${abs('/sitemap-index.xml')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
