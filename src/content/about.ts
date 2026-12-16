/**
 * Conteúdos institucionais.
 * Factos fornecidos: fundação em março de 2018, Turquel (Alcobaça), fundadores,
 * área de atuação, contexto industrial (pedra e cutelaria), função da empresa.
 * Tudo o resto é RASCUNHO para a empresa validar/substituir (draft: true).
 */

export const purpose =
  'Fornecer à indústria da zona os melhores equipamentos elétricos e serviços de manutenção industrial.';

export const story = {
  draft: true,
  lead: 'A Eletrel nasceu em março de 2018 em Turquel, no concelho de Alcobaça, uma zona com forte tradição na indústria da pedra e da cutelaria.',
  paragraphs: [
    'Fundada por Alexandra Domingos e Horácio Domingos, a empresa surgiu para dar resposta às necessidades das empresas da região: ter perto de si uma oficina capaz de reparar e rebobinar motores, manter equipamentos industriais e fornecer as máquinas e ferramentas elétricas certas.',
    'Hoje servimos empresas e particulares com serviços de bobinagem, eletromecânica, reparação e venda de equipamentos e aconselhamento técnico na compra.',
  ],
};

export const timeline = [
  { year: '2018', title: 'Fundação', text: 'Em março de 2018 é fundada a Eletrel, Lda em Turquel, Alcobaça.', draft: false },
  { year: '—', title: 'Marco a preencher', text: 'Ex.: ampliação da oficina, novos serviços ou equipamentos.', draft: true },
  { year: '—', title: 'Marco a preencher', text: 'Ex.: início da venda de máquinas e ferramentas elétricas.', draft: true },
  { year: 'Hoje', title: 'Ao serviço da indústria da região', text: 'Bobinagem, eletromecânica, reparação e venda de equipamentos e manutenção industrial.', draft: false },
];

export const mission = {
  draft: true,
  text: 'Fornecer à indústria da região os melhores equipamentos elétricos e serviços de manutenção industrial, com resposta rápida e trabalho de confiança.',
};

export const vision = {
  draft: true,
  text: 'Ser a referência em bobinagem e eletromecânica na região de Alcobaça, reconhecida pela competência técnica e pela proximidade aos clientes.',
};

export const values = {
  draft: true,
  items: [
    { title: 'Rigor técnico', text: 'Cada reparação é feita com cuidado, diagnóstico e teste.' },
    { title: 'Proximidade', text: 'Conhecemos os nossos clientes e a realidade industrial da zona.' },
    { title: 'Honestidade', text: 'Dizemos com clareza quando compensa reparar e quando compensa substituir.' },
    { title: 'Compromisso', text: 'Sabemos que uma máquina parada é produção perdida.' },
  ],
};

/** Diferenciais — baseados na informação fornecida. */
export const differentiators = [
  {
    icon: 'coil',
    title: 'Especialistas em bobinagem',
    text: 'A rebobinagem de motores e travões elétricos industriais é a nossa especialidade.',
  },
  {
    icon: 'factory',
    title: 'Perto da indústria da região',
    text: 'Em Turquel, no coração da indústria da pedra e da cutelaria de Alcobaça.',
  },
  {
    icon: 'tools',
    title: 'Reparar, vender e aconselhar',
    text: 'Reparação, venda de equipamentos e aconselhamento na compra num só lugar.',
  },
  {
    icon: 'users',
    title: 'Empresas e particulares',
    text: 'Do motor de uma linha de produção à ferramenta de uso doméstico.',
  },
] as const;

export const positioning = {
  draft: true,
  text: 'Um serviço especializado a preços justos: competência técnica de bobinagem e eletromecânica, acessível tanto a empresas como a particulares.',
  pillars: ['Especializado', 'Preço justo', 'Resposta próxima'],
};
