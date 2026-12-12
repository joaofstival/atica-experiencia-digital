/**
 * CTA final — dono: S5. Os canais de pedido vêm de brand.orderLinks.
 */
export interface CtaContent {
  title: string;
  subtitle: string;
  buttonLabel: string;
}

export const cta: CtaContent = {
  title: "Fome acesa?",
  subtitle: "", // TODO(S5)
  buttonLabel: "Pedir agora",
};
