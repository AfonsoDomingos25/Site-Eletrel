/**
 * Configuração central do website Eletrel.
 * Todos os dados da empresa (contactos, redes, horário) e as "flags" de
 * funcionalidades estão aqui. Altere este ficheiro em vez de editar páginas.
 */

export const site = {
  name: 'Eletrel',
  legalName: 'Eletrel, Lda',
  url: 'https://eletrel.pt',
  foundingDate: '2018-03',
  foundingLabel: 'março de 2018',
  /** PROVISÓRIO — slogan a confirmar pela empresa. */
  tagline: 'Bobinagem e eletromecânica ao serviço da indústria',
  shortDescription:
    'Bobinagem de motores e travões elétricos industriais, reparação e venda de equipamentos e ferramentas elétricas e manutenção industrial em Turquel, Alcobaça.',

  address: {
    /** A CONFIRMAR — grafia recebida: "Rua do Casal de Baix Nº15B". */
    street: 'Rua do Casal de Baixo, Nº 15B',
    locality: 'Turquel',
    municipality: 'Alcobaça',
    /** A PREENCHER — código postal não fornecido. */
    postalCode: '',
    country: 'PT',
    countryName: 'Portugal',
  },
  mapsUrl: 'https://maps.app.goo.gl/wJMxFxZgjUHnYB5G7',
  mapsEmbedQuery: 'Rua do Casal de Baixo 15B, Turquel, Alcobaça',

  phones: [
    { label: 'Telefone', display: '262 919 023', href: 'tel:+351262919023', note: 'Chamada para a rede fixa nacional' },
    { label: 'Telemóvel', display: '925 466 113', href: 'tel:+351925466113', note: 'Chamada para a rede móvel nacional' },
  ],
  email: 'geral@eletrel.pt',

  hours: {
    summary: 'Segunda a sexta · 8h30–12h30 e 14h00–18h00',
    days: 'Segunda a sexta-feira',
    slots: ['08:30 – 12:30', '14:00 – 18:00'],
    closed: 'Sábados, domingos e feriados: encerrado',
    schema: [
      { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:30', closes: '12:30' },
      { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '14:00', closes: '18:00' },
    ],
  },

  social: [
    { name: 'Instagram', href: 'https://www.instagram.com/eletrel.lda', icon: 'instagram' },
    { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=100071086206157&locale=pt_PT', icon: 'facebook' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/eletrel/', icon: 'linkedin' },
  ],

  /** Dados legais — A PREENCHER. */
  legal: {
    nif: '',
    complaintsBookUrl: 'https://www.livroreclamacoes.pt/',
  },

  /* ------------------------------------------------------------------ */
  /* Funcionalidades (flags)                                             */
  /* ------------------------------------------------------------------ */
  features: {
    /** Animação de entrada com o logótipo (1.ª página de cada sessão). */
    intro: true,
    /** Loja online: manter false até a loja estar pronta (ver src/lib/shop/README.md). */
    shopEnabled: false,
    /**
     * Endpoint do formulário de contacto. null = sem serviço de envio ativo:
     * o formulário valida os dados mas NÃO finge que enviou; propõe email/telefone.
     * Exemplos: 'https://formspree.io/f/XXXX' ou '/api/contact.php'.
     */
    formEndpoint: null as string | null,
    /**
     * Vercel Web Analytics: estatísticas sem cookies, vistas no painel da Vercel
     * (Projeto → Analytics → Enable). Só funciona com o site alojado na Vercel.
     */
    vercelAnalytics: true,
    /** Google Analytics 4 (ex.: 'G-XXXXXXX'). null = desligado. */
    analyticsId: null as string | null,
    /** Meta de verificação do Google Search Console. null = desligado. */
    searchConsoleVerification: null as string | null,
    /** Mostra etiquetas "Conteúdo provisório" nos textos ainda não validados. */
    showDraftLabels: false,
  },
} as const;

export const nav = [
  { label: 'Início', href: '/' },
  { label: 'Sobre Nós', href: '/sobre-nos/' },
  { label: 'Serviços', href: '/servicos/' },
  { label: 'Equipa', href: '/equipa/' },
  { label: 'Contactos', href: '/contactos/' },
];

export const fullAddress = [
  site.address.street,
  [site.address.postalCode, site.address.locality].filter(Boolean).join(' '),
  site.address.municipality,
].join(', ');
