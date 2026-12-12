/**
 * Depoimentos FICTÍCIOS — dono: S5.
 * Sempre identificados como demonstração (carimbo visível em cada um).
 */
export interface Testimonial {
  id: string;
  name: string;
  text: string;
  order: string;
}

export interface TestimonialsContent {
  title: string;
  notice: string;
  items: Testimonial[];
}

export const testimonials: TestimonialsContent = {
  title: "Trilho de comandas",
  notice: "Depoimentos fictícios, criados para demonstração.",
  items: [], // TODO(S5)
};
