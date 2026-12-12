/**
 * Junta os créditos de todas as mídias do conteúdo (Fase 0).
 * Uso: collectCredits(siteContent) → lista sem repetição, com as seções onde cada mídia aparece.
 */
import type { Credit } from "@/content/types";

export interface CreditEntry extends Credit {
  usedIn: string[];
}

export function collectCredits(root: Record<string, unknown>): CreditEntry[] {
  const byUrl = new Map<string, CreditEntry>();

  const walk = (node: unknown, area: string, depth: number) => {
    if (!node || typeof node !== "object" || depth > 14) return;
    const obj = node as Record<string, unknown>;
    const credit = obj.credit as Credit | undefined;
    if (credit && typeof credit === "object" && typeof credit.url === "string") {
      const entry = byUrl.get(credit.url) ?? { ...credit, usedIn: [] };
      if (!entry.usedIn.includes(area)) entry.usedIn.push(area);
      byUrl.set(credit.url, entry);
    }
    for (const [key, value] of Object.entries(obj)) {
      if (key !== "credit") walk(value, area, depth + 1);
    }
  };

  for (const [area, value] of Object.entries(root)) walk(value, area, 0);
  return [...byUrl.values()].sort((a, b) => a.author.localeCompare(b.author, "pt-BR"));
}
