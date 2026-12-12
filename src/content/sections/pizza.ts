/**
 * ATIÇA Forno (demonstração para pizzarias) — dono: S5.
 */
import type { FrameSequenceAsset, ImageAsset } from "../types";

export interface PizzaContent {
  label: string;
  title: string;
  intro: string;
  hero: ImageAsset | null;
  slice: { image: ImageAsset | null; frames?: FrameSequenceAsset };
  orbit: ImageAsset[];
  crust: ImageAsset | null;
  productIds: string[];
}

export const pizzaContent: PizzaContent = {
  label: "Demonstração · mesmo sistema, outro cardápio",
  title: "ATIÇA Forno",
  intro: "", // TODO(S5)
  hero: null,
  slice: { image: null },
  orbit: [],
  crust: null,
  productIds: [], // TODO(S5)
};
