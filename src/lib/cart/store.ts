"use client";
/**
 * Comanda (carrinho) — estado global com Zustand, salvo no localStorage.
 * Dono após a Fase 0: S4 (pode estender, sem quebrar a API pública abaixo).
 *
 * Para adicionar um item a partir de qualquer seção, prefira o hook
 * `useAddToCart()` (components/cart/useAddToCart.ts): ele também dispara o voo
 * até a comanda e o aviso.
 */
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface CartLine {
  lineId: string;
  productId: string;
  quantity: number;
  /** escolhas por grupo de opção, ex.: { ponto: ["ao-ponto"] } */
  selections: Record<string, string[]>;
  /** quantidade por adicional, ex.: { bacon: 1 } */
  addons: Record<string, number>;
  /** ingredientes retirados */
  removed: string[];
  notes?: string;
}

export type CartLineInput = {
  productId: string;
  quantity?: number;
  selections?: Record<string, string[]>;
  addons?: Record<string, number>;
  removed?: string[];
  notes?: string;
};

interface CartState {
  lines: CartLine[];
  isOpen: boolean;
  /** aumenta a cada item adicionado (para animar o contador) */
  addedTick: number;
  /** adiciona (ou soma a uma linha idêntica) e devolve o lineId */
  add: (input: CartLineInput) => string;
  setQuantity: (lineId: string, quantity: number) => void;
  remove: (lineId: string) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
  toggle: () => void;
}

const sorted = <T,>(record: Record<string, T>) =>
  Object.keys(record)
    .sort()
    .map((key) => [key, record[key]] as const);

const signature = (l: Omit<CartLine, "lineId" | "quantity">) =>
  JSON.stringify([
    l.productId,
    sorted(l.selections).map(([k, v]) => [k, [...(v as string[])].sort()]),
    sorted(l.addons).filter(([, v]) => Number(v) > 0),
    [...l.removed].sort(),
    l.notes ?? "",
  ]);

export const MAX_QUANTITY = 20;

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      lines: [],
      isOpen: false,
      addedTick: 0,

      add: (input) => {
        const quantity = Math.min(MAX_QUANTITY, Math.max(1, Math.round(input.quantity ?? 1)));
        const base = {
          productId: input.productId,
          selections: input.selections ?? {},
          addons: input.addons ?? {},
          removed: input.removed ?? [],
          notes: input.notes?.trim() || undefined,
        };
        const sig = signature(base);
        const existing = get().lines.find((line) => signature(line) === sig);
        if (existing) {
          set((s) => ({
            lines: s.lines.map((line) =>
              line.lineId === existing.lineId
                ? { ...line, quantity: Math.min(MAX_QUANTITY, line.quantity + quantity) }
                : line,
            ),
            addedTick: s.addedTick + 1,
          }));
          return existing.lineId;
        }
        const lineId = `${input.productId}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
        set((s) => ({ lines: [...s.lines, { ...base, lineId, quantity }], addedTick: s.addedTick + 1 }));
        return lineId;
      },

      setQuantity: (lineId, quantity) => {
        const q = Math.round(quantity);
        if (q <= 0) {
          get().remove(lineId);
          return;
        }
        set((s) => ({
          lines: s.lines.map((line) =>
            line.lineId === lineId ? { ...line, quantity: Math.min(MAX_QUANTITY, q) } : line,
          ),
        }));
      },

      remove: (lineId) => set((s) => ({ lines: s.lines.filter((line) => line.lineId !== lineId) })),
      clear: () => set({ lines: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set((s) => ({ isOpen: !s.isOpen })),
    }),
    {
      name: "atica-comanda",
      version: 1,
      storage: createJSONStorage(() => {
        // no servidor não há localStorage (createJSONStorage trata o erro)
        if (typeof window === "undefined") throw new Error("localStorage indisponível no servidor");
        return window.localStorage;
      }),
      partialize: (s) => ({ lines: s.lines }),
      // reidratado em <CartHydrator /> depois da hidratação do React
      skipHydration: true,
    },
  ),
);

/** Quantidade total de itens. */
export const useCartCount = () => useCart((s) => s.lines.reduce((n, line) => n + line.quantity, 0));
