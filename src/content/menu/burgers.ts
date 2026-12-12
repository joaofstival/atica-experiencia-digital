/**
 * Burgers — dono: S3.
 *
 * Os 5 ids abaixo são CONTRATO: outras seções linkam para eles
 * (ex.: Hero e Montagem apontam para "o-atica"). Não renomeie os ids.
 * S3 completa imagens próprias, galeria, recortes, opções e textos.
 * Preços são demonstrativos (centavos).
 */
import type { Addon, OptionGroup, Product } from "../types";
import { anchorBurger, anchorBurgerCutoutCrop } from "../shared-media";

const pontoDaCarne: OptionGroup = {
  id: "ponto",
  label: "Ponto da carne",
  type: "single",
  required: true,
  choices: [
    { id: "ao-ponto", label: "Ao ponto" },
    { id: "bem-passado", label: "Bem passado" },
  ],
  defaultChoice: "ao-ponto",
};

const adicionaisDaCasa: Addon[] = [
  { id: "bacon", label: "Bacon crocante", price: 700, max: 2 },
  { id: "cheddar-extra", label: "Cheddar extra", price: 500, max: 3 },
  { id: "carne-extra", label: "Smash extra", price: 1200, max: 2 },
  { id: "cebola-crispy", label: "Cebola crispy", price: 400, max: 1 },
  { id: "molho-extra", label: "Molho da casa extra", price: 300, max: 2 },
];

export const burgers: Product[] = [
  {
    id: "o-atica",
    slug: "o-atica",
    category: "burgers",
    name: "O Atiça",
    tagline: "O smash que dá nome à casa.",
    description:
      "Dois smash prensados na chapa até a crosta, cheddar derretido, cebola na chapa, picles e molho da casa no pão com gergelim.",
    ingredients: ["pão com gergelim", "2 smash", "cheddar", "cebola na chapa", "picles", "molho da casa"],
    highlights: ["Crosta de chapa quente", "Cheddar em dobro", "Molho da casa"],
    price: 4200,
    image: anchorBurger,
    cutout: anchorBurgerCutoutCrop,
    presentation: "smash",
    theme: "cheddar",
    optionGroups: [pontoDaCarne],
    addons: adicionaisDaCasa,
    removable: ["cebola na chapa", "picles", "molho da casa"],
    badges: ["mais pedido"],
    available: true,
  },
  {
    id: "brasa-negra",
    slug: "brasa-negra",
    category: "burgers",
    name: "Brasa Negra",
    tagline: "Defumado, escuro, sem pressa.",
    description:
      "Blend defumado, provolone maçaricado, cebola caramelizada, barbecue de rapadura e pão australiano.",
    ingredients: ["pão australiano", "blend defumado", "provolone maçaricado", "cebola caramelizada", "barbecue de rapadura"],
    highlights: ["Provolone maçaricado", "Barbecue de rapadura"],
    price: 4800,
    image: anchorBurger, // TODO(S3): foto própria (cena escura, fumaça)
    presentation: "fumaca",
    theme: "carvao",
    optionGroups: [pontoDaCarne],
    addons: adicionaisDaCasa,
    removable: ["cebola caramelizada"],
    available: true,
  },
  {
    id: "derrete",
    slug: "derrete",
    category: "burgers",
    name: "Derrete",
    tagline: "Queijo sem dó.",
    description: "Dois smash, quatro fatias de cheddar e creme de cheddar escorrendo no pão brioche.",
    ingredients: ["pão brioche", "2 smash", "4 fatias de cheddar", "creme de cheddar"],
    highlights: ["Quatro fatias de cheddar", "Creme de cheddar"],
    price: 4600,
    image: anchorBurger, // TODO(S3): foto própria (queijo escorrendo)
    presentation: "gota",
    theme: "cheddar",
    optionGroups: [pontoDaCarne],
    addons: adicionaisDaCasa,
    available: true,
  },
  {
    id: "horta-bruta",
    slug: "horta-bruta",
    category: "burgers",
    name: "Horta Bruta",
    tagline: "Vegetariano com atitude.",
    description: "Burger de cogumelos, rúcula, tomate assado e maionese verde no pão com gergelim.",
    ingredients: ["pão com gergelim", "burger de cogumelos", "rúcula", "tomate assado", "maionese verde"],
    highlights: ["Vegetariano", "Maionese verde da casa"],
    price: 4100,
    image: anchorBurger, // TODO(S3): foto própria (vegetais frescos)
    presentation: "explosao",
    theme: "picles",
    addons: adicionaisDaCasa.filter((a) => a.id !== "bacon" && a.id !== "carne-extra"),
    removable: ["rúcula", "tomate assado"],
    badges: ["vegetariano"],
    available: true,
  },
  {
    id: "fogo-alto",
    slug: "fogo-alto",
    category: "burgers",
    name: "Fogo Alto",
    tagline: "Para quem pede mais calor.",
    description: "Smash duplo, pepper jack, jalapeño, maionese de chipotle e cebola crispy.",
    ingredients: ["pão brioche", "2 smash", "pepper jack", "jalapeño", "maionese de chipotle", "cebola crispy"],
    highlights: ["Ardência alta", "Maionese de chipotle"],
    price: 4500,
    image: anchorBurger, // TODO(S3): foto própria (pimentas)
    presentation: "calor",
    theme: "brasa",
    optionGroups: [pontoDaCarne],
    addons: adicionaisDaCasa,
    removable: ["jalapeño", "cebola crispy"],
    badges: ["picante"],
    available: true,
  },
];
