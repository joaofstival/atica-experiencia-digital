"use client";
/**
 * Comanda (carrinho) em painel. API final da Fase 0; dono: S4.
 *
 * Fase 0: versão funcional mínima (abrir/fechar, quantidades, totais, ESC, foco preso,
 * scroll travado). S4 transforma em papel de comanda picotado: itens que "imprimem" ao
 * entrar e se amassam ao sair, números rolando, entrada e saída animadas.
 */
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { getProduct } from "@/content/menu";
import { ui } from "@/content/ui";
import { cartTotals, describeLine, lineTotal } from "@/lib/cart/pricing";
import { useCart } from "@/lib/cart/store";
import { formatMoney } from "@/lib/format";
import { useReducedMotion } from "@/lib/motion";
import { lockScroll, unlockScroll } from "@/lib/smooth-scroll";
import styles from "./CartDrawer.module.css";

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

export function CartDrawer() {
  const isOpen = useCart((s) => s.isOpen);
  const close = useCart((s) => s.close);
  const lines = useCart((s) => s.lines);
  const setQuantity = useCart((s) => s.setQuantity);
  const remove = useCart((s) => s.remove);
  const reduce = useReducedMotion();
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    lockScroll();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab" || !panel.current) return;
      const items = Array.from(panel.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const raf = requestAnimationFrame(() => panel.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus());
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      unlockScroll();
      opener?.focus({ preventScroll: true });
    };
  }, [isOpen, close]);

  const totals = cartTotals(lines, "entrega");

  return (
    <AnimatePresence>
      {isOpen && (
        <div className={styles.root} key="comanda">
          <motion.div
            className={styles.overlay}
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.aside
            id="comanda"
            ref={panel}
            className={styles.panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby="comanda-titulo"
            data-theme="papel"
            initial={reduce ? { opacity: 0 } : { x: "105%" }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: "105%" }}
            transition={{ type: "spring", stiffness: 260, damping: 32 }}
          >
            <header className={styles.head}>
              <h2 id="comanda-titulo" className={styles.title}>
                {ui.cart.title}
              </h2>
              <button type="button" className={styles.close} onClick={close} data-autofocus="">
                {ui.cart.close}
              </button>
            </header>

            {lines.length === 0 ? (
              <div className={styles.empty}>
                <p>{ui.cart.empty}</p>
                <Link href="/cardapio" onClick={close}>
                  {ui.cart.browse}
                </Link>
              </div>
            ) : (
              <ul className={styles.lines} role="list">
                {lines.map((line) => {
                  const product = getProduct(line.productId);
                  if (!product) return null;
                  const details = describeLine(line);
                  return (
                    <li key={line.lineId} className={styles.line}>
                      <div className={styles.lineMain}>
                        <p className={styles.lineName}>{product.name}</p>
                        {details.length > 0 && <p className={styles.lineDetails}>{details.join(" · ")}</p>}
                      </div>
                      <div className={styles.qty} role="group" aria-label={`${ui.product.quantity}: ${product.name}`}>
                        <button
                          type="button"
                          onClick={() => setQuantity(line.lineId, line.quantity - 1)}
                          aria-label={`${ui.cart.decrease}: ${product.name}`}
                        >
                          −
                        </button>
                        <output aria-live="polite">{line.quantity}</output>
                        <button
                          type="button"
                          onClick={() => setQuantity(line.lineId, line.quantity + 1)}
                          aria-label={`${ui.cart.increase}: ${product.name}`}
                        >
                          +
                        </button>
                      </div>
                      <p className={styles.linePrice}>{formatMoney(lineTotal(line))}</p>
                      <button type="button" className={styles.remove} onClick={() => remove(line.lineId)}>
                        {ui.cart.remove}
                        <span className="sr-only">: {product.name}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}

            {lines.length > 0 && (
              <footer className={styles.foot}>
                <dl className={styles.totals}>
                  <div>
                    <dt>{ui.cart.subtotal}</dt>
                    <dd>{formatMoney(totals.subtotal)}</dd>
                  </div>
                  <div>
                    <dt>{ui.cart.deliveryFee}</dt>
                    <dd>{formatMoney(totals.deliveryFee)}</dd>
                  </div>
                  <div className={styles.total}>
                    <dt>{ui.cart.total}</dt>
                    <dd>{formatMoney(totals.total)}</dd>
                  </div>
                </dl>
                <Link href="/pedido" className={styles.checkout} onClick={close}>
                  {ui.cart.checkout}
                </Link>
                <p className={styles.demo}>{ui.cart.demoNote}</p>
              </footer>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
