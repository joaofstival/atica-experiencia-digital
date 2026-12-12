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
    { productId: "fritas-da-casa", x: 34, y: 75, w: 56, rotate: -6 },
    { productId: "aneis-de-cebola", x: 67, y: 55, w: 46, rotate: 5 },
    { productId: "shake-chocolate", x: 56, y: 27, w: 17, rotate: 3 },
    { productId: "fritas-cheddar-bacon", x: 80, y: 78, w: 28, rotate: -6 },
    { productId: "shake-morango", x: 80, y: 30, w: 21, rotate: 4 },
    { productId: "limonada-hortela", x: 27, y: 35, w: 37, rotate: -3 },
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
