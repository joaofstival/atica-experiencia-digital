/**
 * Acompanha (outros produtos) — dono: S4.
 */
export interface SidesContent {
  title: string;
  intro: string;
  productIds: string[];
  combo: { label: string; description: string; discount: number } | null;
}

export const sidesContent: SidesContent = {
  title: "Acompanha",
  intro: "", // TODO(S4)
  productIds: [], // TODO(S4)
  combo: null, // TODO(S4)
};
