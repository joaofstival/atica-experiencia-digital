"use client";
/**
 * Botão "Comanda (n)" do header. Dono: S4.
 * `data-cart-target` marca o destino do voo do produto (flyToCart); o contador pula
 * quando o produto pousa.
 */
import clsx from "clsx";
import { useEffect, useRef } from "react";
import { fill, ui } from "@/content/ui";
import { useCart, useCartCount } from "@/lib/cart/store";
import { pad } from "@/lib/format";
import { isReducedMotion } from "@/lib/motion";
import { CART_LANDED_EVENT } from "./fly-to-cart";
import styles from "./CartButton.module.css";

export function CartButton({ className }: { className?: string }) {
  const count = useCartCount();
  const isOpen = useCart((s) => s.isOpen);
  const toggle = useCart((s) => s.toggle);
  const badge = useRef<HTMLSpanElement>(null);
  const itemsText = count === 1 ? ui.cart.itemLabel : fill(ui.cart.itemsLabel, { n: count });

  useEffect(() => {
    const bump = () => {
      if (isReducedMotion()) return;
      badge.current?.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(1.55, 0.62)", offset: 0.2 },
          { transform: "scale(0.86, 1.24) translateY(-4px)", offset: 0.5 },
          { transform: "scale(1.08, 0.94)", offset: 0.75 },
          { transform: "scale(1)" },
        ],
        { duration: 560, easing: "ease-out" },
      );
    };
    window.addEventListener(CART_LANDED_EVENT, bump);
    return () => window.removeEventListener(CART_LANDED_EVENT, bump);
  }, []);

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
      <span ref={badge} className={styles.count} data-full={count > 0 || undefined} aria-hidden="true">
        {pad(count)}
      </span>
      <span className="sr-only">, {itemsText}</span>
    </button>
  );
}
