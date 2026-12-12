/**
 * Montagem interativa — dono: S2.
 * Camadas de baixo para cima. `productId` liga o botão "Quero esse" ao cardápio.
 *
 * As camadas vêm de uma única foto "explodida" (Unsplash), recortada por faixas.
 * `box` é a posição de cada recorte em px da foto original; `stack` é quanto a camada
 * desce (px da foto) para encaixar no lanche montado. Trocar de cliente = trocar os
 * recortes e estes números.
 */
import type { Credit, ImageAsset } from "../types";
import base from "@/assets/media/build/camada-base.webp";
import carne from "@/assets/media/build/camada-carne.webp";
import queijo from "@/assets/media/build/camada-queijo.webp";
import tomate from "@/assets/media/build/camada-tomate.webp";
import topo from "@/assets/media/build/camada-topo.webp";
import verdes from "@/assets/media/build/camada-verdes.webp";

export const buildPhotoCredit: Credit = {
  author: "Ric Matkowski",
  source: "Unsplash",
  url: "https://unsplash.com/photos/T8SD7bwyxHU",
  license: "Licença Unsplash",
};

const layer = (src: ImageAsset["src"], alt: string): ImageAsset => ({
  src,
  alt,
  cutout: true,
  credit: buildPhotoCredit,
});

export type BuildEntrance = "cai" | "desenha" | "prensa" | "derrete" | "profundidade" | "comprime";

export interface BuildPiece {
  id: string;
  image: ImageAsset;
  box: { x: number; y: number; w: number; h: number };
  stack: number;
}

export interface BuildStep {
  id: string;
  name: string;
  /** anotação de chef (curta) */
  note: string;
  entrance: BuildEntrance;
  /** lado e altura (% do palco) da anotação no desktop */
  side: "left" | "right";
  top: number;
}

export interface BuildContent {
  title: string;
  intro: string;
  /** região da foto usada como palco (px) */
  stage: { x: number; y: number; w: number; h: number };
  /** quanto o conjunto sobe (% do palco) para o lanche montado ficar centrado */
  assembledShift: number;
  /** na ordem de empilhamento, de baixo para cima */
  pieces: BuildPiece[];
  steps: BuildStep[];
  productId: string;
  labels: { explode: string; assemble: string; order: string; priceNote: string; seal: string; hint: string };
}

export const build: BuildContent = {
  title: "Montagem",
  intro: "Seis movimentos. A ordem importa tanto quanto a chapa.",
  stage: { x: 700, y: 360, w: 1020, h: 1860 },
  assembledShift: -16,
  pieces: [
    { id: "base", image: layer(base, "Pão de baixo tostado com folha de alface"), box: { x: 763, y: 1725, w: 946, h: 486 }, stack: 0 },
    { id: "carne", image: layer(carne, "Disco de carne grelhado com molho"), box: { x: 804, y: 1486, w: 839, h: 325 }, stack: 70 },
    { id: "queijo", image: layer(queijo, "Fatia de queijo amarelo"), box: { x: 809, y: 1324, w: 888, h: 301 }, stack: 190 },
    { id: "tomate", image: layer(tomate, "Rodelas de tomate e pimenta"), box: { x: 835, y: 1121, w: 789, h: 470 }, stack: 240 },
    { id: "verdes", image: layer(verdes, "Anéis de cebola e alface"), box: { x: 718, y: 601, w: 962, h: 634 }, stack: 420 },
    { id: "topo", image: layer(topo, "Pão de cima com gergelim"), box: { x: 715, y: 376, w: 869, h: 565 }, stack: 590 },
  ],
  steps: [
    { id: "pao", name: "Pão de baixo", note: "Vai à chapa antes. Dourado, ele segura o molho.", entrance: "cai", side: "left", top: 75 },
    { id: "molho", name: "Molho", note: "Um risco generoso, de ponta a ponta.", entrance: "desenha", side: "right", top: 65 },
    { id: "carne", name: "Carne", note: "A bola vira disco. Prensa uma vez, e só.", entrance: "prensa", side: "left", top: 54 },
    { id: "queijo", name: "Queijo", note: "Entra ainda na chapa. Queijo sem dó.", entrance: "derrete", side: "right", top: 44 },
    { id: "vegetais", name: "Vegetais", note: "Tomate, cebola, pimenta e folha: o fresco acorda o quente.", entrance: "profundidade", side: "left", top: 32 },
    { id: "topo", name: "Pão de cima", note: "Tampa, aperta de leve e serve. Pede guardanapo.", entrance: "comprime", side: "right", top: 22 },
  ],
  productId: "o-atica",
  labels: {
    explode: "Explodir",
    assemble: "Montar",
    order: "Quero esse",
    priceNote: "preço ilustrativo",
    seal: "Montagem ilustrativa · marca fictícia",
    hint: "Role para montar",
  },
};
