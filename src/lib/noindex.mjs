// Fonte única das páginas fora do índice e do sitemap.
// Cases ficam em noindex até a autorização dos clientes (regra de zero fabricação).
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export const CASES_PUBLIC = false;

export function noindexPaths() {
  const list = [];
  if (!CASES_PUBLIC) list.push('/cases/');
  // Gate do pilar: só indexa com 3+ spokes publicados.
  const dir = join(process.cwd(), 'src/content/blog');
  try {
    const files = readdirSync(dir).filter((f) => f.endsWith('.md'));
    const meta = files.map((f) => {
      const t = readFileSync(join(dir, f), 'utf8');
      return {
        slug: f.replace(/\.md$/, ''),
        role: /^role:\s*(\w+)/m.exec(t)?.[1],
        draft: /^draft:\s*true/m.test(t),
      };
    });
    const spokes = meta.filter((m) => m.role === 'spoke' && !m.draft).length;
    if (spokes < 3) meta.filter((m) => m.role === 'pilar').forEach((m) => list.push(`/blog/${m.slug}/`));
  } catch {}
  return list;
}
