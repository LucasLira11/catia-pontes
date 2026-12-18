/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  CONFIGURAÇÃO CENTRAL DO SITE
 * ─────────────────────────────────────────────────────────────────────────────
 *  Todo o conteúdo que pode mudar está aqui. Os componentes apenas leem este
 *  arquivo — não é preciso editar nenhum outro lugar para atualizar o site.
 *
 *  Convenções:
 *   • `null` ou string vazia = informação ainda não fornecida. O site mostra um
 *     placeholder discreto (se `showPlaceholders` for true) ou omite o campo.
 *   • Fotografias: coloque os arquivos em /public/images e preencha `src`
 *     (ex.: "/images/hero.jpg"). Sem `src`, aparece um placeholder identificado.
 *   • NÃO preencha nada com informação inventada. Tudo aqui deve ser real.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import type { SiteConfig } from "./types";

export const site: SiteConfig = {
  /**
   * Enquanto o conteúdo real não estiver completo, deixe `true` para ver
   * onde faltam informações. Antes de publicar, mude para `false`: campos
   * vazios passam a ser omitidos de forma elegante.
   */
  showPlaceholders: true,

  // ── IDENTIDADE ────────────────────────────────────────────────────────────
  brand: {
    /** Nome da profissional. CONFIRMAR grafia. */
    professionalName: "Cátia Pontes",
    /** Nome da marca exibido no logotipo tipográfico. */
    brandName: "Cátia Pontes",
    /** Linha que acompanha o nome no logotipo. */
    descriptor: "Design de sobrancelhas",
    /**
     * Logotipo em imagem (opcional). Ex.: "/images/logo.svg".
     * Se `null`, o site usa o logotipo tipográfico.
     */
    logo: null,
  },

  // ── CONTATO ──────────────────────────────────────────────────────────────
  contact: {
    /**
     * WhatsApp com DDI + DDD + número, apenas dígitos.
     * Ex.: "5521999999999". PREENCHER — sem número, os botões abrem o
     * WhatsApp para a visitante escolher o contato manualmente.
     */
    whatsapp: "",
    /** Usuário do Instagram SEM @. Ex.: "catiapontes.design". PREENCHER. */
    instagram: "catiapontesdesignersobrancelha",
    /**
     * Cidade/região geral exibida publicamente (ex.: "Niterói — RJ").
     * Por segurança, não é necessário publicar o endereço completo:
     * ele pode ser enviado no momento do agendamento.
     */
    location: null,
    /** Regiões atendidas a domicílio. Ex.: ["Icaraí", "Santa Rosa"]. */
    homeServiceAreas: [],
    /** Observação sobre deslocamento (ex.: "Taxa conforme distância"). */
    homeServiceNote: null,
    /** Horários de atendimento. Ex.: [{ days: "Terça a sábado", hours: "9h às 19h" }] */
    hours: [],
  },

  // ── MENSAGENS PRÉ-CONFIGURADAS DO WHATSAPP ───────────────────────────────
  whatsappMessages: {
    sobrancelhas:
      "Olá! Vi seu site e gostaria de agendar um horário para design de sobrancelhas.",
    limpezaDePele:
      "Olá! Vi seu site e gostaria de saber mais sobre a limpeza de pele e a disponibilidade de horários.",
    micropigmentacao:
      "Olá! Vi seu site e gostaria de conversar sobre micropigmentação e saber a disponibilidade.",
    domicilio:
      "Olá! Gostaria de saber se você atende a domicílio na minha região e quais são as condições.",
    geral: "Olá! Vi seu site e gostaria de agendar um horário.",
  },

  // ── HERO ────────────────────────────────────────────────────────────────
  hero: {
    kicker: "Design de sobrancelhas",
    // A headline é dividida em linhas; o trecho entre *asteriscos* fica em itálico.
    headline: ["Cada olhar", "tem o seu", "próprio *desenho*."],
    intro:
      "Design de sobrancelhas feminino e masculino, desenhado a partir dos traços de cada rosto — com tempo, atenção e atendimento individual, no meu espaço ou na sua casa.",
    // Imagem ILUSTRATIVA (gerada por IA) — usada como clima editorial, nunca como resultado.
    // Substitua por uma fotografia real quando houver.
    image: {
      src: "/images/hero-retrato.jpg",
      alt: "Retrato editorial em close, com foco no olhar e nas sobrancelhas",
      placeholder: "Retrato em close — olhar e sobrancelhas",
    },
    // Trabalho real.
    detailImage: {
      src: "/images/trabalhos/g-1.jpg",
      alt: "Sobrancelha após o design, em detalhe",
      placeholder: "Macro",
    },
  },

  // ── DESIGN DE SOBRANCELHAS (serviço principal) ─────────────────────────────
  brows: {
    title: ["Sobrancelhas", "que pertencem", "ao *rosto*."],
    /** Público atendido — exibido junto ao título da seção. */
    audience: "Feminino e masculino",
    lead:
      "O design de sobrancelhas é a minha especialidade e o centro do meu trabalho. Não existe um formato ideal que sirva para todos os rostos: existe o desenho que conversa com o seu rosto, com a sua expressão e com o jeito como você se vê.",
    body:
      "Por isso cada atendimento começa olhando com calma — e conversando. O desenho é construído para você, respeitando o que é seu.",
    /** O que é considerado antes do desenho. Edite livremente. */
    considerations: [
      {
        title: "Os traços do rosto",
        text: "Proporções, formato e a relação entre olhos, testa e maçãs do rosto.",
      },
      {
        title: "Os fios que você já tem",
        text: "O desenho parte da sua sobrancelha natural, não de um molde.",
      },
      {
        title: "A sua expressão",
        text: "Pequenas mudanças alteram o olhar inteiro. Cada detalhe é decidido com cuidado.",
      },
      {
        title: "O que você deseja",
        text: "Sua rotina, seu estilo e o resultado que faz sentido para você.",
      },
    ],
    images: {
      // Imagem ILUSTRATIVA (gerada por IA) — a legenda não a apresenta como resultado.
      portrait: {
        src: "/images/sobrancelha-macro.jpg",
        alt: "Sobrancelha em close, com os fios em evidência",
        placeholder: "Retrato vertical",
      },
      // Trabalho real: marcação do desenho antes do design.
      detail: {
        src: "/images/trabalhos/a-antes.jpg",
        alt: "Marcação do desenho da sobrancelha antes do design",
        placeholder: "Processo — marcação do desenho",
      },
    },
  },

  // ── GALERIA DE RESULTADOS ────────────────────────────────────────────────
  /**
   * Use SOMENTE fotografias reais de atendimentos, com autorização das clientes.
   * Tipos:
   *  • "antes-depois": preencha `before` e `after` (comparador deslizante).
   *  • "foto": uma fotografia (detalhe, resultado ou processo).
   */
  gallery: [
    {
      kind: "antes-depois",
      category: "Antes e depois",
      caption: "Design feminino",
      before: { src: "/images/trabalhos/a-antes.jpg", alt: "Antes do design de sobrancelhas feminino", placeholder: "Antes" },
      after: { src: "/images/trabalhos/a-depois.jpg", alt: "Depois do design de sobrancelhas feminino", placeholder: "Depois" },
    },
    {
      kind: "foto",
      category: "Resultado",
      caption: "Design feminino",
      image: { src: "/images/trabalhos/g-2.jpg", alt: "Resultado de design de sobrancelhas feminino, vista frontal", placeholder: "Design feminino" },
    },
    {
      kind: "antes-depois",
      category: "Antes e depois",
      caption: "Design masculino",
      before: { src: "/images/trabalhos/b-antes.jpg", alt: "Antes do design de sobrancelhas masculino", placeholder: "Antes" },
      after: { src: "/images/trabalhos/b-depois.jpg", alt: "Depois do design de sobrancelhas masculino", placeholder: "Depois" },
    },
    {
      kind: "foto",
      category: "Resultado",
      caption: "Design masculino",
      image: { src: "/images/trabalhos/f-depois.jpg", alt: "Resultado de design de sobrancelhas masculino, vista frontal", placeholder: "Design masculino" },
    },
    {
      kind: "antes-depois",
      category: "Antes e depois",
      caption: "Design feminino",
      before: { src: "/images/trabalhos/d-antes.jpg", alt: "Antes do design de sobrancelhas feminino", placeholder: "Antes" },
      after: { src: "/images/trabalhos/d-depois.jpg", alt: "Depois do design de sobrancelhas feminino", placeholder: "Depois" },
    },
    {
      kind: "foto",
      category: "Detalhe",
      caption: "Acabamento",
      image: { src: "/images/trabalhos/g-3.jpg", alt: "Detalhe de sobrancelha após o design", placeholder: "Acabamento" },
    },
    {
      kind: "antes-depois",
      category: "Antes e depois",
      caption: "Design masculino",
      before: { src: "/images/trabalhos/c-antes.jpg", alt: "Antes do design de sobrancelhas masculino", placeholder: "Antes" },
      after: { src: "/images/trabalhos/c-depois.jpg", alt: "Depois do design de sobrancelhas masculino", placeholder: "Depois" },
    },
    {
      kind: "foto",
      category: "Detalhe",
      caption: "Design masculino",
      image: { src: "/images/trabalhos/f-detalhe.jpg", alt: "Detalhe de sobrancelha masculina após o design", placeholder: "Design masculino" },
    },
    {
      kind: "antes-depois",
      category: "Antes e depois",
      caption: "Design feminino",
      before: { src: "/images/trabalhos/e-antes.jpg", alt: "Antes do design de sobrancelhas feminino", placeholder: "Antes" },
      after: { src: "/images/trabalhos/e-depois.jpg", alt: "Depois do design de sobrancelhas feminino", placeholder: "Depois" },
    },
  ],

  // ── OUTROS SERVIÇOS DE ESTÉTICA (complementares) ────────────────────────────
  services: [
    {
      id: "limpeza-de-pele",
      name: "Limpeza de pele",
      description:
        "Um cuidado dedicado à pele do rosto. Antes de começar, conversamos sobre a sua pele e a sua rotina para que o atendimento faça sentido para você.",
      /**
       * Informações relevantes reais (duração, valores, orientações).
       * Ex.: [{ label: "Duração", value: "1h30" }]. Deixe vazio até ter os dados.
       */
      details: [],
      messageKey: "limpezaDePele",
      image: {
        src: null,
        alt: "Atendimento de limpeza de pele",
        placeholder: "Limpeza de pele — atendimento",
      },
    },
    {
      id: "micropigmentacao",
      name: "Micropigmentação",
      description:
        "Um procedimento que pede conversa antes de qualquer decisão. Cada caso é avaliado individualmente, e todas as dúvidas são esclarecidas antes do agendamento.",
      details: [],
      messageKey: "micropigmentacao",
      image: {
        src: null,
        alt: "Micropigmentação",
        placeholder: "Micropigmentação — detalhe",
      },
    },
  ],

  // ── EXPERIÊNCIA DE ATENDIMENTO ─────────────────────────────────────────
  experience: {
    title: ["Seu momento de cuidado,", "do seu *jeito*."],
    intro:
      "Trabalho de forma independente e atendo uma pessoa por vez. Você escolhe onde se sente mais à vontade.",
    modes: [
      {
        id: "meu-espaco",
        label: "Modalidade 01",
        title: "No meu espaço",
        text:
          "Atendo em um espaço reservado na minha casa, preparado para receber você com tranquilidade e sem pressa. O endereço é enviado no momento do agendamento.",
        image: {
          src: null,
          alt: "Espaço de atendimento",
          placeholder: "Espaço de atendimento — ambiente real",
        },
      },
      {
        id: "domicilio",
        label: "Modalidade 02",
        title: "Na sua casa",
        text:
          "Também levo o atendimento até você. A disponibilidade e as condições de deslocamento são combinadas previamente pelo WhatsApp, de acordo com a sua região.",
        image: {
          src: null,
          alt: "Atendimento a domicílio",
          placeholder: "Atendimento a domicílio — maleta/materiais",
        },
      },
    ],
  },

  // ── SOBRE A PROFISSIONAL ───────────────────────────────────────────────
  about: {
    portrait: {
      src: "/images/catia-pontes.jpg",
      alt: "Retrato de Cátia Pontes",
      placeholder: "Retrato profissional",
    },
    /** Apresentação pessoal, em primeira pessoa. Cada item é um parágrafo. PREENCHER. */
    intro: [],
    /** Trajetória profissional. Cada item é um parágrafo. PREENCHER. */
    journey: [],
    /** Filosofia de atendimento — revise com as palavras da profissional. */
    philosophy:
      "Acredito em um trabalho feito com tempo e escuta. O melhor resultado é aquele em que você se reconhece no espelho.",
  },

  // ── FORMAÇÃO E QUALIFICAÇÕES ───────────────────────────────────────────
  /**
   * Formações REALIZADAS pela profissional (não são cursos ministrados por ela).
   * Preencha instituição, ano e imagem do certificado quando disponíveis.
   */
  credentials: [
    {
      title: "Especialização em design de sobrancelhas",
      area: "Especialidade principal",
      institution: null,
      year: null,
      certificate: { src: null, alt: "Certificado de especialização em design de sobrancelhas", placeholder: "Certificado" },
      highlight: true,
    },
    {
      title: "Design de sobrancelhas",
      area: "Formação",
      institution: null,
      year: null,
      certificate: { src: null, alt: "Certificado de design de sobrancelhas", placeholder: "Certificado" },
      highlight: false,
    },
    {
      title: "Limpeza de pele",
      area: "Estética",
      institution: null,
      year: null,
      certificate: { src: null, alt: "Certificado de limpeza de pele", placeholder: "Certificado" },
      highlight: false,
    },
    {
      title: "Micropigmentação",
      area: "Estética",
      institution: null,
      year: null,
      certificate: { src: null, alt: "Certificado de micropigmentação", placeholder: "Certificado" },
      highlight: false,
    },
  ],
  /** Próximos passos de formação (informado: nova especialização prevista para 2027). */
  nextStep: {
    year: "2027",
    text: "Nova especialização prevista — o estudo continua.",
  },
  /**
   * Cursos/capacitações MINISTRADOS pela profissional.
   * Deixe `enabled: false` até haver confirmação. Quando ativar, a seção aparece.
   */
  teaching: {
    enabled: false,
    title: "Capacitações",
    text: "",
  },

};
