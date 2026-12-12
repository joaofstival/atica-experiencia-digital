/**
 * Campanha editorial — dono: S1.
 */
import type { ImageAsset } from "../types";

export interface CampaignContent {
  word: string;
  image: ImageAsset | null;
  posters: { image: ImageAsset; caption: string }[];
  marquee: string[];
  label: string;
}

export const campaign: CampaignContent = {
  word: "FOME",
  image: null, // TODO(S1)
  posters: [], // TODO(S1)
  marquee: ["ATIÇA A FOME", "SMASH NA CHAPA", "QUEIJO SEM DÓ", "PEDE GUARDANAPO"],
  label: "Campanha demonstrativa",
};
