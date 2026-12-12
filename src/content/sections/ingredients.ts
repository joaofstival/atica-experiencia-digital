/**
 * Ingredientes e qualidade — dono: S2.
 * Sem certificações, procedência ou dados reais inventados; marcar "dados ilustrativos".
 */
import type { ImageAsset, VideoAsset } from "../types";

export interface IngredientChapter {
  id: string;
  title: string;
  text: string;
  macro: ImageAsset | null;
  video?: VideoAsset;
  cutout?: ImageAsset;
  /** forma da máscara do capítulo: "circulo", "folha", "gota", "fatia"... */
  mask: string;
}

export interface IngredientsContent {
  title: string;
  intro: string;
  chapters: IngredientChapter[];
  disclaimer: string;
}

export const ingredients: IngredientsContent = {
  title: "O que vai dentro",
  intro: "", // TODO(S2)
  chapters: [], // TODO(S2)
  disclaimer: "Dados ilustrativos · marca fictícia",
};
