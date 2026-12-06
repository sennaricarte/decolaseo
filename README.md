# Decola SEO (decolaseo.com.br)

Site estático em Astro 5. Sem backend. Deploy na Vercel.

## Rodar local (Windows cmd)
    npm install
    copy .env.example .env
    npm run dev

## Antes de publicar (obrigatório)
0. Foto: coloque sua foto em `public/senna.jpg` (ou .webp/.png), proporção 4:5, ideal 800x1000. Sem ela, a seção Sobre mostra o monograma "SR".
1. `.env`: preencha `PUBLIC_WHATSAPP` (só dígitos, com DDI e DDD) e `PUBLIC_EMAIL`. Sem isso, o formulário não aparece.
2. `PUBLIC_GTM_ID`: opcional.
3. Planos (`src/data/plans.ts`): preços estão como "Sob orçamento". Confirme o escopo de cada plano.
4. Cases (`src/data/cases.ts`): a página fica em noindex e fora do sitemap. Para liberar, confirme a autorização de cada cliente e troque `CASES_PUBLIC` para `true` em `src/lib/noindex.mjs`.
5. Textos de serviços e FAQ: revise prazos e condições. Nada foi inventado, mas confirme o que a Decola realmente oferece.
6. "Diagnóstico": o texto não diz "gratuito". Ajuste se for gratuito.

## Cloudflare Pages
- Dashboard: Workers & Pages > Create > Pages > Connect to Git > repo `sennaricarte/decolaseo`, branch `main`.
- Framework preset: Astro. Build command: `npm run build`. Output directory: `dist`.
- Variables (Settings > Variables, Production): `PUBLIC_WHATSAPP`, `PUBLIC_EMAIL`, opcional `PUBLIC_GTM_ID`. Elas entram no build, então faça um novo deploy após alterar.
- `.node-version` já fixa o Node 22. Headers de segurança e cache estão em `public/_headers`.
- Domínio: Custom domains > `decolaseo.com.br` (e `www`). Se o DNS já está na Cloudflare, o registro é criado sozinho. Configure www -> apex em Rules > Redirect Rules (301).
- URLs com barra final: o Pages já redireciona `/sobre` para `/sobre/`.
- Depois: envie `https://decolaseo.com.br/sitemap-index.xml` no Search Console.

## Gates
- Pilar do blog fica em noindex e fora do sitemap enquanto houver menos de 3 spokes publicados (hoje há 4, então está indexável).
- Para esconder um artigo, use `draft: true` no frontmatter.

## Estrutura
- `src/data/`: serviços, planos e cases
- `src/content/blog/`: artigos em Markdown
- `src/layouts/Base.astro`: head, SEO, JSON-LD (@graph)
- `public/`: favicon. Falta adicionar imagem OG (opcional).
