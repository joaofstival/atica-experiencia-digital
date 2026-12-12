/**
 * Contratos de conteúdo compartilhados (Fase 0 — não editar nas sessões).
 *
 * Tudo o que muda de um cliente para outro mora em `src/content/*` e segue estes tipos.
 * Tipos específicos de uma seção ficam no próprio arquivo de conteúdo da seção
 * (ex.: `HeroContent` em `content/sections/hero.ts`).
 */
import type { StaticImageData } from "next/image";

/* ------------------------------------------------------------------ */
/* Tema e marca                                                        */
/* ------------------------------------------------------------------ */

/** Nomes dos temas de cor. Cada seção declara um (atributo data-theme). */
export type ThemeName =
  | "carvao"
  | "papel"
  | "brasa"
  | "cheddar"
  | "picles"
  | "forno"
  | "lenha";

/** Tokens de um tema. Viram variáveis CSS: --bg, --fg, --muted, --accent, --accent2, --surface, --line. */
export interface ThemeTokens {
  /** fundo */
  bg: string;
  /** texto principal */
  fg: string;
  /** texto secundário (precisa manter contraste AA sobre bg) */
  muted: string;
  /** destaque principal */
  accent: string;
  /** destaque secundário */
  accent2: string;
  /** superfícies (comanda, painéis) */
  surface: string;
  /** linhas e bordas */
  line: string;
}

/* ------------------------------------------------------------------ */
/* Mídia                                                               */
/* ------------------------------------------------------------------ */

export type CreditSource = "Unsplash" | "Pexels" | "Pixabay" | "Outro";

/** Crédito de uma mídia de banco de imagens (listado em /creditos). */
export interface Credit {
  author: string;
  source: CreditSource;
  /** página da mídia na fonte */
  url: string;
  /** ex.: "Licença Unsplash", "Licença Pexels", "Pixabay Content License" */
  license: string;
}

export interface ImageAsset {
  /** import estático (preferido: dimensões e blur automáticos) ou caminho em /public */
  src: StaticImageData | string;
  /** texto alternativo em PT-BR; string vazia só para imagem puramente decorativa */
  alt: string;
  credit?: Credit;
  /** ponto focal (0–1) usado como object-position */
  focal?: { x: number; y: number };
  /** true quando é recorte com fundo transparente */
  cutout?: boolean;
}

export interface VideoAsset {
  /** caminho público, ex.: /media/video/preparo/smash.mp4 */
  src: string;
  poster: ImageAsset;
  /** descrição do conteúdo para leitores de tela */
  description: string;
  credit?: Credit;
}

export interface FrameSequenceAsset {
  /** padrão com {i} no índice, ex.: /media/frames/smash/f-{i}.webp */
  pattern: string;
  count: number;
  /** dígitos do índice com zeros à esquerda (frames.sh gera 3) */
  pad: number;
  width: number;
  height: number;
  /** imagem estática usada com movimento reduzido e antes de carregar */
  poster: ImageAsset;
  description: string;
  credit?: Credit;
}

/* ------------------------------------------------------------------ */
/* Cardápio                                                            */
/* ------------------------------------------------------------------ */

/** Valores monetários sempre em centavos (inteiros). */
export type Money = number;

export interface OptionChoice {
  id: string;
  label: string;
  /** acréscimo ao preço base, em centavos */
  priceDelta?: Money;
}

/** Grupo de escolha (ex.: ponto da carne, tipo de pão). */
export interface OptionGroup {
  id: string;
  label: string;
  type: "single" | "multiple";
  required?: boolean;
  /** limite para type "multiple" */
  max?: number;
  choices: OptionChoice[];
  defaultChoice?: string | string[];
}

/** Adicional com preço e quantidade (ex.: bacon, cheddar extra). */
export interface Addon {
  id: string;
  label: string;
  price: Money;
  /** quantidade máxima por item */
  max?: number;
}

export type CategoryId = "burgers" | "acompanhamentos" | "bebidas" | "pizzas" | (string & {});

export interface Category {
  id: CategoryId;
  label: string;
  description?: string;
  order: number;
}

export interface Product {
  /** id estável (usado no carrinho e em links entre seções) */
  id: string;
  slug: string;
  category: CategoryId;
  name: string;
  /** frase curta de apresentação */
  tagline: string;
  description: string;
  ingredients: string[];
  /** diferenciais em frases curtas */
  highlights: string[];
  price: Money;
  image: ImageAsset;
  /** recorte com fundo transparente, quando houver */
  cutout?: ImageAsset;
  gallery?: ImageAsset[];
  /** nome da cena usada na vitrine (ex.: "smash", "fumaca", "gota", "explosao", "calor") */
  presentation?: string;
  theme?: ThemeName;
  optionGroups?: OptionGroup[];
  addons?: Addon[];
  /** ingredientes que o cliente pode retirar */
  removable?: string[];
  /** selos curtos (ex.: "mais pedido", "vegetariano") */
  badges?: string[];
  available?: boolean;
}

/* ------------------------------------------------------------------ */
/* Marca e contato                                                     */
/* ------------------------------------------------------------------ */

export interface Contact {
  phone: string;
  /** número no formato internacional, sem símbolos; vazio no modo demonstração */
  whatsapp?: string;
  email: string;
}

export interface Address {
  street: string;
  district: string;
  city: string;
  state: string;
  zip?: string;
  mapUrl?: string;
}

export interface OpeningHours {
  /** dias da semana (0 = domingo … 6 = sábado) */
  days: number[];
  /** "HH:MM" */
  open: string;
  /** "HH:MM" (pode passar da meia-noite, ex.: "00:30") */
  close: string;
  /** rótulo exibido, ex.: "Ter a Dom" */
  label: string;
}

export interface SocialLink {
  id: string;
  label: string;
  url: string;
}

export interface OrderLink {
  id: string;
  label: string;
  url: string;
  kind: "site" | "whatsapp" | "delivery" | "retirada";
  /** true = placeholder de demonstração (não leva a um serviço real) */
  demo?: boolean;
}

export interface Brand {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  /** a marca é desenhada em texto pelo componente Logo; `wordmark` é o texto exibido */
  logo: { wordmark: string; alt: string };
  /** cores nomeadas (viram --c-<nome>) */
  palette: Record<string, string>;
  themes: Record<ThemeName, ThemeTokens>;
  defaultTheme: ThemeName;
  locale: string;
  currency: string;
  contact: Contact;
  address: Address;
  hours: OpeningHours[];
  social: SocialLink[];
  orderLinks: OrderLink[];
  delivery: { fee: Money; minOrder?: Money; etaMinutes: [number, number] };
  demo: { enabled: boolean; notice: string; detail: string };
  studio?: { name: string; url: string };
  seo: { title: string; description: string };
}

/* ------------------------------------------------------------------ */
/* Seções da home                                                      */
/* ------------------------------------------------------------------ */

/** Costura visual entre uma seção e a próxima (implementada em components/ui/Seam). */
export type SeamVariant = "gota" | "disco" | "fumaca" | "rasgo" | "corte";

export interface SectionMeta {
  /** id da âncora e chave do registro de componentes em app/page.tsx */
  id: string;
  /** rótulo do índice lateral e do aria */
  label: string;
  /** número do capítulo exibido no índice, ex.: "03" */
  chapter: string;
  theme: ThemeName;
  /** costura até a próxima seção */
  seam?: SeamVariant;
  /** aparece no índice lateral */
  inRail?: boolean;
}
