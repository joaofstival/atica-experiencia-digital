/**
 * /pedido — finalizar pedido de demonstração. Dono: S4.
 * Fase 0: resumo mínimo. S4 implementa os 3 passos (entrega/retirada → dados → forma de
 * pagamento, só escolha), sem campos de cartão e com o aviso "não use dados reais".
 */
import type { Metadata } from "next";
import { CheckoutStub } from "./CheckoutStub";

export const metadata: Metadata = { title: "Pedido" };

export default function PedidoPage() {
  return <CheckoutStub />;
}
