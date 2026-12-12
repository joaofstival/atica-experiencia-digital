/**
 * Campanha editorial — dono: S1.
 */
import type { Credit, ImageAsset } from "../types";
import fome from "@/assets/media/campaign/fome.jpg";
import posterQueijo from "@/assets/media/campaign/poster-queijo.jpg";
import posterPilha from "@/assets/media/campaign/poster-pilha.jpg";
import posterAmarelo from "@/assets/media/campaign/poster-amarelo.jpg";

export interface CampaignContent {
  word: string;
  image: ImageAsset;
  posters: { image: ImageAsset; caption: string }[];
  marquee: string[];
  label: string;
}

const unsplash = (author: string, id: string): Credit => ({
  author,
  source: "Unsplash",
  url: `https://unsplash.com/photos/${id}`,
  license: "Licença Unsplash",
});

export const campaign: CampaignContent = {
  word: "FOME",
  image: {
    src: fome,
    alt: "Close de um hambúrguer com queijo, molhos escorrendo, picles, tomate e alface",
    credit: unsplash("engin akyurt", "CVhnTc6vgUk"),
  },
  posters: [
    {
      image: {
        src: posterQueijo,
        alt: "Mãos segurando um hambúrguer com queijo cheddar escorrendo",
        credit: unsplash("Anthony Espinosa", "X3Kpej45kZE"),
      },
      caption: "Pede guardanapo.",
    },
    {
      image: {
        src: posterPilha,
        alt: "Hambúrguer triplo com cheddar e cebola crispy sobre uma tábua",
        credit: unsplash("Fábio Alves", "MsoOSoH385I"),
      },
      caption: "Queijo sem dó.",
    },
    {
      image: {
        src: posterAmarelo,
        alt: "Hambúrguer com batatas fritas em fundo amarelo",
        credit: unsplash("Teo Do Rio", "9X9FkoOZZQA"),
      },
      caption: "Crosta é sabor.",
    },
  ],
  marquee: ["ATIÇA A FOME", "SMASH NA CHAPA", "QUEIJO SEM DÓ", "PEDE GUARDANAPO"],
  label: "Campanha demonstrativa",
};
