/**
 * Montagem interativa — dono: S2.
 * Camadas de baixo para cima. `productId` liga o botão "Quero esse" ao cardápio.
 */
import type { ImageAsset } from "../types";

export interface BuildLayer {
  id: string;
  name: string;
  /** anotação de chef (curta) */
  note: string;
  image: ImageAsset | null;
  /** como a camada entra: "cai", "desenha", "prensa", "derrete", "profundidade" */
  entrance: string;
}

export interface BuildContent {
  title: string;
  intro: string;
  layers: BuildLayer[];
  productId: string;
}

export const build: BuildContent = {
  title: "Montagem",
  intro: "", // TODO(S2)
  layers: [], // TODO(S2)
  productId: "o-atica",
};
