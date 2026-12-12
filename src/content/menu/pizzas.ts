/**
 * Pizzas (demonstração para pizzarias) — dono: S5.
 * category: "pizzas"; theme: "forno" ou "lenha".
 *
 * Sabores, preços e opções são ILUSTRATIVOS. Fotos provisórias de banco de imagens;
 * os ingredientes descrevem o que aparece na foto, sem afirmar procedência.
 */
import type { Addon, Credit, ImageAsset, OptionGroup, Product } from "../types";
import fotoMargherita from "@/assets/media/pizza/foto-margherita.jpg";
import fotoCalabresa from "@/assets/media/pizza/foto-calabresa.jpg";
import fotoVerde from "@/assets/media/pizza/foto-verde.jpg";
import fotoBraseiro from "@/assets/media/pizza/foto-braseiro.jpg";
import discoMargherita from "@/assets/media/pizza/pizza-margherita.webp";
import discoCalabresa from "@/assets/media/pizza/pizza-calabresa.webp";
import discoVerde from "@/assets/media/pizza/pizza-verde.webp";
import discoBraseiro from "@/assets/media/pizza/pizza-braseiro.webp";
import { borda, massa } from "../sections/pizza";

const unsplash = (author: string, id: string): Credit => ({
  author,
  source: "Unsplash",
  url: `https://unsplash.com/photos/${id}`,
  license: "Licença Unsplash",
});

function photos(name: string, photo: ImageAsset["src"], disc: ImageAsset["src"], alt: string, credit: Credit) {
  return {
    image: { src: photo, alt, credit } satisfies ImageAsset,
    cutout: { src: disc, alt: `Pizza ${name} vista de cima`, credit, cutout: true } satisfies ImageAsset,
  };
}

const tamanho: OptionGroup = {
  id: "tamanho",
  label: "Tamanho",
  type: "single",
  required: true,
  choices: [
    { id: "media", label: "Média · 6 fatias" },
    { id: "grande", label: "Grande · 8 fatias", priceDelta: 1400 },
    { id: "familia", label: "Família · 12 fatias", priceDelta: 2800 },
  ],
  defaultChoice: "media",
};

const bordaRecheada: OptionGroup = {
  id: "borda",
  label: "Borda",
  type: "single",
  required: true,
  choices: [
    { id: "tradicional", label: "Tradicional" },
    { id: "requeijao", label: "Recheada com requeijão", priceDelta: 900 },
    { id: "cheddar", label: "Recheada com cheddar", priceDelta: 900 },
  ],
  defaultChoice: "tradicional",
};

const adicionais: Addon[] = [
  { id: "mussarela-extra", label: "Muçarela extra", price: 800, max: 2 },
  { id: "burrata", label: "Burrata no centro", price: 1600, max: 1 },
  { id: "manjericao-extra", label: "Manjericão extra", price: 300, max: 1 },
  { id: "mel-picante", label: "Mel picante", price: 500, max: 2 },
];

const base = {
  category: "pizzas",
  optionGroups: [tamanho, bordaRecheada],
  addons: adicionais,
  gallery: [borda, massa],
  available: true,
} satisfies Partial<Product>;

export const pizzas: Product[] = [
  {
    ...base,
    id: "pizza-margherita",
    slug: "pizza-margherita",
    name: "Margherita da Casa",
    tagline: "Tomate, queijo e folha. Sem esconderijo.",
    description: "Molho de tomate, muçarela, tomate-cereja e manjericão sobre massa de borda alta.",
    ingredients: ["molho de tomate", "muçarela", "tomate-cereja", "manjericão"],
    highlights: ["Vegetariana", "Manjericão em folhas inteiras"],
    price: 5200,
    ...photos(
      "Margherita",
      fotoMargherita,
      discoMargherita,
      "Pizza margherita com tomate-cereja e folhas de manjericão sobre bancada escura enfarinhada",
      unsplash("Inna Gurina", "JspLKUauwSI"),
    ),
    theme: "forno",
    removable: ["tomate-cereja", "manjericão"],
    badges: ["vegetariana"],
  },
  {
    ...base,
    id: "pizza-calabresa",
    slug: "pizza-calabresa",
    name: "Calabresa de Fogo",
    tagline: "Rodelas até a borda.",
    description: "Molho de tomate, muçarela e calabresa fatiada que tosta nas pontas.",
    ingredients: ["molho de tomate", "muçarela", "calabresa fatiada"],
    highlights: ["Calabresa em cada pedaço", "Clássica de sexta à noite"],
    price: 5600,
    ...photos(
      "Calabresa de Fogo",
      fotoCalabresa,
      discoCalabresa,
      "Pizza de calabresa inteira sobre tábua de madeira clara",
      unsplash("David Foodphototasty", "xIqVfW8XUt4"),
    ),
    theme: "lenha",
    badges: ["mais pedida"],
  },
  {
    ...base,
    id: "pizza-verde",
    slug: "pizza-verde",
    name: "Horta no Forno",
    tagline: "Sai quente, ganha verde fresco.",
    description: "Molho de tomate, muçarela, pesto, rúcula e colheradas de queijo cremoso depois do forno.",
    ingredients: ["molho de tomate", "muçarela", "pesto", "rúcula", "queijo cremoso"],
    highlights: ["Vegetariana", "Rúcula entra depois do forno"],
    price: 6200,
    ...photos(
      "Horta no Forno",
      fotoVerde,
      discoVerde,
      "Pizza com rúcula e pedaços de queijo cremoso branco em prato de madeira escura",
      unsplash("Saundarya Srinivasan", "60nzTP7_hMQ"),
    ),
    theme: "forno",
    removable: ["rúcula", "pesto"],
    badges: ["vegetariana"],
  },
  {
    ...base,
    id: "pizza-braseiro",
    slug: "pizza-braseiro",
    name: "Braseiro",
    tagline: "A que junta a mesa inteira.",
    description: "Muçarela, calabresa, presunto, champignon, milho e anéis de cebola roxa.",
    ingredients: ["molho de tomate", "muçarela", "calabresa", "presunto", "champignon", "milho", "cebola roxa"],
    highlights: ["Para dividir", "Borda bem tostada"],
    price: 6400,
    ...photos(
      "Braseiro",
      fotoBraseiro,
      discoBraseiro,
      "Pizza com calabresa, champignon, milho e cebola roxa sobre mesa escura com tomates e pimentas",
      unsplash("Rusu Ciprian", "UpyfnDr6SPk"),
    ),
    theme: "lenha",
    removable: ["presunto", "champignon", "milho", "cebola roxa"],
  },
];
