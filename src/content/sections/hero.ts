/**
 * Hero e intro — dono: S1.
 * Defina aqui os tipos da seção. Textos em PT-BR, voz da marca (docs/ART-DIRECTION.md).
 */
import type { ImageAsset } from "../types";
import { anchorBurger, anchorBurgerCutout } from "../shared-media";

export interface HeroContent {
  eyebrow: string;
  title: string;
  tagline: string;
  /** foto-âncora e recorte alinhado (para o texto ficar entre o fundo e o lanche) */
  image: ImageAsset;
  cutout: ImageAsset;
  /** ingredientes recortados que flutuam em camadas de parallax */
  floating: ImageAsset[];
  cta: { label: string; productId: string };
}

export const hero: HeroContent = {
  eyebrow: "Nº 01 · smash na chapa",
  title: "ATIÇA",
  tagline: "A fome é uma brasa. A gente só atiça.",
  image: anchorBurger,
  cutout: anchorBurgerCutout,
  floating: [], // TODO(S1)
  cta: { label: "Pedir O Atiça", productId: "o-atica" },
};
