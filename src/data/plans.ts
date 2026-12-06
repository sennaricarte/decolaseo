// Preços não definidos: nunca publicar valores sem confirmação. price: null => "Sob orçamento".
export const plans = [
  { slug: 'site', name: 'Site profissional', tag: 'Para quem precisa de presença online', price: null as string | null,
    items: ['Site estático em Astro', 'SEO técnico de base', 'Páginas de serviço', 'Botão de WhatsApp e formulário', 'Search Console e GA4 configurados'], cta: 'Pedir orçamento do site' },
  { slug: 'seo', name: 'SEO mensal', tag: 'Para quem já tem site e quer crescer', price: null as string | null, featured: true,
    items: ['Auditoria técnica inicial', 'SEO local e Perfil da Empresa no Google', 'Conteúdo e clusters', 'Plano por impacto e esforço', 'Relatório mensal'], cta: 'Pedir diagnóstico' },
  { slug: 'completo', name: 'Site + SEO completo', tag: 'Para começar já com estratégia', price: null as string | null,
    items: ['Tudo do plano Site profissional', 'Tudo do plano SEO mensal', 'GEO e AEO', 'Backlinks conforme escopo', 'Acompanhamento próximo'], cta: 'Falar sobre o plano completo' },
];
