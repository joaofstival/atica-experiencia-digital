/**
 * Textos e regras do pedido simulado — dono: S4.
 * Nenhuma integração real. Nada de campos de cartão.
 */
export interface CheckoutContent {
  paymentMethods: { id: string; label: string; note?: string }[];
  statusSteps: { id: string; label: string; seconds: number }[];
  warning: string;
}

export const checkout: CheckoutContent = {
  paymentMethods: [
    { id: "pix", label: "Pix (simulado)" },
    { id: "cartao-entrega", label: "Cartão na entrega (simulado)" },
    { id: "dinheiro", label: "Dinheiro" },
  ],
  statusSteps: [
    { id: "recebido", label: "Recebido", seconds: 4 },
    { id: "chapa", label: "Na chapa", seconds: 8 },
    { id: "montando", label: "Montando", seconds: 6 },
    { id: "saiu", label: "Saiu para entrega", seconds: 0 },
  ],
  warning: "Pedido de demonstração: nada é enviado. Não use dados reais.",
};
