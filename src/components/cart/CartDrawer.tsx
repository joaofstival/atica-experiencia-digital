"use client";
/**
 * Comanda (carrinho): uma via de papel picotado que sai pela lateral. Dono: S4.
 * Itens "imprimem" ao entrar e se amassam ao sair; os totais rolam; ESC fecha,
 * o foco fica preso no painel e as mudanças são anunciadas.
 */
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import { Media } from "@/components/media/Media";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { brand } from "@/content/brand";
import { getProduct, productsByCategory } from "@/content/menu";
import type { Product } from "@/content/types";
import { fill, ui } from "@/content/ui";
import { cartTotals, describeLine, lineTotal } from "@/lib/cart/pricing";
import { useCart, type CartLine } from "@/lib/cart/store";
import { formatMoney } from "@/lib/format";
import { useReducedMotion } from "@/lib/motion";
import { lockScroll, unlockScroll } from "@/lib/smooth-scroll";
import { defaultSelections } from "./defaults";
import { RollingNumber } from "./RollingNumber";
import { useAddToCart } from "./useAddToCart";
import styles from "./CartDrawer.module.css";

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

const FLAT = "polygon(0% 0%, 25% 0%, 50% 0%, 75% 0%, 100% 0%, 100% 50%, 100% 100%, 75% 100%, 50% 100%, 25% 100%, 0% 100%, 0% 50%)";
const CRUMPLED = "polygon(30% 34%, 41% 22%, 49% 40%, 63% 24%, 68% 41%, 61% 52%, 72% 70%, 55% 62%, 47% 78%, 39% 60%, 27% 68%, 37% 49%)";

