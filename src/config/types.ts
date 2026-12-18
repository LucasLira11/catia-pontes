/** Fotografia configurável. Sem `src`, o site exibe um placeholder identificado. */
export type ImageAsset = {
  /** Caminho em /public (ex.: "/images/hero.jpg") ou `null` enquanto não houver foto. */
  src: string | null;
  /** Texto alternativo (acessibilidade e SEO). */
  alt: string;
  /** Descrição do que a fotografia deve mostrar — exibida no placeholder. */
  placeholder: string;
};

export type WhatsAppMessageKey =
  | "sobrancelhas"
  | "limpezaDePele"
  | "micropigmentacao"
  | "depilacaoFacial"
  | "domicilio"
  | "geral";

export type GalleryItem =
  | {
      kind: "antes-depois";
      category: string;
      caption: string;
      before: ImageAsset;
      after: ImageAsset;
    }
  | {
      kind: "foto";
      category: string;
      caption: string;
      image: ImageAsset;
    };

export type Service = {
  id: string;
  name: string;
  description: string;
  details: { label: string; value: string }[];
  messageKey: WhatsAppMessageKey;
  /** Fotografia do serviço, ou `null` para exibir só o texto. */
  image: ImageAsset | null;
};

export type Credential = {
  title: string;
  area: string;
  institution: string | null;
  year: string | null;
  highlight: boolean;
};

export type SiteConfig = {
  showPlaceholders: boolean;
  brand: {
    professionalName: string;
    brandName: string;
    descriptor: string;
    logo: string | null;
  };
  contact: {
    whatsapp: string;
    instagram: string;
    location: string | null;
    homeServiceAreas: string[];
    homeServiceNote: string | null;
    hours: { days: string; hours: string }[];
  };
  whatsappMessages: Record<WhatsAppMessageKey, string>;
  hero: {
    kicker: string;
    headline: string[];
    intro: string;
    image: ImageAsset;
    detailImage: ImageAsset;
  };
  brows: {
    title: string[];
    audience: string;
    /** Técnicas usadas no design. */
    techniques: string[];
    lead: string;
    body: string;
    considerations: { title: string; text: string }[];
    images: { portrait: ImageAsset; detail: ImageAsset };
  };
  gallery: GalleryItem[];
  services: Service[];
  experience: {
    title: string[];
    intro: string;
    modes: {
      id: "meu-espaco" | "domicilio";
      label: string;
      title: string;
      text: string;
    }[];
  };
  about: {
    portrait: ImageAsset;
    philosophy: string;
  };
  credentials: Credential[];
  nextStep: { year: string; text: string } | null;
  teaching: { enabled: boolean; title: string; text: string };
};
