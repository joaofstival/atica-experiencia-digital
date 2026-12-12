/**
 * Mídias compartilhadas entre sessões (Fase 0 — não editar nas sessões).
 *
 * Foto-âncora: o hambúrguer-assinatura "O Atiça". Usada no Hero (S1), na
 * Montagem (S2, referência de lanche montado) e na vitrine (S3, produto 01).
 */
import type { Credit, ImageAsset } from "./types";
import burgerAtica from "@/assets/media/shared/burger-atica.jpg";
import burgerAticaCutout from "@/assets/media/shared/burger-atica-cutout.webp";
import burgerAticaCutoutCrop from "@/assets/media/shared/burger-atica-cutout-crop.webp";

const anchorCredit: Credit = {
  author: "amirali mirhashemian",
  source: "Unsplash",
  url: "https://unsplash.com/photos/jh5XyK4Rr3Y",
  license: "Licença Unsplash",
};

/** Foto original (2400×1708): fundo azul-acinzentado escuro, lanche sobre tábua. */
export const anchorBurger: ImageAsset = {
  src: burgerAtica,
  alt: "Cheeseburger duplo com cheddar derretendo, cebola na chapa, picles e molho escorrendo, em pão com gergelim",
  credit: anchorCredit,
  focal: { x: 0.52, y: 0.5 },
};

/** Recorte alinhado à foto original (mesmas dimensões, fundo transparente) — para profundidade (texto entre fundo e lanche). */
export const anchorBurgerCutout: ImageAsset = {
  src: burgerAticaCutout,
  alt: "",
  credit: anchorCredit,
  cutout: true,
};

/** Recorte justo no contorno do lanche (1614×1158) — para composições livres. */
export const anchorBurgerCutoutCrop: ImageAsset = {
  src: burgerAticaCutoutCrop,
  alt: "Cheeseburger duplo O Atiça, recortado",
  credit: anchorCredit,
  cutout: true,
};
