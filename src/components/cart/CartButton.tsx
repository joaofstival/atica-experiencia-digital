"use client";
/**
 * Botão "Comanda (n)" do header. API final da Fase 0; dono: S4.
 * `data-cart-target` marca o destino do voo do produto (flyToCart).
 */
import clsx from "clsx";
import { fill, ui } from "@/content/ui";
import { useCart, useCartCount } from "@/lib/cart/store";
import { pad } from "@/lib/format";
import styles from "./CartButton.module.css";

export function CartButton({ className }: { className?: string }) {
  const count = useCartCount();
  const isOpen = useCart((s) => s.isOpen);
  const toggle = useCart((s) => s.toggle);
  const tick = useCart((s) => s.addedTick);
  const itemsText = count === 1 ? ui.cart.itemLabel : fill(ui.cart.itemsLabel, { n: count });

  return (
    <button
      type="button"
      className={clsx(styles.button, className)}
      onClick={toggle}
      aria-controls="comanda"
      aria-expanded={isOpen}
      aria-haspopup="dialog"
      data-cart-target=""
      data-cursor={ui.cart.open}
    >
      <span className={styles.label}>{ui.cart.title}</span>
      <span key={tick} className={styles.count} aria-hidden="true">
        {pad(count)}
      </span>
      <span className="sr-only">, {itemsText}</span>
    </button>
  );
}
