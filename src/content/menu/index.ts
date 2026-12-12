/**
 * Agregador do cardápio (Fase 0 — não editar nas sessões).
 * Cada categoria mora no arquivo do seu dono:
 *   burgers.ts (S3) · sides.ts e drinks.ts (S4) · pizzas.ts (S5)
 */
import type { Category, CategoryId, Product } from "../types";
import { burgers } from "./burgers";
import { sides } from "./sides";
import { drinks } from "./drinks";
import { pizzas } from "./pizzas";

export const categories: Category[] = [
  { id: "burgers", label: "Burgers", description: "As assinaturas da casa.", order: 1 },
  { id: "acompanhamentos", label: "Acompanha", description: "Fritas, onion rings e companhia.", order: 2 },
  { id: "bebidas", label: "Bebidas", description: "Shakes, limonadas e refrigerantes.", order: 3 },
  { id: "pizzas", label: "Forno", description: "Pizzas (demonstração para pizzarias).", order: 4 },
];

export const products: Product[] = [...burgers, ...sides, ...drinks, ...pizzas];

export function getProduct(idOrSlug: string): Product | undefined {
  return products.find((p) => p.id === idOrSlug || p.slug === idOrSlug);
}

export function productsByCategory(category: CategoryId): Product[] {
  return products.filter((p) => p.category === category && p.available !== false);
}

export { burgers, sides, drinks, pizzas };
