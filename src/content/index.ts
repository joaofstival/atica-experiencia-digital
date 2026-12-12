/**
 * Todo o conteúdo do site num só objeto (Fase 0).
 * Usado, por exemplo, para listar os créditos de todas as mídias em /creditos.
 */
import { brand } from "./brand";
import { sections } from "./sections";
import { categories, products } from "./menu";
import { hero } from "./sections/hero";
import { manifesto } from "./sections/manifesto";
import { campaign } from "./sections/campaign";
import { build } from "./sections/build";
import { ingredients } from "./sections/ingredients";
import { processContent } from "./sections/process";
import { showcase } from "./sections/showcase";
import { sidesContent } from "./sections/sides";
import { checkout } from "./sections/checkout";
import { pizzaContent } from "./sections/pizza";
import { testimonials } from "./sections/testimonials";
import { cta } from "./sections/cta";

export const siteContent = {
  brand,
  sections,
  categories,
  products,
  hero,
  manifesto,
  campaign,
  build,
  ingredients,
  processContent,
  showcase,
  sidesContent,
  checkout,
  pizzaContent,
  testimonials,
  cta,
};

export type SiteContent = typeof siteContent;
