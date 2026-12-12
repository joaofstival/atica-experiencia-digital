/**
 * Vitrine das 5 assinaturas — dono: S3.
 * A ordem dos produtos vem daqui; os dados de cada produto vêm de content/menu/burgers.ts.
 *
 * Também ficam aqui os textos do detalhe do produto e da página /cardapio,
 * para que um cliente troque tudo sem abrir componentes. Use {name}, {n} como marcadores.
 */
import type { Credit, ImageAsset } from "../types";

import cogumelo from "@/assets/media/showcase/cogumelo.webp";
import rucula from "@/assets/media/showcase/rucula.webp";
import tomate from "@/assets/media/showcase/tomate.webp";
import pao from "@/assets/media/showcase/pao.webp";
import pimenta from "@/assets/media/showcase/pimenta.webp";
import pimentaAberta from "@/assets/media/showcase/pimenta-aberta.webp";

const unsplash = (author: string, id: string): Credit => ({
  author,
  source: "Unsplash",
  url: `https://unsplash.com/photos/${id}`,
  license: "Licença Unsplash",
});

const cutout = (src: ImageAsset["src"], credit: Credit): ImageAsset => ({ src, alt: "", credit, cutout: true });

export interface BotanicalItem {
  id: string;
  /** nome popular */
  label: string;
  /** nome botânico (ou nota) em itálico */
  latin: string;
  image: ImageAsset;
  /** posição no centro da natureza-morta, em % da área (desktop e mobile) */
  at: { x: number; y: number; w: number; rotate: number };
  atMobile: { x: number; y: number; w: number; rotate: number };
}

export interface ShowcaseContent {
  title: string;
  kicker: string;
  /** selo de demonstração da seção */
  demo: string;
  productIds: string[];
  nextLabel: string;
  jumpLabel: string;
  featured: {
    badge: string;
    stripLabel: string;
    ingredientsTitle: string;
    highlightsTitle: string;
    stepsTitle: string;
    steps: string[];
    texturesTitle: string;
    textures: string[];
    specsTitle: string;
    specs: { label: string; value: string }[];
  };
  smoke: { ghost: string; hintPointer: string; hintScroll: string };
  drip: { shout: string; note: string };
  garden: { note: string; items: BotanicalItem[] };
  heat: {
    title: string;
    levels: string[];
    value: number;
    caption: string;
    shout: string;
    peppers: ImageAsset[];
  };
}

export const showcase: ShowcaseContent = {
  title: "Assinaturas",
  kicker: "Cinco lanches. Cinco fomes.",
  demo: "Preços ilustrativos · demonstração",
  productIds: ["o-atica", "brasa-negra", "derrete", "horta-bruta", "fogo-alto"],
  nextLabel: "Próximo: {name}",
  jumpLabel: "Ir para {name}",
  featured: {
    badge: "Lanche da casa",
    stripLabel: "Mais sobre o lanche (role para o lado)",
    ingredientsTitle: "Vai no lanche",
    highlightsTitle: "Por que pedir",
    stepsTitle: "Na chapa",
    steps: ["Bola de carne na chapa quente", "Prensa até a borda rendar", "Queijo por cima, abafado", "Pão tostado e monta"],
    texturesTitle: "Texturas",
    textures: ["queijo", "crosta", "pão"],
    specsTitle: "Ficha",
    specs: [
      { label: "Carne", value: "dois smash" },
      { label: "Ponto", value: "você escolhe" },
      { label: "Fome", value: "grande" },
      { label: "Guardanapo", value: "dois" },
    ],
  },
  smoke: {
    ghost: "defumado",
    hintPointer: "Passe a lanterna",
    hintScroll: "Role para acender",
  },
  drip: {
    shout: "Derrete",
    note: "Quatro fatias e um creme por cima. Sem dó.",
  },
  garden: {
    note: "Natureza-morta com cogumelos",
    items: [
      {
        id: "cogumelo",
        label: "Cogumelo",
        latin: "Agaricus bisporus",
        image: cutout(cogumelo, unsplash("Kurt z", "esqhT2SHkTc")),
        at: { x: 12, y: 33, w: 12, rotate: -14 },
        atMobile: { x: 17, y: 16, w: 28, rotate: -14 },
      },
      {
        id: "rucula",
        label: "Rúcula",
        latin: "Eruca vesicaria",
        image: cutout(rucula, {
          author: "Polina Tankilevitch",
          source: "Pexels",
          url: "https://www.pexels.com/photo/close-up-of-single-arugula-leaf-4519015/",
          license: "Licença Pexels",
        }),
        at: { x: 73, y: 31, w: 10, rotate: 28 },
        atMobile: { x: 84, y: 17, w: 13, rotate: 28 },
      },
      {
        id: "tomate",
        label: "Tomate",
        latin: "Solanum lycopersicum",
        image: cutout(tomate, unsplash("Mockup Graphics", "RxP039OuxNw")),
        at: { x: 29, y: 48, w: 9.5, rotate: 12 },
        atMobile: { x: 82, y: 78, w: 25, rotate: 12 },
      },
      {
        id: "pao",
        label: "Pão tostado",
        latin: "com gergelim por cima",
        image: cutout(pao, unsplash("MICHEL SABARENSE", "vQ4-BdHIECw")),
        at: { x: 86, y: 52, w: 13, rotate: -6 },
        atMobile: { x: 18, y: 79, w: 28, rotate: -6 },
      },
    ],
  },
  heat: {
    title: "Ardência",
    levels: ["morno", "quente", "arde", "pega fogo", "socorro"],
    value: 4,
    caption: "Medida da casa, ilustrativa.",
    shout: "Fogo alto",
    peppers: [
      cutout(pimenta, unsplash("Mockup Graphics", "nZUQgW0FVnc")),
      cutout(pimentaAberta, unsplash("Mockup Graphics", "BgHfl1p3yAA")),
    ],
  },
};

export const productDetail = {
  choose: "Escolha",
  required: "obrigatório",
  optional: "opcional",
  upTo: "até {n}",
  requiredError: "Escolha uma opção em “{name}” para continuar.",
  removeTitle: "Tirar do lanche",
  removeItem: "sem {name}",
  addonsTitle: "Adicionais",
  addonPrice: "+ {price}",
  addonLess: "Menos {name}",
  addonMore: "Mais {name}",
  notesTitle: "Observação",
  notesPlaceholder: "Ex.: cortar ao meio",
  notesCount: "{n} de {max} caracteres",
  notesMax: 140,
  close: "Fechar",
  galleryLabel: "Fotos de {name}",
  galleryItem: "Ver foto {n}",
  seeCart: "Ver comanda",
  demo: "Pedido de demonstração · preços ilustrativos",
  total: "Total",
} as const;

export const menuPage = {
  demo: "Cardápio de demonstração · preços ilustrativos",
  categoriesLabel: "Categorias",
  cursorLabel: "Ver",
  from: "a partir de {price}",
} as const;
