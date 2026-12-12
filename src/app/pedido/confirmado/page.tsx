/**
 * /pedido/confirmado — confirmação com status simulado. Dono: S4.
 * O número do pedido e o andamento são lidos/gerados no cliente, em efeito.
 */
import type { Metadata } from "next";
import { checkout } from "@/content/sections/checkout";
import { OrderStatus } from "./OrderStatus";

export const metadata: Metadata = { title: `${checkout.confirmation.title} confirmado` };

export default function ConfirmadoPage() {
  return <OrderStatus />;
}
