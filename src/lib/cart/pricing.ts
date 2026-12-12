/**
 * Cálculo de preços da comanda (Fase 0; dono depois: S4). Valores em centavos.
 */
import { brand } from "@/content/brand";
import { getProduct } from "@/content/menu";
import type { Money, Product } from "@/content/types";
import type { CartLine } from "./store";

type Configurable = Pick<CartLine, "selections" | "addons">;

/** Preço unitário com opções e adicionais. */
export function unitPrice(product: Product, line: Configurable): Money {
  let total = product.price;
  for (const group of product.optionGroups ?? []) {
    const chosen = line.selections[group.id] ?? [];
    for (const choice of group.choices) {
      if (chosen.includes(choice.id)) total += choice.priceDelta ?? 0;
    }
  }
  for (const addon of product.addons ?? []) {
    total += (line.addons[addon.id] ?? 0) * addon.price;
  }
  return total;
}

export function lineTotal(line: CartLine): Money {
  const product = getProduct(line.productId);
  return product ? unitPrice(product, line) * line.quantity : 0;
}

export type Fulfillment = "entrega" | "retirada";

export function cartTotals(lines: CartLine[], fulfillment: Fulfillment = "entrega") {
  const subtotal = lines.reduce((sum, line) => sum + lineTotal(line), 0);
  const count = lines.reduce((n, line) => n + line.quantity, 0);
  const deliveryFee = fulfillment === "retirada" || count === 0 ? 0 : brand.delivery.fee;
  return { subtotal, deliveryFee, total: subtotal + deliveryFee, count };
}

/** Descrição legível das escolhas de uma linha, ex.: ["Ao ponto", "+ Bacon crocante ×1", "sem picles"]. */
export function describeLine(line: CartLine): string[] {
  const product = getProduct(line.productId);
  if (!product) return [];
  const parts: string[] = [];
  for (const group of product.optionGroups ?? []) {
    const chosen = line.selections[group.id] ?? [];
    for (const choice of group.choices) if (chosen.includes(choice.id)) parts.push(choice.label);
  }
  for (const addon of product.addons ?? []) {
    const qty = line.addons[addon.id] ?? 0;
    if (qty > 0) parts.push(`+ ${addon.label}${qty > 1 ? ` ×${qty}` : ""}`);
  }
  for (const item of line.removed) parts.push(`sem ${item}`);
  if (line.notes) parts.push(`obs.: ${line.notes}`);
  return parts;
}
