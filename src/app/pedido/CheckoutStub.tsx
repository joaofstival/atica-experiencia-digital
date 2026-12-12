"use client";
/**
 * Checkout provisório (Fase 0) — dono: S4, que substitui pelo fluxo completo.
 */
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getProduct } from "@/content/menu";
import { checkout } from "@/content/sections/checkout";
import { ui } from "@/content/ui";
import { cartTotals } from "@/lib/cart/pricing";
import { useCart } from "@/lib/cart/store";
import { formatMoney } from "@/lib/format";
import styles from "./pedido.module.css";

export function CheckoutStub() {
  const lines = useCart((s) => s.lines);
  const clear = useCart((s) => s.clear);
  const router = useRouter();
  const totals = cartTotals(lines, "entrega");

  return (
    <div className={styles.page} data-theme="papel">
      <h1 className="t-display">{ui.cart.checkout}</h1>
      <p className={styles.warning}>{checkout.warning}</p>
      {lines.length === 0 ? (
        <p>
          {ui.cart.empty} <Link href="/cardapio">{ui.cart.browse}</Link>
        </p>
      ) : (
        <>
          <ul role="list" className={styles.lines}>
            {lines.map((line) => (
              <li key={line.lineId}>
                {line.quantity}× {getProduct(line.productId)?.name}
              </li>
            ))}
          </ul>
          <p className={styles.total}>
            {ui.cart.total}: {formatMoney(totals.total)}
          </p>
          <button
            type="button"
            className={styles.confirm}
            onClick={() => {
              clear();
              router.push("/pedido/confirmado");
            }}
          >
            Enviar pedido de demonstração
          </button>
        </>
      )}
    </div>
  );
}
