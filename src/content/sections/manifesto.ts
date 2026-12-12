/**
 * A Casa (manifesto) — dono: S1.
 * Números são ilustrativos e devem aparecer marcados como tal.
 */
import type { Credit, ImageAsset } from "../types";
import chapa from "@/assets/media/manifesto/chapa.jpg";
import maos from "@/assets/media/manifesto/montagem-maos.jpg";
import fumaca from "@/assets/media/manifesto/fumaca.jpg";
import queijo from "@/assets/media/manifesto/queijo.jpg";

export interface ManifestoLine {
  /** palavras entre *asteriscos* terminam acesas em cheddar */
  text: string;
  /** "grito": display grande · "nota": Fraunces itálico */
  voice: "grito" | "nota";
}

export interface ManifestoPhoto {
  image: ImageAsset;
  note: string;
}

export interface ManifestoContent {
  kicker: string;
  /** manifesto em frases curtas, na ordem de leitura (4 blocos, um por foto) */
  lines: ManifestoLine[];
  photos: ManifestoPhoto[];
  stats: { value: number; suffix?: string; label: string }[];
  disclaimer: string;
}

const unsplash = (author: string, id: string): Credit => ({
  author,
  source: "Unsplash",
  url: `https://unsplash.com/photos/${id}`,
  license: "Licença Unsplash",
});

export const manifesto: ManifestoContent = {
  kicker: "A Casa",
  lines: [
    { voice: "grito", text: "A fome é uma *brasa.*" },
    { voice: "nota", text: "Começa pequena, num canto do dia, e vai pedindo espaço." },
    { voice: "grito", text: "Aqui a carne encontra a chapa e o *peso.*" },
    { voice: "nota", text: "A borda rendada vira *crosta,* a crosta vira sabor, o queijo cobre o resto." },
    { voice: "nota", text: "Sem pose, sem pinça, com guardanapo sobrando na mesa." },
    { voice: "grito", text: "A gente só *atiça.*" },
  ],
  photos: [
    {
      image: {
        src: chapa,
        alt: "Mão prensando um disco de carne na chapa com uma prensa de metal",
        credit: unsplash("Fábio Alves", "w-Y6dVIfbXE"),
      },
      note: "o peso faz o serviço",
    },
    {
      image: {
        src: maos,
        alt: "Mãos com luvas montando um hambúrguer sobre uma tábua branca",
        credit: unsplash("yousef samuil", "8_3i702_0yw"),
      },
      note: "montado na hora do pedido",
    },
    {
      image: {
        src: fumaca,
        alt: "Cortes de carne na grelha em brasa, com fumaça subindo",
        credit: unsplash("Iulia Buta", "8GNkoWJTchc"),
      },
      note: "fumaça é aviso",
    },
    {
      image: {
        src: queijo,
        alt: "Fatias de cheddar sobre dois discos de carne numa chapa escura",
        credit: unsplash("Leo_Visions", "zajPNQzwEHU"),
      },
      note: "queijo sem dó",
    },
  ],
  stats: [
    { value: 220, suffix: "°", label: "na chapa" },
    { value: 90, suffix: "s", label: "de smash" },
    { value: 2, label: "discos no Atiça" },
  ],
  disclaimer: "Dados ilustrativos · marca fictícia",
};
