/**
 * Acompanhamentos — dono: S4.
 * Fotos provisórias de banco (Unsplash); preços demonstrativos, em centavos.
 */
import type { Addon, Credit, ImageAsset, Product } from "../types";
import fritas from "@/assets/media/sides/fritas-da-casa.jpg";
import fritasRecorte from "@/assets/media/sides/fritas-da-casa-recorte.webp";
import rustica from "@/assets/media/sides/batata-rustica.jpg";
import rusticaRecorte from "@/assets/media/sides/batata-rustica-recorte.webp";
import cheddar from "@/assets/media/sides/fritas-cheddar-bacon.jpg";
import cheddarRecorte from "@/assets/media/sides/fritas-cheddar-bacon-recorte.webp";
import aneis from "@/assets/media/sides/aneis-de-cebola.jpg";
import aneisRecorte from "@/assets/media/sides/aneis-de-cebola-recorte.webp";

const unsplash = (author: string, id: string): Credit => ({
  author,
  source: "Unsplash",
  url: `https://unsplash.com/photos/${id}`,
  license: "Licença Unsplash",
});

const pair = (
  photo: ImageAsset["src"],
  cutout: ImageAsset["src"],
  alt: string,
  credit: Credit,
): Pick<Product, "image" | "cutout"> => ({
  image: { src: photo, alt, credit },
  cutout: { src: cutout, alt, credit, cutout: true },
});

const molhos: Addon[] = [
  { id: "maionese-verde", label: "Maionese verde", price: 300, max: 2 },
  { id: "molho-da-casa", label: "Molho da casa", price: 300, max: 2 },
];

export const sides: Product[] = [
  {
    id: "fritas-da-casa",
    slug: "fritas-da-casa",
    category: "acompanhamentos",
    name: "Fritas da Casa",
    tagline: "Palito fino, casca que estala.",
    description: "Fritas em palito, com casca, saindo do óleo direto para a bandeja.",
    ingredients: ["batata", "sal"],
    highlights: ["Feitas na hora", "Vão bem com qualquer molho"],
    price: 1600,
    ...pair(fritas, fritasRecorte, "Pilha de batatas fritas em palito, douradas e com casca", unsplash("jojeongae", "oDzmUuZfntk")),
    optionGroups: [
      {
        id: "tamanho",
        label: "Tamanho",
        type: "single",
        required: true,
        choices: [
          { id: "individual", label: "Individual" },
          { id: "grande", label: "Para dividir", priceDelta: 800 },
        ],
        defaultChoice: "individual",
      },
    ],
    addons: molhos,
    available: true,
  },
  {
    id: "batata-rustica",
    slug: "batata-rustica",
    category: "acompanhamentos",
    name: "Batata Rústica",
    tagline: "Gomos grossos, miolo macio.",
    description: "Gomos de batata dourados, crocantes por fora e macios por dentro.",
    ingredients: ["batata", "páprica", "sal"],
    highlights: ["Corte em gomos", "Páprica por cima"],
    price: 1800,
    ...pair(rustica, rusticaRecorte, "Gomos de batata rústica dourados empilhados", unsplash("David Foodphototasty", "e-gk-qmy3Vg")),
    addons: molhos,
    available: true,
  },
  {
    id: "fritas-cheddar-bacon",
    slug: "fritas-cheddar-bacon",
    category: "acompanhamentos",
    name: "Fritas Cheddar & Bacon",
    tagline: "Para comer de garfo. Ou não.",
    description: "Fritas cobertas de cheddar cremoso, bacon picado e cebolinha.",
    ingredients: ["batata", "creme de cheddar", "bacon", "cebolinha"],
    highlights: ["Cheddar até o fundo", "Bacon crocante"],
    price: 2600,
    ...pair(cheddar, cheddarRecorte, "Tigela de fritas cobertas com cheddar cremoso, bacon e cebolinha", unsplash("Jonathan Borba", "I-cgCz5DUi4")),
    removable: ["bacon", "cebolinha"],
    badges: ["para dividir"],
    available: true,
  },
  {
    id: "aneis-de-cebola",
    slug: "aneis-de-cebola",
    category: "acompanhamentos",
    name: "Anéis de Cebola",
    tagline: "Empanados até a crosta cantar.",
    description: "Anéis de cebola empanados e fritos, com casca grossa e centro adocicado.",
    ingredients: ["cebola", "empanado", "sal"],
    highlights: ["Empanado grosso", "Sequinhos"],
    price: 2100,
    ...pair(aneis, aneisRecorte, "Anéis de cebola empanados em um prato escuro", unsplash("Raphael Dalagnol", "8_G6oGx674k")),
    addons: molhos,
    available: true,
  },
];
