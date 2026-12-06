export type Service = {
  slug: string; name: string; short: string; h1: string; description: string;
  intro: string; forWho: string[]; deliverables: { t: string; d: string }[];
  process: { t: string; d: string }[]; faq: { q: string; a: string }[];
  icon: string;
};

export const services: Service[] = [
  {
    slug: 'criacao-de-sites',
    name: 'Criação de sites profissionais',
    short: 'Site rápido, bonito e pronto para ser encontrado no Google.',
    h1: 'Criação de sites profissionais para negócios locais',
    description: 'Criamos sites profissionais rápidos, com SEO técnico desde o primeiro dia e foco em gerar contatos pelo WhatsApp e formulário.',
    icon: 'site',
    intro: 'Um site profissional precisa fazer duas coisas: passar confiança e gerar contato. Construímos com SEO técnico embutido, não como um extra no fim.',
    forWho: ['Negócios locais que ainda não têm site', 'Empresas com site lento, desatualizado ou que não aparece no Google', 'Quem precisa de um site que receba pedidos de orçamento'],
    deliverables: [
      { t: 'Site estático e rápido', d: 'Construído em Astro. Páginas leves, sem plugins pesados e com ótimo ponto de partida para Core Web Vitals.' },
      { t: 'SEO técnico de base', d: 'Títulos, descrições, canonical, sitemap, robots, URLs limpas e hierarquia de títulos.' },
      { t: 'Dados estruturados', d: 'Schema em JSON-LD adequado ao negócio, como LocalBusiness, Organization, FAQPage e BreadcrumbList.' },
      { t: 'Páginas de serviço com intenção de busca', d: 'Uma página por serviço, escrita para quem está pronto para contratar.' },
      { t: 'Conversão', d: 'Botão de WhatsApp, formulário e chamadas claras em cada página.' },
      { t: 'Medição', d: 'Google Search Console e GA4 configurados para você enxergar o que traz resultado.' },
    ],
    process: [
      { t: 'Diagnóstico', d: 'Entendemos o negócio, o público e a concorrência local.' },
      { t: 'Estrutura', d: 'Definimos mapa do site e páginas por intenção de busca.' },
      { t: 'Construção', d: 'Design, textos e código com SEO desde o início.' },
      { t: 'Publicação', d: 'Publicamos, enviamos o sitemap ao Google e validamos a indexação.' },
    ],
    faq: [
      { q: 'Quanto tempo leva para o site ficar pronto?', a: 'O prazo depende do número de páginas e da rapidez com que você envia textos, fotos e informações. Informamos o prazo na proposta.' },
      { q: 'O site já nasce otimizado para o Google?', a: 'Sim. A base técnica de SEO entra na construção. O posicionamento depende também de conteúdo, concorrência e tempo.' },
      { q: 'Preciso ter o conteúdo pronto?', a: 'Não. Ajudamos a organizar e a escrever. Dados como serviços, regiões atendidas e diferenciais precisam ser confirmados por você.' },
      { q: 'Posso editar o site depois?', a: 'Sim. Combinamos na proposta como você vai atualizar textos e imagens e quem cuida das alterações.' },
    ],
  },
  {
    slug: 'consultoria-seo',
    name: 'Consultoria de SEO',
    short: 'Diagnóstico, plano de ação e execução para crescer no Google.',
    h1: 'Consultoria de SEO completa para o seu negócio crescer no Google',
    description: 'Consultoria de SEO com diagnóstico técnico, SEO local, estratégia de conteúdo e plano priorizado por impacto e esforço.',
    icon: 'search',
    intro: 'SEO sem prioridade vira lista infinita de tarefas. Trabalhamos com diagnóstico, plano por impacto e esforço, execução e medição mensal.',
    forWho: ['Sites que existem, mas não recebem contatos do Google', 'Negócios que querem aparecer nas buscas da sua cidade e região', 'Empresas que caíram de posição e não sabem o motivo'],
    deliverables: [
      { t: 'Auditoria técnica', d: 'Rastreamento, indexação, velocidade, arquitetura, canonical, redirecionamentos e schema.' },
      { t: 'Pesquisa de palavras-chave', d: 'Termos com intenção de compra, agrupados por página e por etapa da jornada.' },
      { t: 'SEO local', d: 'Perfil da Empresa no Google, páginas de serviço e sinais locais consistentes.' },
      { t: 'Estratégia de conteúdo', d: 'Clusters de conteúdo e calendário editorial ligados ao que gera contato.' },
      { t: 'Plano por impacto e esforço', d: 'Cada ação vem com prioridade, complexidade e resultado esperado.' },
      { t: 'Relatório mensal', d: 'Dados do Search Console e GA4 em linguagem simples, com próximos passos.' },
    ],
    process: [
      { t: 'Diagnóstico', d: 'Mapeamos o cenário atual, os problemas e as oportunidades.' },
      { t: 'Execução técnica e de conteúdo', d: 'Aplicamos o plano na ordem de maior retorno.' },
      { t: 'Impacto estimado', d: 'Definimos o que esperar em tráfego, autoridade e conversão.' },
      { t: 'Esforço', d: 'Deixamos claro o que é rápido e o que exige mais tempo.' },
    ],
    faq: [
      { q: 'Vocês garantem a primeira posição?', a: 'Não. Nenhum profissional sério garante posição. Garantimos método, transparência e relatórios claros.' },
      { q: 'Em quanto tempo vejo resultado?', a: 'Depende do ponto de partida, da concorrência e do que será corrigido. Ajustes técnicos costumam ser percebidos antes do crescimento por conteúdo.' },
      { q: 'Preciso ter um site novo para fazer SEO?', a: 'Nem sempre. Avaliamos no diagnóstico se vale otimizar o site atual ou reconstruir.' },
      { q: 'Vocês trabalham com qualquer segmento?', a: 'Atendemos principalmente negócios locais. Em temas sensíveis, como saúde e finanças, seguimos regras editoriais mais rígidas.' },
    ],
  },
  {
    slug: 'backlinks',
    name: 'Backlinks e link building',
    short: 'Links relevantes que aumentam a autoridade do seu site.',
    h1: 'Backlinks e link building para aumentar a autoridade do seu site',
    description: 'Link building com foco em relevância: artigos em portais e sites do mesmo universo do seu negócio, com âncoras naturais.',
    icon: 'link',
    intro: 'Backlink bom é link relevante, em página real, com contexto. Quantidade sem critério não ajuda e pode causar risco.',
    forWho: ['Sites com bom conteúdo que ainda têm pouca autoridade', 'Negócios locais que disputam a mesma busca na cidade', 'Quem já tem a base técnica pronta e quer acelerar'],
    deliverables: [
      { t: 'Análise do perfil de links', d: 'Verificamos o que o site já tem e o que a concorrência tem.' },
      { t: 'Artigos com contexto', d: 'Textos originais em sites e portais, com link para a página certa.' },
      { t: 'Âncoras naturais', d: 'Mistura de marca, termo e URL, sem exagero de âncora exata.' },
      { t: 'Foco em páginas que convertem', d: 'Os links apontam para as páginas que geram contato.' },
      { t: 'Relatório dos links publicados', d: 'Lista com URL do artigo, âncora e destino.' },
    ],
    process: [
      { t: 'Análise', d: 'Avaliamos o perfil de links e a concorrência.' },
      { t: 'Seleção', d: 'Escolhemos os sites e os temas mais adequados.' },
      { t: 'Publicação', d: 'Escrevemos e publicamos os artigos.' },
      { t: 'Relatório', d: 'Entregamos a lista dos links no ar.' },
    ],
    faq: [
      { q: 'Backlink resolve sozinho?', a: 'Não. Ele funciona melhor com site tecnicamente correto e páginas bem escritas.' },
      { q: 'Vocês usam redes de links automáticas?', a: 'Não. Trabalhamos com artigos reais, em contexto e com revisão.' },
      { q: 'Posso escolher a âncora?', a: 'Sim. Orientamos a escolha para manter o perfil de links natural.' },
    ],
  },
  {
    slug: 'geo-aeo',
    name: 'GEO e AEO: aparecer na IA',
    short: 'Estrutura e conteúdo para ser citado no ChatGPT e na IA do Google.',
    h1: 'GEO e AEO: faça sua empresa aparecer nas respostas de IA',
    description: 'Otimização para mecanismos generativos: conteúdo claro, dados estruturados e autoridade para ser citado no ChatGPT e nas respostas de IA do Google.',
    icon: 'bot',
    intro: 'Cada vez mais gente pergunta a uma IA antes de ligar para uma empresa. GEO e AEO organizam seu site para ser entendido e citado nessas respostas.',
    forWho: ['Negócios que querem ser lembrados quando a IA responde "quem contratar"', 'Sites com bom conteúdo, mas pouco claro para máquinas', 'Quem já faz SEO e quer cobrir também a busca por IA'],
    deliverables: [
      { t: 'Conteúdo em formato de resposta', d: 'Perguntas reais com respostas diretas, no início da seção.' },
      { t: 'Dados estruturados', d: 'FAQPage, Organization, LocalBusiness e Article em JSON-LD.' },
      { t: 'Clareza de entidade', d: 'Nome, serviços, região e contato consistentes em todo o site.' },
      { t: 'Sinais de confiança', d: 'Autoria, datas de atualização e fontes quando o tema pede.' },
      { t: 'Arquivo llms.txt', d: 'Resumo do site em formato simples para ferramentas de IA.' },
      { t: 'Monitoramento', d: 'Teste periódico de perguntas-chave em buscadores e assistentes de IA.' },
    ],
    process: [
      { t: 'Mapa de perguntas', d: 'Listamos o que seu cliente pergunta antes de comprar.' },
      { t: 'Estrutura', d: 'Reorganizamos as páginas para respostas diretas.' },
      { t: 'Dados estruturados', d: 'Implementamos o schema adequado.' },
      { t: 'Teste', d: 'Verificamos como as IAs respondem e ajustamos.' },
    ],
    faq: [
      { q: 'GEO substitui o SEO?', a: 'Não. A base é a mesma: conteúdo útil, site técnico correto e autoridade. GEO e AEO ampliam essa base.' },
      { q: 'Dá para garantir citação em IA?', a: 'Não. Os modelos mudam e as respostas variam. Aumentamos as chances com clareza, estrutura e autoridade.' },
      { q: 'Preciso de site novo?', a: 'Nem sempre. Muitas melhorias podem ser feitas no site atual.' },
    ],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug)!;
