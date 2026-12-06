// Páginas por segmento. Só afirmar o que é verificável: sem números de resultado,
// sem promessa clínica e sem inventar o que foi feito em cada site.
export type Segment = {
  slug: string; name: string; short: string; title: string; h1: string; description: string;
  intro: string; challenges: string[]; solutions: { t: string; d: string }[];
  structure: { t: string; d: string }[]; caseSlugs: string[];
  note?: string; faq: { q: string; a: string }[];
};

export const segments: Segment[] = [
  {
    slug: 'clinicas-e-saude',
    name: 'Clínicas e profissionais de saúde',
    short: 'Sites e SEO para clínicas, consultórios e profissionais de saúde que querem ser encontrados na região.',
    title: 'Criação de sites e SEO para clínicas e profissionais de saúde',
    h1: 'Sites e SEO para clínicas e profissionais de saúde',
    description: 'Criação de sites e SEO local para clínicas, consultórios e profissionais de saúde. Veja sites que já criamos e como ser encontrado por pacientes da sua região.',
    intro: 'Quem procura um profissional de saúde pesquisa, compara e confere a reputação antes de agendar. Seu site e seu perfil no Google precisam passar confiança e facilitar o primeiro contato.',
    challenges: [
      'Pacientes pesquisam por especialidade e cidade antes de ligar.',
      'O site explica pouco os serviços, o profissional e como agendar.',
      'O perfil no Google está incompleto ou com dados diferentes do site.',
      'Textos genéricos não diferenciam a clínica de quem atende ao lado.',
      'O site é lento no celular, onde acontece a maior parte das buscas.',
    ],
    solutions: [
      { t: 'Uma página para cada serviço', d: 'Cada especialidade ou tratamento ganha uma página própria, com explicação clara e chamada para agendamento.' },
      { t: 'SEO local', d: 'Perfil da Empresa no Google, dados iguais em todos os lugares e páginas pensadas para buscas por cidade e bairro.' },
      { t: 'Confiança do profissional', d: 'Página com formação, registro profissional e forma de atuação, para quem vai decidir se confia.' },
      { t: 'Agendamento fácil', d: 'Botão de WhatsApp, telefone e formulário visíveis em todas as páginas, inclusive no celular.' },
      { t: 'Dúvidas respondidas', d: 'Perguntas frequentes sobre atendimento, primeira consulta e funcionamento, com dados estruturados.' },
      { t: 'Site leve e rápido', d: 'Páginas estáticas, sem plugins pesados, para boa experiência no celular.' },
    ],
    structure: [
      { t: 'Início', d: 'Quem é a clínica, onde atende e como agendar.' },
      { t: 'Serviços ou tratamentos', d: 'Uma página por serviço, com texto próprio.' },
      { t: 'Equipe ou profissional', d: 'Formação, registro no conselho e área de atuação.' },
      { t: 'Perguntas frequentes', d: 'Respostas às dúvidas que os pacientes mais têm.' },
      { t: 'Blog informativo', d: 'Conteúdo educativo, sem promessa de cura ou resultado.' },
      { t: 'Contato e localização', d: 'Endereço, horário, mapa e WhatsApp.' },
    ],
    caseSlugs: ['instituto-do-bem-estar', 'cure-clinica', 'paula-viana-nutricionista'],
    note: 'Publicidade na área da saúde segue regras dos conselhos profissionais. Confira as normas do seu conselho antes de publicar e evite promessa de resultado ou de cura.',
    faq: [
      { q: 'Posso mostrar antes e depois no site?', a: 'Depende das regras do seu conselho profissional. Algumas profissões restringem esse tipo de conteúdo. Confira a norma antes de publicar.' },
      { q: 'Uma clínica precisa de site se já tem Instagram?', a: 'O Instagram ajuda no relacionamento, mas o site é encontrado nas buscas e explica melhor os serviços. Os dois funcionam juntos.' },
      { q: 'Como o paciente me encontra no Google?', a: 'Pelo Perfil da Empresa no Google, que aparece no mapa, e pelo site, que aparece nos resultados. Os dados dos dois devem ser iguais.' },
      { q: 'Quanto tempo leva para aparecer nas buscas?', a: 'Depende da concorrência e do ponto de partida. Não existe prazo garantido. O trabalho é constante e medido mês a mês.' },
      { q: 'Vocês escrevem os textos do site?', a: 'Sim, a partir de informações do profissional. O conteúdo de saúde deve ser revisado por você antes da publicação.' },
    ],
  },
  {
    slug: 'ongs-e-institutos',
    name: 'ONGs e institutos',
    short: 'Sites e SEO para ONGs, institutos e organizações sociais que querem mais apoio, parcerias e visibilidade.',
    title: 'Criação de sites e SEO para ONGs e institutos',
    h1: 'Sites e SEO para ONGs, institutos e organizações sociais',
    description: 'Criação de sites e SEO para ONGs e institutos. Veja sites que já criamos e como ganhar visibilidade, apoio e parcerias para a sua causa.',
    intro: 'Uma organização social precisa explicar a causa, mostrar o que faz e facilitar a ajuda de quem quer apoiar. O site é o lugar onde parceiros, voluntários e beneficiados checam se podem confiar.',
    challenges: [
      'A missão e os projetos não ficam claros para quem chega ao site.',
      'Falta um caminho simples para doar, ser voluntário ou firmar parceria.',
      'Informações de transparência estão espalhadas ou desatualizadas.',
      'O público certo não encontra a organização no Google.',
      'Há pouco conteúdo explicando o tema da causa em linguagem simples.',
    ],
    solutions: [
      { t: 'Missão e projetos claros', d: 'Páginas que explicam quem a organização atende, o que faz e como funciona cada projeto.' },
      { t: 'Caminhos de ação', d: 'Botões e páginas para apoiar, ser voluntário, empresa parceira ou beneficiado, cada um com orientação própria.' },
      { t: 'Transparência', d: 'Espaço organizado para relatórios, documentos e informações da instituição.' },
      { t: 'SEO para a causa', d: 'Páginas e artigos pensados para as buscas de quem procura ajuda, informação ou como apoiar a causa.' },
      { t: 'Credibilidade', d: 'Equipe, parceiros e histórico apresentados de forma clara, apenas com informações confirmadas.' },
      { t: 'Site leve e acessível', d: 'Páginas rápidas e bem organizadas, que funcionam bem no celular.' },
    ],
    structure: [
      { t: 'Início', d: 'Missão, causa e chamada para apoiar.' },
      { t: 'Quem somos', d: 'História, equipe e valores.' },
      { t: 'Projetos e programas', d: 'Uma página para cada frente de atuação.' },
      { t: 'Como ajudar', d: 'Doações, voluntariado e parcerias, com passo a passo.' },
      { t: 'Transparência', d: 'Documentos e relatórios organizados.' },
      { t: 'Blog e notícias', d: 'Conteúdo que explica o tema e mostra o dia a dia.' },
      { t: 'Contato', d: 'Canais de atendimento e localização.' },
    ],
    caseSlugs: ['ceja-brasil', 'instituto-recomecar', 'instituto-edson-carius'],
    faq: [
      { q: 'ONG precisa de site profissional?', a: 'Sim, porque o site é onde parceiros, voluntários e financiadores verificam se a organização é confiável.' },
      { q: 'O site ajuda a conseguir doações e parcerias?', a: 'Ajuda ao explicar a causa e facilitar o contato. O resultado depende de vários fatores, e não há garantia de captação.' },
      { q: 'Como uma ONG aparece no Google?', a: 'Com um site claro, conteúdo sobre o tema da causa e um perfil no Google com dados corretos. É um trabalho contínuo.' },
      { q: 'Dá para manter o site sem equipe técnica?', a: 'Sim. Sites estáticos exigem pouca manutenção. Combinamos como atualizar conteúdos e quem cuida de cada parte.' },
      { q: 'Vocês fazem orçamento para organizações sociais?', a: 'Cada projeto é orçado conforme o escopo. Fale com a gente para entender o que se encaixa na sua realidade.' },
    ],
  },
];

export const segmentBySlug = (slug: string) => segments.find((s) => s.slug === slug)!;
