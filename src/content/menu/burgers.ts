/**
 * Burgers — dono: S3.
 *
 * Os 5 ids abaixo são CONTRATO: outras seções linkam para eles
 * (ex.: Hero e Montagem apontam para "o-atica"). Não renomeie os ids.
 * Receitas fictícias e preços demonstrativos (centavos). Fotos provisórias de banco
 * de imagens, escolhidas para combinar com cada receita.
 */
import type { Addon, Credit, ImageAsset, OptionGroup, Product } from "../types";
import { anchorBurger, anchorBurgerCutoutCrop } from "../shared-media";

import brasaNegra from "@/assets/media/burgers/brasa-negra.jpg";
import brasaNegraRecorte from "@/assets/media/burgers/brasa-negra-recorte.webp";
import derrete from "@/assets/media/burgers/derrete.jpg";
import derreteRecorte from "@/assets/media/burgers/derrete-recorte.webp";
import hortaBruta from "@/assets/media/burgers/horta-bruta.jpg";
import fogoAlto from "@/assets/media/burgers/fogo-alto.jpg";
import fogoAltoRecorte from "@/assets/media/burgers/fogo-alto-recorte.webp";
import aticaPao from "@/assets/media/burgers/macro-atica-pao.jpg";
import aticaQueijo from "@/assets/media/burgers/macro-atica-queijo.jpg";
import crosta from "@/assets/media/burgers/macro-crosta.jpg";
import cebola from "@/assets/media/burgers/macro-cebola.jpg";
import brasaGergelim from "@/assets/media/burgers/macro-brasa-gergelim.jpg";
import queijoMacro from "@/assets/media/burgers/macro-queijo.jpg";
import derreteGota from "@/assets/media/burgers/macro-derrete-gota.jpg";
import cogumelos from "@/assets/media/burgers/macro-cogumelos.jpg";
import hortaMiolo from "@/assets/media/burgers/macro-horta-miolo.jpg";
import jalapeno from "@/assets/media/burgers/macro-jalapeno.jpg";
import fogoCamadas from "@/assets/media/burgers/macro-fogo-camadas.jpg";

/* ---------------------------------------------------------------- créditos */

const unsplash = (author: string, id: string): Credit => ({
  author,
  source: "Unsplash",
  url: `https://unsplash.com/photos/${id}`,
  license: "Licença Unsplash",
});

const pexels = (author: string, slug: string): Credit => ({
  author,
  source: "Pexels",
  url: `https://www.pexels.com/photo/${slug}/`,
  license: "Licença Pexels",
});

const credits = {
  brasa: unsplash("David Foodphototasty", "X92WLoaQ1_o"),
  derrete: unsplash("Tá Focando", "S6bhxzVitB4"),
  horta: pexels("Ata Ebem", "person-holding-burger-on-white-surface-10560087"),
  fogo: pexels("Elements Interactive", "delicious-spicy-double-cheeseburger-on-orange-background-32177657"),
  crosta: unsplash("Susan Wilkinson", "9EAyA1lxE38"),
  cebola: unsplash("Kelsey Todd", "lBV0Nbj9qNI"),
  queijo: unsplash("Sonny Sixteen", "bfe1pQBN3og"),
  cogumelos: pexels("Lucas Pezeta", "a-pile-of-edible-mushrooms-10307852"),
  jalapeno: unsplash("Judith Browne", "PIp8cGIrTzU"),
};

const photo = (src: ImageAsset["src"], alt: string, credit: Credit | undefined, focal?: ImageAsset["focal"]): ImageAsset => ({
  src,
  alt,
  credit,
  focal,
});

const cut = (src: ImageAsset["src"], alt: string, credit: Credit): ImageAsset => ({ src, alt, credit, cutout: true });

/* ---------------------------------------------------------------- opções */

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

const adicionaisDaHorta: Addon[] = [
  { id: "cogumelos-extra", label: "Cogumelos na chapa", price: 800, max: 2 },
  { id: "cheddar-extra", label: "Cheddar extra", price: 500, max: 3 },
  { id: "cebola-crispy", label: "Cebola crispy", price: 400, max: 1 },
  { id: "maionese-verde-extra", label: "Maionese verde extra", price: 300, max: 2 },
];

/* ---------------------------------------------------------------- produtos */

