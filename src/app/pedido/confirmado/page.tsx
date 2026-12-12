/**
 * /pedido/confirmado — confirmação com status simulado. Dono: S4.
 * Fase 0: mensagem estática. S4 implementa o número do pedido e o status animado
 * (Recebido → Na chapa → Montando → Saiu/Pronto) a partir de content/sections/checkout.ts.
 * Gere o número no cliente (efeito/sessionStorage) para a página continuar estática.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { ui } from "@/content/ui";
import styles from "../pedido.module.css";

export const metadata: Metadata = { title: "Pedido confirmado" };

export default function ConfirmadoPage() {
  return (
    <div className={styles.page} data-theme="cheddar">
      <h1 className="t-display">Pedido na chapa</h1>
      <p className={styles.warning}>{ui.cart.demoNote}</p>
      <p>
        <Link href="/">Voltar ao início</Link>
      </p>
    </div>
  );
}
