/**
 * Bebidas — dono: S4.
 * Copos sem marca nas fotos (Unsplash, provisórias); preços demonstrativos, em centavos.
 */
import type { Addon, Credit, ImageAsset, OptionGroup, Product } from "../types";
import chocolate from "@/assets/media/sides/shake-chocolate.jpg";
import chocolateRecorte from "@/assets/media/sides/shake-chocolate-recorte.webp";
import morango from "@/assets/media/sides/shake-morango.jpg";
import morangoRecorte from "@/assets/media/sides/shake-morango-recorte.webp";
import baunilha from "@/assets/media/sides/shake-baunilha.jpg";
import baunilhaRecorte from "@/assets/media/sides/shake-baunilha-recorte.webp";
import limonada from "@/assets/media/sides/limonada-hortela.jpg";
import limonadaRecorte from "@/assets/media/sides/limonada-hortela-recorte.webp";
import cola from "@/assets/media/sides/cola-gelo.jpg";
import colaRecorte from "@/assets/media/sides/cola-gelo-recorte.webp";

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

const chantilly: Addon[] = [{ id: "chantilly-extra", label: "Chantilly extra", price: 300, max: 1 }];

const acucar: OptionGroup = {
  id: "acucar",
  label: "Açúcar",
  type: "single",
  required: true,
  choices: [
    { id: "com-acucar", label: "Com açúcar" },
    { id: "sem-acucar", label: "Sem açúcar" },
  ],
  defaultChoice: "com-acucar",
};

export const drinks: Product[] = [
  {
    id: "shake-chocolate",
    slug: "shake-chocolate",
    category: "bebidas",
    name: "Shake de Chocolate",
    tagline: "Grosso de entortar o canudo.",
    description: "Milkshake de chocolate com calda na parede do copo e chantilly.",
    ingredients: ["sorvete", "leite", "calda de chocolate", "chantilly"],
    highlights: ["Calda por dentro do copo"],
    price: 2200,
    ...pair(chocolate, chocolateRecorte, "Taça alta de milkshake de chocolate com calda, chantilly e canudo listrado", unsplash("Jonathan Borba", "7TeR1A1MUpM")),
    addons: chantilly,
    available: true,
  },
  {
    id: "shake-morango",
    slug: "shake-morango",
    category: "bebidas",
    name: "Shake de Morango",
    tagline: "Rosa, gelado e sem cerimônia.",
    description: "Milkshake de morango com fruta na borda.",
    ingredients: ["sorvete", "leite", "morango"],
    highlights: ["Com morango na borda"],
    price: 2200,
    ...pair(morango, morangoRecorte, "Copo de milkshake de morango com morangos na borda", unsplash("Sebastian Coman Photography", "rwBJaJdesGg")),
    addons: chantilly,
    available: true,
  },
  {
    id: "shake-baunilha",
    slug: "shake-baunilha",
    category: "bebidas",
    name: "Shake de Baunilha",
    tagline: "O clássico, sem enfeite demais.",
    description: "Milkshake de baunilha com chantilly e confeitos.",
    ingredients: ["sorvete", "leite", "baunilha", "chantilly"],
    highlights: ["Clássico da chapa"],
    price: 2000,
    ...pair(baunilha, baunilhaRecorte, "Taça de milkshake de baunilha com chantilly e canudo verde", unsplash("Louis Hansel", "OaGUHIjCdCs")),
    addons: chantilly,
    available: true,
  },
  {
    id: "limonada-hortela",
    slug: "limonada-hortela",
    category: "bebidas",
    name: "Limonada com Hortelã",
    tagline: "Para cortar a gordura boa.",
    description: "Limonada gelada com folhas de hortelã.",
    ingredients: ["limão", "água", "hortelã", "gelo"],
    highlights: ["Bem gelada"],
    price: 1200,
    ...pair(limonada, limonadaRecorte, "Copo de limonada com hortelã ao lado de limões cortados", unsplash("Francesca Hotchin", "p5EiqkBYIEE")),
    optionGroups: [acucar],
    available: true,
  },
  {
    id: "cola-com-gelo",
    slug: "cola-com-gelo",
    category: "bebidas",
    name: "Cola com Gelo",
    tagline: "Copo suando, gelo estalando.",
    description: "Refrigerante de cola servido no copo com bastante gelo.",
    ingredients: ["refrigerante de cola", "gelo"],
    highlights: ["Copo cheio de gelo"],
    price: 900,
    ...pair(cola, colaRecorte, "Copo de refrigerante de cola com gelo, coberto de gotas", unsplash("Qasim Malick", "i597Mg_WSPw")),
    available: true,
  },
];
