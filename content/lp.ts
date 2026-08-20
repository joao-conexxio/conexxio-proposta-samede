/**
 * Fonte única de conteúdo da proposta de site da SAMEDE.
 *
 * `**trecho**` vira <strong>. O JSON-LD (FAQPage e OfferCatalog não usados
 * aqui, só Organization/MedicalClinic) é montado a partir deste arquivo em
 * content/schema.ts.
 */

export const site = {
  url: 'https://joao-conexxio.github.io/conexxio-proposta-samede/',
  origin: 'https://joao-conexxio.github.io',
  basePath: '/conexxio-proposta-samede',
  title: 'SAMEDE — Policlínica na Cidade Dutra, Zona Sul de São Paulo',
  description:
    'Proposta de site para a SAMEDE: mais de 20 especialidades médicas, exames, procedimentos e odontologia num só endereço na Cidade Dutra, Zona Sul de São Paulo.',
  logo: '/brand/samede-logo.png',
  phone: '+55 11 5666-3070',
  phoneHref: 'tel:+551156663070',
  phoneSchema: '+55-11-5666-3070',
  email: 'contato@samede.com.br',
  hours: 'Seg–Sex, 07h–18h · Sáb, 08h–12h',
  address: 'Rua Transamazônica, 22 — Cidade Dutra, São Paulo/SP',
  instagram: 'https://www.instagram.com/clinicasamede',
  facebook: 'https://www.facebook.com/qualisamede',
  mapEmbed:
    'https://www.google.com/maps?q=Rua+Transamazônica,+22,+Cidade+Dutra,+São+Paulo+-+SP&output=embed',
  mapLink: 'https://www.google.com/maps/search/?api=1&query=Rua+Transamaz%C3%B4nica%2C+22%2C+Cidade+Dutra%2C+S%C3%A3o+Paulo+-+SP',
} as const

export const wa = {
  agendar: `https://wa.me/551156663070?text=${encodeURIComponent(
    'Olá! Vim pelo site da SAMEDE e quero agendar uma consulta.',
  )}`,
} as const

export const nav = [
  { href: '#especialidades', label: 'Especialidades' },
  { href: '#exames', label: 'Exames' },
  { href: '#odontologia', label: 'Odontologia' },
  { href: '#convenios', label: 'Convênios' },
  { href: '#localizacao', label: 'Localização' },
] as const

/* ── HERO ─────────────────────────────────────────────────────────────── */

export const hero = {
  eyebrow: 'Policlínica · Cidade Dutra, Zona Sul de SP',
  h1: ['Todas as suas ', 'especialidades médicas', ', num endereço só.'],
  lead:
    'A SAMEDE reúne **mais de 20 especialidades**, exames, procedimentos e odontologia num único lugar, com atendimento humanizado e sem a via-crucis de encaminhar você de clínica em clínica.',
  ctaPrimary: 'Agendar consulta',
  ctaSecondary: 'Ligar agora',
  note: 'Sem espera por encaixe: fale com a recepção e marque no mesmo dia.',
  /** Painel "diretório" do hero: lista de especialidades em formato de quadro de lobby. */
  board: {
    title: 'Especialidades',
    subtitle: 'em atendimento nesta unidade',
    rows: [
      { code: '01', name: 'Cardiologia' },
      { code: '02', name: 'Ortopedia' },
      { code: '03', name: 'Ginecologia' },
      { code: '04', name: 'Pediatria' },
      { code: '05', name: 'Dermatologia' },
      { code: '06', name: 'Endocrinologia' },
      { code: '07', name: 'Clínica Geral' },
      { code: '08', name: 'Urologia' },
      { code: '09', name: 'Oftalmologia' },
      { code: '10', name: 'Otorrinolaringologia' },
      { code: '11', name: 'Psicologia' },
      { code: '12', name: 'Nutrição' },
    ],
  },
} as const

/* ── FAIXA DE NÚMEROS ────────────────────────────────────────────────── */

/**
 * Tipado à mão em vez de `as const`: os campos opcionais variam entre os
 * itens, e com inferência de literal a união perde os campos que só um item
 * usa, quebrando o acesso genérico em TrustBar.
 */
type Stat = {
  count?: number
  prefix?: string
  suffix?: string
  display: string
  accent?: boolean
  label: string
}

export const trust: { stats: Stat[] } = {
  stats: [
    { count: 20, suffix: '+', display: '20+', label: 'especialidades médicas num só endereço' },
    { count: 11, display: '11', label: 'convênios aceitos, além de atendimento particular' },
    { display: '07h–18h', accent: true, label: 'Segunda a sexta, com sábado até meio-dia' },
  ],
}

