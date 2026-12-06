# Decola SEO (decolaseo.com.br)

Site estático em Astro 5. Sem backend. Deploy na Vercel.

## Rodar local (Windows cmd)
    npm install
    copy .env.example .env
    npm run dev

## Antes de publicar (obrigatório)
1. `.env`: preencha `PUBLIC_WHATSAPP` (só dígitos, com DDI e DDD) e `PUBLIC_EMAIL`. Sem isso, o formulário não aparece.
2. `PUBLIC_GTM_ID`: opcional.
3. Planos (`src/data/plans.ts`): preços estão como "Sob orçamento". Confirme o escopo de cada plano.
4. Cases (`src/data/cases.ts`): a página fica em noindex e fora do sitemap. Para liberar, confirme a autorização de cada cliente e troque `CASES_PUBLIC` para `true` em `src/lib/noindex.mjs`.
5. Textos de serviços e FAQ: revise prazos e condições. Nada foi inventado, mas confirme o que a Decola realmente oferece.
6. "Diagnóstico": o texto não diz "gratuito". Ajuste se for gratuito.

## Vercel
- Framework: Astro. Build: `npm run build`. Saída: `dist`.
- `vercel.json` já define `trailingSlash: true` (emite 308). Se quiser 301 explícito em redirects, use `statusCode: 301`.
- Domínio: adicione decolaseo.com.br e configure www → apex no painel Domains.
- Depois: Search Console, enviar `https://decolaseo.com.br/sitemap-index.xml`.

## Gates
- Pilar do blog fica em noindex e fora do sitemap enquanto houver menos de 3 spokes publicados (hoje há 4, então está indexável).
- Para esconder um artigo, use `draft: true` no frontmatter.

## Estrutura
- `src/data/`: serviços, planos e cases
- `src/content/blog/`: artigos em Markdown
- `src/layouts/Base.astro`: head, SEO, JSON-LD (@graph)
- `public/`: favicon. Falta adicionar imagem OG (opcional).
