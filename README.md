# Decola SEO (decolaseo.com.br)

Site estático em Astro 5. Sem backend. Deploy na Vercel.

## Rodar local (Windows cmd)
    npm install
    copy .env.example .env
    npm run dev

## Antes de publicar (obrigatório)
0. Foto: já está em `public/senna.jpg`. Para trocar, substitua o arquivo (proporção 4:5).
1. WhatsApp: padrão (11) 96148-5763 em `src/config.ts`. Para trocar, defina `PUBLIC_WHATSAPP` (só dígitos, com DDI). `PUBLIC_EMAIL` é opcional.
2. `PUBLIC_GTM_ID`: ativa a medição. Vazio = nenhum script de medição e nenhum banner de cookies. Preenchido com o ID do container (ex.: `GTM-XXXXXXX`), o site exibe o banner LGPD e só carrega o GTM após o aceite (Consent Mode v2, defaults negados). Eventos enviados ao `dataLayer` com consentimento: `whatsapp_click`, `generate_lead` (formulário), `email_click`, `phone_click` — crie os acionadores correspondentes no container e publique-o com a tag do GA4.
3. Planos (`src/data/plans.ts`): preços estão como "Sob orçamento". Confirme o escopo de cada plano.
4. Cases: página pública com 9 sites de clientes (`src/data/cases.ts`). Para esconder, troque `CASES_PUBLIC` para `false` em `src/lib/noindex.mjs`.
5. Textos de serviços e FAQ: revise prazos e condições. Nada foi inventado, mas confirme o que a Decola realmente oferece.
6. "Diagnóstico": o texto não diz "gratuito". Ajuste se for gratuito.

## Cloudflare Pages
- Dashboard: Workers & Pages > Create > Pages > Connect to Git > repo `sennaricarte/decolaseo`, branch `main`.
- Framework preset: Astro. Build command: `npm run build`. Output directory: `dist`.
- Variables (Settings > Variables, Production): `PUBLIC_WHATSAPP`, `PUBLIC_EMAIL`, opcional `PUBLIC_GTM_ID` (medição; ver item 2 acima). Elas entram no build, então faça um novo deploy após alterar.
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