/* ── DIFERENCIAIS ─────────────────────────────────────────────────────── */

export const diferenciais = {
  eyebrow: 'Por que a SAMEDE',
  h2: 'Quatro coisas que fazem diferença na hora de escolher onde se tratar.',
  items: [
    {
      icon: 'heart',
      title: 'Atendimento humanizado',
      text: 'Cuidado próximo, atencioso e no tempo que cada paciente precisa, **do agendamento até a saída da consulta**.',
    },
    {
      icon: 'team',
      title: 'Equipe multidisciplinar',
      text: 'Profissionais experientes em mais de vinte áreas, **conversando entre si** quando o seu caso passa por mais de uma especialidade.',
    },
    {
      icon: 'building',
      title: 'Estrutura completa',
      text: 'Consulta, exame, procedimento e retorno **no mesmo endereço**, sem despachar você para clínicas diferentes a cada etapa.',
    },
    {
      icon: 'badge',
      title: 'Profissionais experientes',
      text: 'Médicos e dentistas com trajetória nas suas áreas, escolhidos **pela qualidade do atendimento**, não só pela agenda livre.',
    },
  ],
} as const

/* ── ESPECIALIDADES ───────────────────────────────────────────────────── */

export const especialidades = {
  eyebrow: 'Especialidades médicas',
  h2: 'Cuidado médico completo, em uma só unidade.',
  lead: 'Encontre o especialista certo para cada fase e cada necessidade, **sem sair da Cidade Dutra**.',
  items: [
    { icon: 'heart', title: 'Cardiologia', text: 'Avaliação e acompanhamento da saúde do coração.' },
    { icon: 'bone', title: 'Ortopedia', text: 'Tratamento de ossos, articulações e músculos.' },
    { icon: 'ribbon', title: 'Ginecologia', text: 'Saúde da mulher em todas as fases da vida.' },
    { icon: 'baby', title: 'Pediatria', text: 'Acompanhamento médico completo da criança.' },
    { icon: 'drop', title: 'Dermatologia', text: 'Cuidado com a pele, cabelo e unhas.' },
    { icon: 'activity', title: 'Endocrinologia', text: 'Diagnóstico e controle de distúrbios hormonais.' },
    { icon: 'stethoscope', title: 'Clínica Geral', text: 'Porta de entrada para o cuidado com a sua saúde.' },
    { icon: 'kidney', title: 'Urologia', text: 'Saúde do sistema urinário e reprodutor masculino.' },
    { icon: 'eye', title: 'Oftalmologia', text: 'Exame e tratamento da saúde dos olhos.' },
    { icon: 'ear', title: 'Otorrinolaringologia', text: 'Cuidado com ouvido, nariz e garganta.' },
    { icon: 'brain', title: 'Psicologia', text: 'Escuta e acompanhamento para a saúde mental.' },
    { icon: 'leaf', title: 'Nutrição', text: 'Orientação alimentar personalizada para cada objetivo.' },
  ],
} as const

/* ── EXAMES E PROCEDIMENTOS ──────────────────────────────────────────── */

export const exames = {
  eyebrow: 'Exames',
  h2: 'Exames com agilidade, no mesmo lugar da consulta.',
  lead: 'Peça, faça e retire o resultado sem precisar se deslocar para outro laboratório.',
  items: [
    { icon: 'waveform', title: 'Ultrassonografia' },
    { icon: 'testtube', title: 'Exames laboratoriais' },
    { icon: 'pulse', title: 'Eletrocardiograma' },
    { icon: 'wind', title: 'Espirometria' },
    { icon: 'heartwave', title: 'Ecocardiograma' },
    { icon: 'testtube', title: 'Teste toxicológico' },
    { icon: 'shield', title: 'Sorologia COVID-19' },
    { icon: 'drop', title: 'Papanicolau' },
    { icon: 'scan', title: 'Raio-X' },
  ],
} as const

export const procedimentos = {
  eyebrow: 'Procedimentos',
  h2: 'Procedimentos ambulatoriais com segurança.',
  lead: 'Pequenas intervenções, feitas por quem já examinou você, sem fila de encaminhamento.',
  items: [
    { icon: 'scissors', title: 'Pequenas cirurgias' },
    { icon: 'bandage', title: 'Curativos especiais' },
    { icon: 'syringe', title: 'Drenagem de abscessos' },
    { icon: 'scissors', title: 'Retirada de verrugas' },
    { icon: 'syringe', title: 'Infiltrações' },
  ],
} as const