export function CartDrawer() {
  const isOpen = useCart((s) => s.isOpen);
  const close = useCart((s) => s.close);
  const lines = useCart((s) => s.lines);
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
      const items = Array.from(panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => !el.closest("[inert]"),
      );
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const inside = panel.current.contains(document.activeElement);
      if (event.shiftKey && (document.activeElement === first || !inside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !inside)) {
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
  const itemsText = totals.count === 1 ? ui.cart.itemLabel : fill(ui.cart.itemsLabel, { n: totals.count });
  const missing = Math.max(0, (brand.delivery.minOrder ?? 0) - totals.subtotal);

  return (
    <>
      <p className="sr-only" role="status">
        {isOpen
          ? totals.count === 0
            ? ui.cart.statusEmpty
            : fill(ui.cart.status, { items: itemsText, price: formatMoney(totals.total) })
          : ""}
      </p>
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
              initial={reduce ? { opacity: 0 } : { x: "108%", rotate: 4 }}
              animate={reduce ? { opacity: 1 } : { x: "0%", rotate: 0 }}
              exit={reduce ? { opacity: 0 } : { x: "108%", rotate: 2, transition: { duration: 0.28, ease: "easeIn" } }}
              transition={{ type: "spring", stiffness: 240, damping: 28 }}
            >
              <div className={styles.paper}>
                <header className={styles.head}>
                  <div>
                    <h2 id="comanda-titulo" className={styles.title}>
                      {ui.cart.title}
                    </h2>
                    <p className={styles.slip}>
                      {brand.name} · {ui.cart.slip}
                    </p>
                  </div>
                  <button type="button" className={styles.close} onClick={close} data-autofocus="">
                    {ui.cart.close}
                  </button>
                </header>

                <div className={styles.scroll} data-lenis-prevent="">
                  {lines.length === 0 ? (
                    <div className={styles.empty}>
                      <p>{ui.cart.empty}</p>
                      <TransitionLink href="/cardapio" onClick={close} className={styles.browse}>
                        {ui.cart.browse}
                      </TransitionLink>
                    </div>
                  ) : null}
                  <ul className={styles.lines} role="list">
                    <AnimatePresence initial={false}>
                      {lines.map((line) => (
                        <Line key={line.lineId} line={line} reduce={reduce} />
                      ))}
                    </AnimatePresence>
                  </ul>
                  <Upsell lines={lines} />
                </div>

                {lines.length > 0 && (
                  <footer className={styles.foot}>
                    <dl className={styles.totals}>
                      <div>
                        <dt>{ui.cart.subtotal}</dt>
                        <dd>
                          <RollingNumber value={formatMoney(totals.subtotal)} />
                        </dd>
                      </div>
                      <div>
                        <dt>{ui.cart.deliveryFee}</dt>
                        <dd>
                          <RollingNumber value={formatMoney(totals.deliveryFee)} />
                        </dd>
                      </div>
                      <div className={styles.total}>
                        <dt>{ui.cart.total}</dt>
                        <dd>
                          <RollingNumber value={formatMoney(totals.total)} />
                        </dd>
                      </div>
                    </dl>
                    {missing > 0 && <p className={styles.min}>{fill(ui.cart.minOrder, { price: formatMoney(missing) })}</p>}
                    <TransitionLink href="/pedido" className={styles.checkout} onClick={close} transition="gota">
                      {ui.cart.checkout}
                    </TransitionLink>
                    <p className={styles.demo}>{ui.cart.demoNote}</p>
                  </footer>
                )}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

function Line({ line, reduce }: { line: CartLine; reduce: boolean }) {
  const setQuantity = useCart((s) => s.setQuantity);
  const remove = useCart((s) => s.remove);
  const product = getProduct(line.productId);
  if (!product) return null;
  const details = describeLine(line);

  return (
    <motion.li
      className={styles.line}
      layout={reduce ? false : "position"}
      initial={reduce ? false : { clipPath: "inset(0% 0% 100% 0%)", y: -10 }}
      animate={{ clipPath: "inset(0% 0% 0% 0%)", y: 0, transition: { duration: 0.55, ease: [0.3, 0.1, 0.4, 1] } }}
      exit={
        reduce
          ? { opacity: 0, transition: { duration: 0 } }
          : {
              clipPath: [FLAT, CRUMPLED],
              rotate: -14,
              scale: 0.6,
              opacity: [1, 1, 0],
              transition: { duration: 0.42, ease: "easeIn" },
            }
      }
    >
      <div className={styles.lineMain}>
        <p className={styles.lineName}>{product.name}</p>
        {details.length > 0 && <p className={styles.lineDetails}>{details.join(" · ")}</p>}
      </div>
      <p className={styles.linePrice}>
        <RollingNumber value={formatMoney(lineTotal(line))} />
      </p>
      <div className={styles.qty} role="group" aria-label={`${ui.product.quantity}: ${product.name}`}>
        <button
          type="button"
          onClick={() => setQuantity(line.lineId, line.quantity - 1)}
          aria-label={`${ui.cart.decrease}: ${product.name}`}
        >
          −
        </button>
        <output>{line.quantity}</output>
        <button
          type="button"
          onClick={() => setQuantity(line.lineId, line.quantity + 1)}
          aria-label={`${ui.cart.increase}: ${product.name}`}
        >
          +
        </button>
      </div>
      <button type="button" className={styles.remove} onClick={() => remove(line.lineId)}>
        {ui.cart.remove}
        <span className="sr-only">: {product.name}</span>
      </button>
    </motion.li>
  );
}

/** Sugestão de bebida quando a comanda tem comida e nada para beber. */
function Upsell({ lines }: { lines: CartLine[] }) {
  const addToCart = useAddToCart();
  if (lines.length === 0 || lines.some((line) => getProduct(line.productId)?.category === "bebidas")) return null;
  const drinks: Product[] = productsByCategory("bebidas").slice(0, 8);
  const suggestions = [drinks.find((d) => d.id === "cola-com-gelo"), drinks[0]].filter(
    (d, i, list): d is Product => Boolean(d) && list.indexOf(d) === i,
  );
  if (suggestions.length === 0) return null;

  return (
    <div className={styles.upsell}>
      <p>{ui.cart.upsell}</p>
      <ul role="list">
        {suggestions.map((product) => (
          <li key={product.id}>
            <button
              type="button"
              aria-label={fill(ui.cart.upsellAdd, { name: product.name, price: formatMoney(product.price) })}
              onClick={(event) =>
                addToCart(
                  { productId: product.id, selections: defaultSelections(product) },
                  { source: event.currentTarget.querySelector("span"), silent: true },
                )
              }
            >
              <span className={styles.upsellPhoto}>
                <Media asset={{ ...(product.cutout ?? product.image), alt: "" }} sizes="56px" fill />
              </span>
              <strong>{product.name}</strong>
              <em>+ {formatMoney(product.price)}</em>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
