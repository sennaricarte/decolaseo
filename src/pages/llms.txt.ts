import type { APIRoute } from 'astro';
import { services } from '../data/services';
import { segments } from '../data/segments';
import { posts } from '../lib/hubs';
import { SITE } from '../config';

export const GET: APIRoute = async () => {
  const blog = await posts();
  const body = `# ${SITE.name}

> ${SITE.description}

## Serviços
${services.map((s) => `- [${s.name}](${SITE.url}/servicos/${s.slug}/): ${s.description}`).join('\n')}

## Segmentos
${segments.map((s) => `- [${s.name}](${SITE.url}/segmentos/${s.slug}/): ${s.description}`).join('\n')}

## Páginas
- [Planos](${SITE.url}/planos/)
- [Cases](${SITE.url}/cases/)
- [Sobre](${SITE.url}/sobre/)
- [Contato](${SITE.url}/contato/)

## Blog
${blog.map((p) => `- [${p.data.title}](${SITE.url}/blog/${p.id}/): ${p.data.description}`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