/* ── ODONTOLOGIA ──────────────────────────────────────────────────────── */

export const odontologia = {
  eyebrow: 'Odontologia',
  h2: 'Especialidades odontológicas para cada necessidade.',
  lead: 'Tratamento dentário completo, com o mesmo padrão de atendimento das demais especialidades.',
  items: [
    { icon: 'tooth', title: 'Ortodontia', text: 'Correção do alinhamento dos dentes.' },
    { icon: 'toothImplant', title: 'Implantodontia', text: 'Reposição de dentes com implantes.' },
    { icon: 'toothChild', title: 'Odontopediatria', text: 'Cuidado odontológico para crianças.' },
    { icon: 'toothRoot', title: 'Endodontia', text: 'Tratamento de canal e da raiz do dente.' },
    { icon: 'tooth', title: 'Clínica geral odontológica', text: 'Avaliação, limpeza e restaurações.' },
    { icon: 'sparkle', title: 'Estética dental', text: 'Clareamento e harmonização do sorriso.' },
  ],
} as const

/* ── CONVÊNIOS ────────────────────────────────────────────────────────── */

export const convenios = {
  eyebrow: 'Convênios',
  h2: 'Atendemos os principais convênios da região.',
  lead: 'E também atendimento particular, com preço acessível, para quem está sem plano.',
  items: [
    'Funcesp', 'Metrus', 'Omint', 'Saúde Caixa', 'Amil', 'NotreDame',
    'Iamspe', 'Mediservice', 'Cassi', 'CET', 'Economus',
  ],
  note: 'Não encontrou o seu convênio na lista? Fale com a recepção, a cobertura muda por especialidade.',
} as const

/* ── DEPOIMENTOS ──────────────────────────────────────────────────────── */

export const resultados = {
  eyebrow: 'Quem já passou por aqui',
  h2: 'O que dizem os nossos pacientes.',
  quotes: [
    {
      text: 'Perdi meu convênio e estava sem atendimento. Na SAMEDE tenho acesso a um custo muito menor.',
      initials: 'PS',
      name: 'Paulo H. da Silva',
      role: 'Paciente SAMEDE',
    },
    {
      text: 'Atendimento de qualidade, com preço acessível e muita comodidade. Eu recomendo!',
      initials: 'CR',
      name: 'Clarice B. Rosa',
      role: 'Paciente SAMEDE',
    },
  ],
} as const

/* ── COMO AGENDAR ─────────────────────────────────────────────────────── */

export const comoAgendar = {
  eyebrow: 'Como agendar',
  h2: 'Três passos entre você e a sua consulta.',
  lead: 'Nada de formulário longo nem espera em fila de telefone.',
  steps: [
    {
      n: '01',
      title: 'Escolha a especialidade',
      text: 'Veja acima qual especialidade, exame ou procedimento você precisa.',
    },
    {
      n: '02',
      title: 'Fale com a recepção',
      text: 'Chame no WhatsApp ou ligue para **(11) 5666-3070**. A gente confirma convênio, valor e horário disponível.',
    },
    {
      n: '03',
      title: 'Compareça no dia marcado',
      text: 'Rua Transamazônica, 22, Cidade Dutra. Chegando, é só se apresentar na recepção.',
    },
  ],
} as const

/* ── CTA FINAL ────────────────────────────────────────────────────────── */

export const ctaFinal = {
  eyebrow: 'Próximo passo',
  h2: 'Sua saúde merece atenção especializada.',
  lead: 'Agende sua consulta com quem entende do assunto, num endereço só, com **atendimento humanizado**.',
  primary: 'Agendar consulta',
  secondary: 'Ligar agora',
  nota: `${site.address} · ${site.hours}`,
} as const

/* ── RODAPÉ ───────────────────────────────────────────────────────────── */

export const footer = {
  columns: [
    {
      title: 'Especialidades',
      links: [
        { label: 'Especialidades médicas', href: '#especialidades' },
        { label: 'Exames', href: '#exames' },
        { label: 'Procedimentos', href: '#procedimentos' },
        { label: 'Odontologia', href: '#odontologia' },
      ],
    },
    {
      title: 'Clínica',
      links: [
        { label: 'Por que a SAMEDE', href: '#diferenciais' },
        { label: 'Convênios', href: '#convenios' },
        { label: 'Localização', href: '#localizacao' },
        { label: 'Como agendar', href: '#como-agendar' },
      ],
    },
  ],
  razaoSocial: 'SAMEDE',
  local: site.address,
  direitos: 'Todos os direitos reservados.',
} as const
