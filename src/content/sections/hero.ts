/**
 * Hero e intro — dono: S1.
 * Textos em PT-BR, voz da marca (docs/ART-DIRECTION.md).
 */
import type { Credit, ImageAsset } from "../types";
import { anchorBurger, anchorBurgerCutout } from "../shared-media";
import tomate from "@/assets/media/hero/tomate.webp";
import alface from "@/assets/media/hero/alface.webp";
import pepino from "@/assets/media/hero/pepino.webp";
import cebolaRoxa from "@/assets/media/hero/cebola-roxa.webp";
import aneisCebola from "@/assets/media/hero/aneis-cebola.webp";
import crosta from "@/assets/media/hero/crosta.jpg";

export interface HeroContent {
  eyebrow: string;
  title: string;
  tagline: string;
  /** foto-âncora e recorte alinhado (para o texto ficar entre o fundo e o lanche) */
  image: ImageAsset;
  cutout: ImageAsset;
  /** ponto do lanche (0–1 na foto) em que a câmera mergulha na saída */
  dive: { x: number; y: number };
  /** ingredientes recortados que flutuam em camadas de parallax (até 5 posições) */
  floating: ImageAsset[];
  /** macro de crosta: fim do mergulho e fundo do começo do manifesto */
  crust: ImageAsset;
  cta: { label: string; productId: string };
  /** rótulo do convite para rolar */
  scrollHint: string;
}

const unsplash = (author: string, id: string): Credit => ({
  author,
  source: "Unsplash",
  url: `https://unsplash.com/photos/${id}`,
  license: "Licença Unsplash",
});

export const hero: HeroContent = {
  eyebrow: "Nº 01 · smash na chapa",
  title: "ATIÇA",
  tagline: "A fome é uma brasa. A gente só atiça.",
  image: anchorBurger,
  cutout: anchorBurgerCutout,
  dive: { x: 0.44, y: 0.55 },
  floating: [
    { src: tomate, alt: "", cutout: true, credit: unsplash("Mockup Graphics", "sgmS2e95QO0") },
    { src: cebolaRoxa, alt: "", cutout: true, credit: unsplash("K8", "0_fkPHulv-M") },
    { src: alface, alt: "", cutout: true, credit: unsplash("Gabriel Mihalcea", "5MU_4hPl67Y") },
    { src: pepino, alt: "", cutout: true, credit: unsplash("Markus Winkler", "L8GbxVUQ-f0") },
    { src: aneisCebola, alt: "", cutout: true, credit: unsplash("Mockup Graphics", "pleChDr5d4w") },
  ],
  crust: {
    src: crosta,
    alt: "Macro da crosta escura e brilhante de uma carne selada",
    credit: unsplash("Dima Solomin", "2xTuJ7fY-zE"),
  },
  cta: { label: "Pedir O Atiça", productId: "o-atica" },
  scrollHint: "Role para chegar na crosta",
};
