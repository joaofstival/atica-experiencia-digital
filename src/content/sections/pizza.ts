/**
 * ATIÇA Forno (demonstração para pizzarias) — dono: S5.
 */
import type { Credit, FrameSequenceAsset, ImageAsset } from "../types";
import manjericao from "@/assets/media/pizza/manjericao.webp";
import tomate from "@/assets/media/pizza/tomate.webp";
import tomatinhos from "@/assets/media/pizza/tomatinhos.webp";
import mussarela from "@/assets/media/pizza/mussarela.webp";
import cebola from "@/assets/media/pizza/cebola.webp";
import fatiaPoster from "@/assets/media/pizza/fatia-poster.webp";
import fotoBorda from "@/assets/media/pizza/borda.jpg";
import fotoMassa from "@/assets/media/pizza/massa.jpg";

/* macros da massa e da borda (seção e galeria dos produtos) */
export const borda: ImageAsset = {
  src: fotoBorda,
  alt: "Close da borda de uma pizza, estufada e com manchas tostadas",
  focal: { x: 0.35, y: 0.55 },
  credit: {
    author: "tommao wang",
    source: "Unsplash",
    url: "https://unsplash.com/photos/brC9jqsAxmU",
    license: "Licença Unsplash",
  },
};

export const massa: ImageAsset = {
  src: fotoMassa,
  alt: "Mãos enfarinhadas segurando uma bola de massa lisa",
  focal: { x: 0.5, y: 0.6 },
  credit: {
    author: "Arturrro",
    source: "Unsplash",
    url: "https://unsplash.com/photos/4yzEtTQLdL4",
    license: "Licença Unsplash",
  },
};

export interface OrbitItem {
  id: string;
  image: ImageAsset;
  /** posição no anel, em graus (0 = topo) */
  angle: number;
  /** largura em % do disco */
  size: number;
}

export interface TextureNote {
  id: string;
  label: string;
  note: string;
  image: ImageAsset;
}

export interface PizzaContent {
  label: string;
  stamp: string;
  title: string;
  kicker: string;
  intro: string;
  /** pizza que gira na abertura (id de produto) */
  heroProductId: string;
  orbit: OrbitItem[];
  slice: { title: string; text: string; hint: string; frames: FrameSequenceAsset };
  flavors: {
    title: string;
    intro: string;
    priceNote: string;
    priceFrom: string;
    add: string;
    customize: string;
    pick: string;
  };
  textures: { title: string; items: TextureNote[] };
  productIds: string[];
}

const credit = (author: string, url: string, source: Credit["source"] = "Unsplash"): Credit => ({
  author,
  source,
  url,
  license: source === "Pexels" ? "Licença Pexels" : "Licença Unsplash",
});

const sliceCredit = credit(
  "Rene Strgar",
  "https://www.pexels.com/video/irresistible-cheese-pull-pizza-delight-29543382/",
  "Pexels",
);

const cut = (src: ImageAsset["src"], by: Credit): ImageAsset => ({ src, alt: "", credit: by, cutout: true });

export const pizzaContent: PizzaContent = {
  label: "Demonstração · mesmo sistema, outro cardápio",
  stamp: "Mesmo sistema · outro cardápio · demonstração ·",
  title: "ATIÇA Forno",
  kicker: "A brasa mudou de endereço",
  intro:
    "A comanda, o cardápio e o pedido são os mesmos. Trocam as cores, as fotos e os sabores: é assim que o site vira o de uma pizzaria.",
  heroProductId: "pizza-margherita",
  orbit: [
    {
      id: "manjericao",
      angle: 318,
      size: 34,
      image: cut(manjericao, credit("dev s", "https://unsplash.com/photos/9QD_ECsPg1A")),
    },
    {
      id: "tomate",
      angle: 48,
      size: 24,
      image: cut(tomate, credit("Mockup Graphics", "https://unsplash.com/photos/KPOwqvdZ34o")),
    },
    {
      id: "mussarela",
      angle: 116,
      size: 27,
      image: cut(
        mussarela,
        credit("Nadin Sh", "https://www.pexels.com/photo/mozzarella-basilico-tomatoes-and-oil-olives-15254104/", "Pexels"),
      ),
    },
    {
      id: "cebola",
      angle: 188,
      size: 21,
      image: cut(cebola, credit("K8", "https://unsplash.com/photos/0_fkPHulv-M")),
    },
    {
      id: "tomatinhos",
      angle: 252,
      size: 34,
      image: cut(tomatinhos, credit("Mockup Graphics", "https://unsplash.com/photos/C4AQnyn59oU")),
    },
  ],
  slice: {
    title: "Puxa devagar.",
    text: "O queijo não quer soltar. Melhor assim.",
    hint: "Role para levantar a fatia",
    frames: {
      pattern: "/media/frames/pizza/fatia/f-{i}.webp",
      count: 84,
      pad: 3,
      width: 720,
      height: 1280,
      poster: { src: fatiaPoster, alt: "Fatia de margherita sendo puxada, com o queijo esticando", credit: sliceCredit },
      description: "Uma fatia de margherita é puxada da pizza inteira e o queijo estica em fios.",
      credit: sliceCredit,
    },
  },
  flavors: {
    title: "Troca o disco",
    intro: "Quatro sabores de exemplo. O cardápio é curto de propósito.",
    priceNote: "Preço ilustrativo",
    priceFrom: "a partir de",
    add: "Quero essa",
    customize: "Montar do seu jeito",
    pick: "Escolher sabor",
  },
  textures: {
    title: "De perto é que dá fome",
    items: [
      { id: "massa", label: "Massa", note: "Lisa, leve de farinha, pronta para abrir.", image: massa },
      { id: "borda", label: "Borda", note: "Estufa, pinta no fogo e estala na mordida.", image: borda },
    ],
  },
  productIds: ["pizza-margherita", "pizza-calabresa", "pizza-verde", "pizza-braseiro"],
};
