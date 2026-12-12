import type { Product } from "@/content/types";

/** Escolhas padrão de um produto, para o "+" rápido gerar a mesma linha do detalhe. */
export function defaultSelections(product: Product): Record<string, string[]> {
  return Object.fromEntries(
    (product.optionGroups ?? [])
      .filter((group) => group.defaultChoice)
      .map((group) => [group.id, ([] as string[]).concat(group.defaultChoice!)]),
  );
}
