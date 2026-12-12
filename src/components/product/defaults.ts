import type { OptionGroup } from "@/content/types";

/**
 * Escolhas com que um produto começa (`defaultChoice`). O detalhe e o "Quero esse" usam a mesma
 * função, para o pedido sem mudanças cair na mesma linha da comanda.
 */
export function defaultSelections(groups: OptionGroup[] = []): Record<string, string[]> {
  const selections: Record<string, string[]> = {};
  for (const group of groups) {
    const value = group.defaultChoice;
    if (value !== undefined) selections[group.id] = Array.isArray(value) ? [...value] : [value];
  }
  return selections;
}