export const burgers: Product[] = [
  {
    id: "o-atica",
    slug: "o-atica",
    category: "burgers",
    name: "O Atiça",
    tagline: "O smash que dá nome à casa.",
    description:
      "Dois smash prensados na chapa até a borda rendar, cheddar derretido, cebola na chapa, picles e molho da casa no pão com gergelim. Pede guardanapo.",
    ingredients: ["pão com gergelim", "2 smash", "cheddar", "cebola na chapa", "picles", "molho da casa"],
    highlights: ["Crosta de chapa quente", "Cheddar em dobro", "Molho da casa"],
    price: 4200,
    image: anchorBurger,
    cutout: anchorBurgerCutoutCrop,
    gallery: [
      photo(aticaQueijo, "Detalhe do cheddar escorrendo entre os smash d'O Atiça", anchorBurger.credit),
      photo(crosta, "Macro da borda rendada e dourada de um disco na chapa", credits.crosta),
      photo(aticaPao, "Detalhe do pão com gergelim brilhando", anchorBurger.credit),
    ],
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
      "Blend defumado, provolone maçaricado, bacon, cebola caramelizada e barbecue de rapadura no pão escuro com gergelim. Chega cheirando a fumaça.",
    ingredients: [
      "pão escuro com gergelim",
      "blend defumado",
      "provolone maçaricado",
      "bacon",
      "cebola caramelizada",
      "picles",
      "barbecue de rapadura",
    ],
    highlights: ["Provolone maçaricado", "Barbecue de rapadura", "Gosto de fumaça"],
    price: 4800,
    image: photo(brasaNegra, "Hambúrguer de pão preto com gergelim, bacon, queijo e picles sobre fundo preto", credits.brasa, { x: 0.5, y: 0.45 }),
    cutout: cut(brasaNegraRecorte, "Brasa Negra recortado: pão preto com gergelim, bacon e queijo", credits.brasa),
    gallery: [
      photo(brasaGergelim, "Detalhe do pão escuro coberto de gergelim e do bacon", credits.brasa),
      photo(cebola, "Cebola caramelizando na frigideira com uma colher de pau", credits.cebola),
    ],
    presentation: "fumaca",
    theme: "carvao",
    optionGroups: [pontoDaCarne],
    addons: adicionaisDaCasa,
    removable: ["bacon", "cebola caramelizada", "picles"],
    available: true,
  },
  {
    id: "derrete",
    slug: "derrete",
    category: "burgers",
    name: "Derrete",
    tagline: "Queijo sem dó.",
    description:
      "Dois smash, quatro fatias de cheddar, creme de cheddar e bacon no brioche com gergelim preto. Escorre antes de chegar à mesa.",
    ingredients: ["brioche com gergelim", "2 smash", "4 fatias de cheddar", "creme de cheddar", "bacon"],
    highlights: ["Quatro fatias de cheddar", "Creme de cheddar", "Bacon crocante"],
    price: 4600,
    image: photo(derrete, "Hambúrguer com muito queijo cheddar escorrendo e bacon sobre tábua, fundo preto", credits.derrete, { x: 0.5, y: 0.52 }),
    cutout: cut(derreteRecorte, "Derrete recortado: cheddar escorrendo sobre o smash com bacon", credits.derrete),
    gallery: [
      photo(derreteGota, "Macro do cheddar derretido escorrendo sobre a carne", credits.derrete),
      photo(queijoMacro, "Macro de queijo dourado derretendo em camadas", credits.queijo),
    ],
    presentation: "gota",
    theme: "cheddar",
    optionGroups: [pontoDaCarne],
    addons: adicionaisDaCasa,
    removable: ["bacon"],
    available: true,
  },
  {
    id: "horta-bruta",
    slug: "horta-bruta",
    category: "burgers",
    name: "Horta Bruta",
    tagline: "Vegetariano com atitude.",
    description:
      "Burger de cogumelos na chapa, rúcula, tomate assado e maionese verde no pão tostado. Sem carne e sem pedir desculpa.",
    ingredients: ["pão com gergelim", "burger de cogumelos", "rúcula", "tomate assado", "maionese verde"],
    highlights: ["Vegetariano", "Cogumelos na chapa", "Maionese verde da casa"],
    price: 4100,
    image: photo(hortaBruta, "Mãos fechando um hambúrguer recheado de cogumelos na chapa", credits.horta, { x: 0.5, y: 0.55 }),
    gallery: [
      photo(cogumelos, "Cogumelos inteiros e fatiados empilhados sobre tábua", credits.cogumelos),
      photo(hortaMiolo, "Detalhe do recheio de cogumelos dourados no pão tostado", credits.horta),
    ],
    presentation: "explosao",
    theme: "picles",
    addons: adicionaisDaHorta,
    removable: ["rúcula", "tomate assado", "maionese verde"],
    badges: ["vegetariano"],
    available: true,
  },
  {
    id: "fogo-alto",
    slug: "fogo-alto",
    category: "burgers",
    name: "Fogo Alto",
    tagline: "Para quem pede mais calor.",
    description:
      "Smash duplo, pepper jack, jalapeño, cebola roxa, alface, maionese de chipotle e cebola crispy. Arde na medida e pede outro gole.",
    ingredients: [
      "pão com gergelim",
      "2 smash",
      "pepper jack",
      "jalapeño",
      "cebola roxa",
      "alface",
      "maionese de chipotle",
      "cebola crispy",
    ],
    highlights: ["Ardência alta", "Jalapeño fatiado", "Maionese de chipotle"],
    price: 4500,
    image: photo(fogoAlto, "Hambúrguer duplo com jalapeño, queijo, alface e cebola roxa em fundo laranja", credits.fogo),
    cutout: cut(fogoAltoRecorte, "Fogo Alto recortado: smash duplo com jalapeño e cebola roxa", credits.fogo),
    gallery: [
      photo(fogoCamadas, "Detalhe do jalapeño, queijo e carne tostada", credits.fogo),
      photo(jalapeno, "Rodelas de jalapeño verde fatiado, com sementes", credits.jalapeno),
    ],
    presentation: "calor",
    theme: "brasa",
    optionGroups: [pontoDaCarne],
    addons: adicionaisDaCasa,
    removable: ["jalapeño", "cebola roxa", "cebola crispy"],
    badges: ["picante"],
    available: true,
  },
];
