/**
 * Ingredientes e qualidade — dono: S2.
 * Sem certificações, procedência ou dados reais inventados; marcar "dados ilustrativos".
 */
import type { Credit, ImageAsset, VideoAsset } from "../types";
import paoFoto from "@/assets/media/ingredients/pao.jpg";
import carneFoto from "@/assets/media/ingredients/carne.jpg";
import queijoFoto from "@/assets/media/ingredients/queijo.jpg";
import hortaFoto from "@/assets/media/ingredients/horta.jpg";
import { anchorBurgerCutoutCrop } from "../shared-media";
import { build } from "./build";

const unsplash = (author: string, id: string): Credit => ({
  author,
  source: "Unsplash",
  url: `https://unsplash.com/photos/${id}`,
  license: "Licença Unsplash",
});

const pexels = (author: string, slug: string): Credit => ({
  author,
  source: "Pexels",
  url: `https://www.pexels.com/video/${slug}/`,
  license: "Licença Pexels",
});

const clip = (name: string, description: string, credit: Credit): VideoAsset => ({
  src: `/media/video/ingredients/${name}.mp4`,
  poster: { src: `/media/video/ingredients/${name}-poster.jpg`, alt: description, credit },
  description,
  credit,
});

/** Formato da máscara do capítulo (desenhado em sections/ingredients/Masks.tsx). */
export type MaskShape = "cupula" | "disco" | "fatia" | "gota" | "folha";

export interface IngredientChapter {
  id: string;
  title: string;
  text: string;
  macro?: ImageAsset;
  video?: VideoAsset;
  mask: MaskShape;
}

/** Peça que sai voando da foto do lanche. Posições em % da tela (centro da peça). */
export interface Flyer {
  id: string;
  image: ImageAsset;
  desktop: { x: number; y: number; w: number };
  mobile: { x: number; y: number; w: number };
  /** giro inicial e sentido da curva */
  spin: number;
  bend: number;
}

export interface IngredientsContent {
  title: string;
  intro: string;
  hero: ImageAsset;
  flyers: Flyer[];
  chapters: IngredientChapter[];
  cut: { label: string; title: string; text: string; image: ImageAsset };
  disclaimer: string;
}

const piece = (id: string) => build.pieces.find((p) => p.id === id)!.image;

const carneImage: ImageAsset = {
  src: carneFoto,
  alt: "Discos de carne sobre a grelha com o fogo alto por baixo",
  credit: unsplash("Joshua Kantarges", "wO4CyWnIzz4"),
  focal: { x: 0.55, y: 0.6 },
};

export const ingredients: IngredientsContent = {
  title: "O que vai dentro",
  intro: "Pouca coisa. Cada uma fazendo barulho do seu jeito.",
  hero: anchorBurgerCutoutCrop,
  flyers: [
    { id: "topo", image: piece("topo"), desktop: { x: 24, y: 24, w: 17 }, mobile: { x: 26, y: 24, w: 38 }, spin: -70, bend: 1 },
    { id: "verdes", image: piece("verdes"), desktop: { x: 79, y: 23, w: 19 }, mobile: { x: 76, y: 30, w: 40 }, spin: 60, bend: -1 },
    { id: "tomate", image: piece("tomate"), desktop: { x: 13, y: 62, w: 15 }, mobile: { x: 18, y: 68, w: 34 }, spin: -110, bend: -1 },
    { id: "queijo", image: piece("queijo"), desktop: { x: 86, y: 63, w: 18 }, mobile: { x: 80, y: 72, w: 38 }, spin: 90, bend: 1 },
    { id: "carne", image: piece("carne"), desktop: { x: 34, y: 83, w: 16 }, mobile: { x: 44, y: 82, w: 36 }, spin: 45, bend: 1 },
  ],
  chapters: [
    {
      id: "pao",
      title: "Pão",
      text: "Casca fina, miolo que cede na mordida. Gergelim que gruda no dedo.",
      macro: {
        src: paoFoto,
        alt: "Hambúrguer em pão com gergelim sobre papel amassado",
        credit: unsplash("Ahmad Iftekhar", "pQWcpOH4KzM"),
      },
      video: clip("pao", "Pão com gergelim dourado sobre a tábua", pexels("Ron Lach", "close-up-of-a-bun-with-sesame-seeds-8862078")),
      mask: "cupula",
    },
    {
      id: "carne",
      title: "Carne",
      text: "Fogo embaixo, chiado em cima. A borda fica rendada e estala.",
      macro: carneImage,
      video: clip(
        "carne",
        "Dois discos de carne soltando fumaça na grelha",
        pexels("Kuiyibo Campos", "two-hamburgers-are-being-cooked-on-a-grill-27730825"),
      ),
      mask: "disco",
    },
    {
      id: "queijo",
      title: "Queijo",
      text: "Amolece, escorre, abraça a carne. Se pingar no papel, melhor.",
      macro: {
        src: queijoFoto,
        alt: "Hambúrguer de perto com queijo derretido e molho escorrendo",
        credit: unsplash("engin akyurt", "CVhnTc6vgUk"),
        focal: { x: 0.5, y: 0.08 },
      },
      mask: "fatia",
    },
    {
      id: "molhos",
      title: "Molhos",
      text: "Cremoso, um tanto ácido, um tanto ardido. Vai até a beirada.",
      video: clip(
        "molhos",
        "Molho amarelo sendo aplicado sobre a carne na chapa",
        pexels("Ozan Çelik", "chef-prepares-juicy-cheeseburger-on-grill-34697259"),
      ),
      mask: "gota",
    },
    {
      id: "horta",
      title: "Horta",
      text: "Folha gelada, tomate firme, cebola que estala. O respiro da mordida.",
      macro: {
        src: hortaFoto,
        alt: "Alface, tomates fatiados e cebolinhas sobre tábua escura",
        credit: unsplash("Maria Ionova", "WtHS8h8ls78"),
      },
      video: clip("horta", "Alface sendo lavada em água corrente", pexels("ArtHouse Studio", "washing-lettuces-with-tap-water-7204589")),
      mask: "folha",
    },
  ],
  cut: {
    label: "Corta",
    title: "A chapa já está quente.",
    text: "Agora é com o fogo.",
    image: { ...carneImage, alt: "" },
  },
  disclaimer: "Composição e textos ilustrativos · marca fictícia",
};
