export const SITE = {
  name: 'Decola SEO',
  url: 'https://decolaseo.com.br',
  tagline: 'Sites profissionais e consultoria completa de SEO',
  description:
    'A Decola SEO cria sites profissionais e faz consultoria de SEO para negócios locais aparecerem no Google e nas respostas de IA.',
  author: 'Senna Ricarte',
  // WhatsApp padrão: (11) 96148-5763. Pode ser sobrescrito por PUBLIC_WHATSAPP.
  whatsapp: (import.meta.env.PUBLIC_WHATSAPP || '5511961485763').replace(/\D/g, ''),
  email: import.meta.env.PUBLIC_EMAIL ?? '',
  instagram: 'https://www.instagram.com/decolaseo/',
  facebook: 'https://www.facebook.com/SennaRicarte/',
  gtmId: import.meta.env.PUBLIC_GTM_ID ?? '',
  // Mantenha false até cada cliente autorizar a exibição pública do case.
  casesPublic: false,
};

export const waLink = (msg = 'Olá! Quero um diagnóstico de SEO para o meu negócio.') =>
  SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}` : '/contato/';

export const NAV = [
  { href: '/servicos/', label: 'Serviços' },
  { href: '/segmentos/', label: 'Segmentos' },
  { href: '/planos/', label: 'Planos' },
  { href: '/cases/', label: 'Cases' },
  { href: '/blog/', label: 'Blog' },
  { href: '/sobre/', label: 'Sobre' },
];

export const FOUNDER = {
  name: 'Senna Ricarte',
  role: 'Consultor de SEO e fundador da Decola SEO',
  // Fatos informados pelo próprio Senna.
  since: '2010',
  bio: 'Trabalho com SEO desde 2010 e já criei centenas de sites. Também presto consultoria para diversas empresas.',
};
