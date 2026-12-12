/**
 * Acompanha (outros produtos) — dono: S4.
 */
export interface TrayItem {
  productId: string;
  /** centro do item na bandeja, em % da largura e da altura */
  x: number;
  y: number;
  /** largura em % da bandeja */
  w: number;
  /** inclinação final em graus */
  rotate: number;
}

export interface SidesContent {
  title: string;
  kicker: string;
  intro: string;
  seal: string;
  /** itens que caem na bandeja, na ordem da queda */
  tray: TrayItem[];
  /** disposição alternativa para telas estreitas */
  trayMobile: TrayItem[];
  shelf: { title: string; hint: string; previous: string; next: string; add: string; cursorDrag: string; cursorAdd: string };
  productIds: string[];
  combo: { label: string; description: string; productIds: string[]; action: string } | null;
}

export const sidesContent: SidesContent = {
  title: "Acompanha",
  kicker: "Lanche sozinho é só começo",
  intro: "Frita que estala, anel de cebola, shake grosso. Deixa a bandeja pesar.",
  seal: "preços ilustrativos",
  tray: [
    { productId: "fritas-da-casa", x: 28, y: 73, w: 34, rotate: -6 },
    { productId: "aneis-de-cebola", x: 72, y: 74, w: 30, rotate: 4 },
    { productId: "shake-chocolate", x: 58, y: 33, w: 12, rotate: 3 },
    { productId: "fritas-cheddar-bacon", x: 82, y: 33, w: 17, rotate: -5 },
    { productId: "shake-morango", x: 43, y: 34, w: 14, rotate: -4 },
    { productId: "limonada-hortela", x: 18, y: 32, w: 22, rotate: 2 },
  ],
  trayMobile: [
    { productId: "fritas-da-casa", x: 36, y: 74, w: 64, rotate: -6 },
    { productId: "aneis-de-cebola", x: 67, y: 54, w: 54, rotate: 5 },
    { productId: "shake-chocolate", x: 58, y: 24, w: 22, rotate: 3 },
    { productId: "fritas-cheddar-bacon", x: 81, y: 79, w: 30, rotate: -6 },
    { productId: "shake-morango", x: 80, y: 27, w: 27, rotate: 4 },
    { productId: "limonada-hortela", x: 28, y: 34, w: 46, rotate: -3 },
  ],
  shelf: {
    title: "Na prateleira",
    hint: "Arraste e toque no + para pedir",
    previous: "Ver itens anteriores",
    next: "Ver mais itens",
    add: "Adicionar {name}",
    cursorDrag: "Arrasta",
    cursorAdd: "Pedir",
  },
  productIds: [
    "fritas-da-casa",
    "shake-chocolate",
    "aneis-de-cebola",
    "cola-com-gelo",
    "fritas-cheddar-bacon",
    "shake-morango",
    "batata-rustica",
    "limonada-hortela",
    "shake-baunilha",
  ],
  combo: {
    label: "Fecha a bandeja",
    description: "O Atiça, fritas e cola gelada. Um toque e os três vão para a comanda.",
    productIds: ["o-atica", "fritas-da-casa", "cola-com-gelo"],
    action: "Pedir os três · {price}",
  },
};
