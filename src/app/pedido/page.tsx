/**
 * /pedido — finalizar pedido de demonstração. Dono: S4.
 * Três passos (entrega ou retirada → dados → forma de pagamento), tudo simulado:
 * sem campos de cartão, sem envio e sem guardar dados pessoais.
 */
import type { Metadata } from "next";
import { checkout } from "@/content/sections/checkout";
import { CheckoutFlow } from "./CheckoutFlow";

export const metadata: Metadata = { title: checkout.title };

export default function PedidoPage() {
  return <CheckoutFlow />;
}
