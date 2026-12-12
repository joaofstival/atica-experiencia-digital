/**
 * Depoimentos FICTÍCIOS — dono: S5.
 * Sempre identificados como demonstração (carimbo visível em cada um).
 * Só primeiro nome e um número de pedido inventado.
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
  hint: string;
  /** dica no celular, onde o trilho é arrastado com o dedo */
  swipeHint: string;
  stamp: string;
  orderedBy: string;
  items: Testimonial[];
  /** último ticket do trilho: vira o botão do CTA */
  next: { title: string; text: string; label: string; href: string };
}

export const testimonials: TestimonialsContent = {
  title: "Trilho de comandas",
  notice: "Depoimentos fictícios, criados para demonstração.",
  hint: "Role e acompanhe a chapa despachar.",
  swipeHint: "Arraste o trilho para o lado.",
  stamp: "Depoimento fictício",
  orderedBy: "Pedido de",
  items: [
    { id: "marina", name: "Marina", order: "#0427 · O Atiça", text: "Pedi um. Devia ter pedido dois. A casquinha da carne estala." },
    { id: "rafa", name: "Rafa", order: "#0512 · Derrete", text: "Queijo até no cotovelo. Zero arrependimento, um guardanapo a menos." },
    { id: "lucia", name: "Lúcia", order: "#0388 · Margherita", text: "A borda veio tostada do jeito que eu gosto. Ninguém deixou no prato." },
    { id: "caio", name: "Caio", order: "#0603 · Fogo Alto", text: "Arde na medida. Terminei suando e já escolhendo o próximo." },
    { id: "bia", name: "Bia", order: "#0455 · Horta Bruta", text: "Vim desconfiada do vegetariano. Saí defendendo o cogumelo." },
    { id: "teo", name: "Téo", order: "#0719 · Calabresa de Fogo", text: "Chegou quente, com calabresa em todo pedaço. Sexta resolvida." },
  ],
  next: {
    title: "Próxima comanda: a sua",
    text: "A chapa já está quente.",
    label: "Fazer meu pedido",
    href: "#pedir",
  },
};
