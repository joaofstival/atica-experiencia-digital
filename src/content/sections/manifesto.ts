/**
 * A Casa (manifesto) — dono: S1.
 * Números são ilustrativos e devem aparecer marcados como tal.
 */
import type { ImageAsset } from "../types";

export interface ManifestoContent {
  kicker: string;
  /** manifesto em frases curtas; cada frase pode ser animada separadamente */
  lines: string[];
  photos: ImageAsset[];
  stats: { value: number; suffix?: string; label: string }[];
  disclaimer: string;
}

export const manifesto: ManifestoContent = {
  kicker: "A Casa",
  lines: ["A fome é uma brasa.", "A gente só atiça."], // TODO(S1)
  photos: [], // TODO(S1)
  stats: [], // TODO(S1)
  disclaimer: "Dados ilustrativos · marca fictícia",
};
