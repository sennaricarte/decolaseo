import { getCollection } from 'astro:content';
import { CASES_PUBLIC } from './noindex.mjs';

export const MIN_SPOKES = 3;

export async function posts() {
  const all = await getCollection('blog', (p) => !p.data.draft);
  return all.sort((a, b) => +b.data.pubDate - +a.data.pubDate);
}

export async function pillarIsIndexable() {
  const all = await posts();
  return all.filter((p) => p.data.role === 'spoke').length >= MIN_SPOKES;
}

export { CASES_PUBLIC };
