export const SITE = {
  name: 'Decola SEO',
  url: 'https://decolaseo.com.br',
  tagline: 'Sites profissionais e consultoria completa de SEO',
  description:
    'A Decola SEO cria sites profissionais e faz consultoria de SEO para negócios locais aparecerem no Google e nas respostas de IA.',
  author: 'Senna Ricarte',
  // WhatsApp padrão: (11) 96148-5763. Pode ser sobrescrito por PUBLIC_WHATSAPP.
  whatsapp: (import.meta.env.PUBLIC_WHATSAPP || '5511961485763').replace(/\D/g, ''),
  // E-mail oficial padrão; pode ser sobrescrito por PUBLIC_EMAIL.
  email: import.meta.env.PUBLIC_EMAIL || 'senna.decolaseo@gmail.com',
  legalName: 'CLEUDIVAN RICARTE LIMA - ME',
  taxId: '38.218.984/0001-54',
  city: 'São Paulo/SP',
  googleProfile: 'https://share.google/cseBZJLxxZgaJGh9K',
  // Perfis oficiais confirmados pelo Senna.
  socials: {
    instagramAgency: 'https://www.instagram.com/decolaseo/',
    instagramFounder: 'https://www.instagram.com/sennaricarte/',
    instagramBacklinkPro: 'https://www.instagram.com/backlinkpro.shop/',
    facebook: 'https://www.facebook.com/SennaRicarte/',
    linkedin: 'https://www.linkedin.com/in/senna-ricarte-5235161a7/',
  },
  gtmId: import.meta.env.PUBLIC_GTM_ID ?? '',
  // Mantenha false até cada cliente autorizar a exibição pública do case.
  casesPublic: false,
};

// Telefone formatado para exibição: 5511961485763 -> (11) 96148-5763.
const formatPhone = (digits: string) => {
  const local = digits.startsWith('55') ? digits.slice(2) : digits;
  if (local.length === 11) return `(${local.slice(0, 2)}) ${local.slice(2, 7)}-${local.slice(7)}`;
  if (local.length === 10) return `(${local.slice(0, 2)}) ${local.slice(2, 6)}-${local.slice(6)}`;
  return digits;
};
export const WHATSAPP_DISPLAY = SITE.whatsapp ? formatPhone(SITE.whatsapp) : '';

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
