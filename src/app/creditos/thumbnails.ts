/** Acha, para cada crédito, a primeira imagem (ou pôster) do conteúdo que o usa. */
import type { Credit, ImageAsset } from "@/content/types";

export function findThumbnails(root: unknown): Map<string, ImageAsset> {
  const found = new Map<string, ImageAsset>();
  const walk = (node: unknown, depth: number) => {
    if (!node || typeof node !== "object" || depth > 14) return;
    const obj = node as Record<string, unknown>;
    const credit = obj.credit as Credit | undefined;
    if (credit?.url && !found.has(credit.url)) {
      const image = (obj.poster ?? obj) as ImageAsset;
      if (image.src && !String(image.src).endsWith(".mp4")) found.set(credit.url, image);
    }
    for (const [key, value] of Object.entries(obj)) if (key !== "credit") walk(value, depth + 1);
  };
  walk(root, 0);
  return found;
}
