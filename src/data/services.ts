export type Service = {
  slug: string; name: string; short: string; h1: string; description: string;
  intro: string; forWho: string[]; deliverables: { t: string; d: string }[];
  process: { t: string; d: string }[]; faq: { q: string; a: string }[];
  icon: string;
  featured?: boolean;
  seoTitle?: string;
  formats?: { t: string; d: string; items: string[] }[];
  related?: string[];
  split?: { title: string; left: { h: string; items: string[] }; right: { h: string; items: string[] } };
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
      { q: 'Vocês fazem a estratégia antes de publicar?', a: 'Sim, na curadoria de backlinks: pesquisa de links, concorrência e posição no Google, mais o contato com os publishers.' },
    ],
  },
  {
    slug: 'curadoria-de-backlinks',
    name: 'Curadoria de backlinks',
    short: 'Estratégia de links baseada em pesquisa e contato direto com sites relevantes.',
    h1: 'Curadoria de backlinks: estratégia e aquisição de links relevantes para o seu site',
    description: 'Analisamos seus links, a concorrência e sua posição no Google, definimos quantos backlinks você precisa e falamos com os sites que podem linkar para você.',
    icon: 'link',
    featured: true,
    intro: 'Backlink sem critério não ajuda. A curadoria começa pela pesquisa: o perfil de links do seu site, a concorrência e a sua posição no Google. Depois, definimos a estratégia e falamos com os sites que podem linkar para você.',
    forWho: [
      'Sites com bom conteúdo que travaram na busca e enfrentam concorrentes com mais links',
      'Negócios que já compraram links sem estratégia e não sabem se ajudou',
      'Quem não sabe quantos backlinks precisa nem quais são os mais importantes',
      'Quem não tem tempo nem contatos para falar com os responsáveis pelos sites',
    ],
    split: {
      title: 'Da pesquisa ao link publicado',
      left: {
        h: 'Primeiro, a pesquisa',
        items: [
          'Perfil de backlinks que o seu site tem hoje',
          'Estudo dos concorrentes que aparecem no Google',
          'Posição atual do seu site nas buscas que importam',
          'Quantos backlinks você precisa, com base nessa análise',
          'Quais links são os mais estratégicos para o seu caso',
        ],
      },
      right: {
        h: 'Depois, o contato',
        items: [
          'Seleção dos sites e portais mais relevantes para o seu segmento',
          'Contato direto com os publishers desses sites',
          'Proposta de matéria, texto ou conteúdo com o seu link',
          'Intermediação da negociação até a publicação',
          'Relatório com a URL, a âncora e o destino de cada link',
        ],
      },
    },
    deliverables: [
      { t: 'Auditoria do perfil de links', d: 'Mapeamos quem já aponta para o seu site, quais páginas recebem links, quais âncoras são usadas e quais links merecem atenção.' },
      { t: 'Estudo da concorrência', d: 'Analisamos os links de quem aparece no Google para os seus termos e onde eles conseguem links que você ainda não tem.' },
      { t: 'Diagnóstico de posicionamento', d: 'Verificamos páginas, termos e posições atuais, com dados do Search Console e de ferramentas de SEO, para saber onde um link tem mais efeito.' },
      { t: 'Meta de links', d: 'Estimamos quantos links o seu site precisa e em que ritmo adquiri-los. É uma estimativa baseada na análise, não uma garantia.' },
      { t: 'Lista de alvos estratégicos', d: 'Priorizamos sites e páginas por relevância, qualidade e potencial. Você aprova a lista antes de qualquer contato.' },
      { t: 'Contato com publishers', d: 'Falamos com os responsáveis pelos sites e propomos matérias, textos e conteúdos que comportem o seu link, com contexto.' },
    ],
    process: [
      { t: 'Diagnóstico', d: 'Analisamos o perfil de links atual e a posição do seu site no Google.' },
      { t: 'Concorrência', d: 'Comparamos o seu site com os concorrentes que aparecem nas buscas importantes.' },
      { t: 'Estratégia', d: 'Definimos quantos links, para quais páginas, com quais âncoras e em que ritmo.' },
      { t: 'Prospecção', d: 'Montamos a lista de sites relevantes e você aprova os alvos.' },
      { t: 'Contato e negociação', d: 'Falamos com os publishers e propomos a matéria, o texto ou o conteúdo.' },
      { t: 'Publicação e relatório', d: 'Acompanhamos até o link entrar no ar e entregamos o relatório dos links publicados.' },
    ],
    faq: [
      { q: 'Qual a diferença entre a curadoria e o serviço de backlinks e link building?', a: 'A curadoria começa pela pesquisa e pela estratégia e inclui o contato com os publishers. O serviço de link building foca em produzir e publicar artigos quando a estratégia já está definida.' },
      { q: 'Vocês garantem que o site vai subir no Google?', a: 'Não. Ninguém controla o Google. Entregamos análise, estratégia e execução, e acompanhamos o efeito junto com as outras melhorias do site.' },
      { q: 'Como vocês definem quantos backlinks eu preciso?', a: 'Comparamos o seu perfil de links com o dos concorrentes que aparecem no Google para os seus termos. O número é uma estimativa, revisada conforme os resultados.' },
      { q: 'Os links são pagos?', a: 'Cada site tem a sua política. Alguns publicam parcerias de conteúdo e outros cobram pela publicação. Informamos as condições antes de publicar e seguimos as diretrizes do Google, incluindo a marcação de links patrocinados quando for o caso.' },
      { q: 'Posso escolher os sites e as âncoras?', a: 'Sim. Você aprova a lista de sites antes do contato e orientamos a escolha das âncoras para manter o perfil de links natural.' },
      { q: 'E se um site recusar a proposta?', a: 'Isso pode acontecer, porque a decisão é do publisher. Nesse caso, seguimos para o próximo alvo da lista aprovada.' },
      { q: 'Preciso dar acesso ao Search Console?', a: 'É recomendável, porque os dados são mais precisos. Sem o acesso, trabalhamos com ferramentas de SEO, que usam estimativas.' },
    ],
  },
  {
    slug: 'geo-aeo',
    name: 'GEO e AEO: aparecer na IA',
    seoTitle: 'GEO: como aparecer no ChatGPT e nas buscas com IA',
    short: 'Diagnóstico, implantação e monitoramento para sua empresa ser citada nas respostas de IA.',
    h1: 'GEO: aumente as chances de sua empresa ser indicada nas buscas com IA',
    description: 'Serviço de GEO e AEO para aparecer no ChatGPT, no Gemini, no Perplexity e nas respostas de IA do Google: diagnóstico, entidade clara, conteúdo citável, menções e monitoramento mensal.',
    icon: 'bot',
    intro: 'GEO é a otimização para sua empresa ser citada e recomendada nas respostas de IA, como ChatGPT, Gemini, Perplexity e os resumos de IA do Google. Ninguém controla o que a IA responde, e nós não prometemos indicação garantida. O trabalho aumenta as chances de a sua empresa ser a resposta quando um cliente pergunta à IA quem contratar.',
    forWho: [
      'Empresas que querem ser lembradas quando a IA responde quem contratar no seu segmento e na sua cidade',
      'Negócios locais que já aparecem no Google, mas não aparecem nas respostas de IA',
      'Sites com bom conteúdo, mas com informações espalhadas e pouco claras para as máquinas',
      'Quem já faz SEO e quer cobrir também a busca com IA, sem trocar a base que já funciona',
    ],
    deliverables: [
      { t: 'Entidade clara', d: 'Quem é a empresa, o que faz, onde atende, CNPJ e canais oficiais consistentes no site, no Perfil da Empresa no Google e nos perfis sociais, com dados estruturados em JSON-LD.' },
      { t: 'Conteúdo citável', d: 'Páginas que respondem direto, com área atendida, prazos, prova e preço quando você autoriza publicar. Perguntas frequentes reais, tabelas e dados com data, em formato que a IA consegue extrair e citar.' },
      { t: 'Prova social legível por máquina', d: 'Avaliações no Google, depoimentos e cases organizados para a IA entender quem já contratou e o que foi entregue.' },
      { t: 'Menções de terceiros e backlinks', d: 'Citações e links em sites e portais que as IAs já leem, com contexto e âncoras naturais. É a parte que quem só monitora não entrega.' },
      { t: 'Presença nos índices que alimentam a IA', d: 'Site indexado e saudável no Google e no Bing, que alimenta respostas de assistentes de IA. Inclui sitemap, robots e o arquivo llms.txt com o resumo do site.' },
      { t: 'Monitoramento nas IAs', d: 'Teste mensal com perguntas reais dos seus clientes no ChatGPT, no Gemini, no Perplexity e nas respostas de IA do Google, medindo a sua presença contra a dos concorrentes.' },
    ],
    formats: [
      {
        t: 'Diagnóstico GEO',
        d: 'O ponto de partida, com escopo fechado.',
        items: [
          'Teste de 20 a 30 perguntas reais do seu cliente nas principais IAs',
          'Relatório de onde a sua empresa aparece e onde o concorrente aparece',
          'Lista do que falta para aumentar as chances de citação, por prioridade',
        ],
      },
      {
        t: 'Implantação GEO',
        d: 'Projeto para construir a base que faz a IA citar.',
        items: [
          'Entidade, dados estruturados e Perfil da Empresa no Google alinhados',
          'Páginas citáveis, perguntas frequentes e arquivo llms.txt',
          'Menções e backlinks em sites relevantes do seu universo',
        ],
      },
      {
        t: 'Monitoramento mensal',
        d: 'Acompanhamento contínuo, junto ou separado do SEO mensal.',
        items: [
          'Medição mensal da presença nas IAs contra os concorrentes',
          'Ajustes de conteúdo a partir do que as respostas mostram',
          'Novas menções para reforçar a autoridade da marca',
        ],
      },
    ],
    process: [
      { t: 'Mapa de perguntas', d: 'Listamos o que o seu cliente pergunta à IA antes de contratar, por serviço e por cidade.' },
      { t: 'Teste nas IAs', d: 'Rodamos as perguntas e registramos quem é citado, com que fonte e em que posição da resposta.' },
      { t: 'Implantação da base', d: 'Corrigimos entidade, conteúdo, prova social e menções na ordem de maior impacto.' },
      { t: 'Monitoramento e ajuste', d: 'Repetimos o teste todo mês e ajustamos o que as respostas mostrarem.' },
    ],
    faq: [
      { q: 'Vocês garantem que minha empresa vai aparecer no ChatGPT?', a: 'Não. Ninguém controla as respostas de uma IA, e quem promete indicação garantida está vendendo o que não pode entregar. O que fazemos é aumentar as chances: entidade clara, conteúdo citável, prova social, menções de terceiros e presença nos índices que alimentam as respostas.' },
      { q: 'Em quanto tempo aparecem os primeiros sinais?', a: 'Depende do ponto de partida. Correções de entidade e de conteúdo costumam ser percebidas primeiro nas respostas que buscam na web na hora da pergunta. Autoridade e menções levam mais tempo. O monitoramento mensal mostra a evolução pergunta a pergunta, sem promessa de prazo.' },
      { q: 'GEO serve para empresa local?', a: 'Serve, e é onde a disputa está mais aberta. Perguntas como quem contratar na cidade dependem de sinais locais claros: Perfil da Empresa no Google completo, avaliações, área atendida declarada e páginas de serviço por região.' },
      { q: 'Preciso trocar o site para fazer GEO?', a: 'Nem sempre. Na maioria dos casos, a base é ajustada no site atual: textos, dados estruturados, perguntas frequentes e prova social. O diagnóstico mostra se vale otimizar ou reconstruir.' },
      { q: 'Como vocês medem se está funcionando?', a: 'Com um conjunto fixo de perguntas reais dos seus clientes, testadas todo mês nas principais IAs. O relatório mostra em quantas respostas a sua empresa aparece, quem mais aparece e quais fontes a IA citou. É medição de presença, não promessa de posição.' },
      { q: 'GEO substitui o SEO?', a: 'Não. A base é a mesma: site técnico correto, conteúdo útil e autoridade. O SEO cuida da busca tradicional e o GEO amplia essa base para as respostas de IA. Um fortalece o outro.' },
      { q: 'Quanto custa o serviço de GEO?', a: 'O diagnóstico tem escopo fechado e o valor é informado na proposta, depois de entendermos o segmento e a cidade. Implantação e monitoramento são sob orçamento, como os demais serviços da Decola SEO.' },
    ],
    related: ['consultoria-seo', 'curadoria-de-backlinks', 'criacao-de-sites'],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug)!;
