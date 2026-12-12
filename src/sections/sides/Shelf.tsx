"use client";
/**
 * Prateleira: rolagem horizontal nativa (toque e teclado) com arrasto de mouse e inércia.
 */
import { useRef, useState } from "react";
import { defaultSelections } from "@/components/cart/defaults";
import { useAddToCart } from "@/components/cart/useAddToCart";
import { Media } from "@/components/media/Media";
import { sidesContent } from "@/content/sections/sides";
import type { Product } from "@/content/types";
import { fill } from "@/content/ui";
import { formatMoney } from "@/lib/format";
import { gsap, Observer } from "@/lib/gsap";
import { isReducedMotion, useSectionMotion } from "@/lib/motion";
import styles from "./sides.module.css";

const content = sidesContent.shelf;

export function Shelf({ products }: { products: Product[] }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const addToCart = useAddToCart();

  useSectionMotion(scroller, ({ canHover, reduce }) => {
    const el = scroller.current;
    if (!el || !canHover) return;
    let moved = 0;
    const observer = Observer.create({
      target: el,
      type: "pointer",
      dragMinimum: 4,
      onPress: () => {
        moved = 0;
        gsap.killTweensOf(el);
      },
      onDrag: (self) => {
        moved += Math.abs(self.deltaX);
        el.scrollLeft -= self.deltaX;
        el.dataset.dragging = "";
      },
      onDragEnd: (self) => {
        delete el.dataset.dragging;
        if (reduce) return;
        gsap.to(el, {
          inertia: {
            scrollLeft: { velocity: -self.velocityX, min: 0, max: el.scrollWidth - el.clientWidth },
            duration: { min: 0.2, max: 1.4 },
          },
        });
      },
    });
    // um arrasto que termina em cima do "+" não é um pedido
    const click = (event: MouseEvent) => {
      if (moved > 6) {
        event.preventDefault();
        event.stopPropagation();
      }
      moved = 0;
    };
    el.addEventListener("click", click, true);
    return () => {
      observer.kill();
      el.removeEventListener("click", click, true);
      delete el.dataset.dragging;
    };
  });

  const update = () => {
    const el = scroller.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft > el.scrollWidth - el.clientWidth - 8 });
  };

  const step = (direction: 1 | -1) => {
    const el = scroller.current;
    if (!el) return;
    gsap.killTweensOf(el);
    el.scrollBy({ left: direction * el.clientWidth * 0.7, behavior: isReducedMotion() ? "auto" : "smooth" });
  };

  return (
    <div className={styles.shelf}>
      <div className={styles.shelfHead}>
        <h3 className="t-display">{content.title}</h3>
        <p className="t-mono">{content.hint}</p>
        <div className={styles.arrows}>
          <button type="button" onClick={() => step(-1)} aria-label={content.previous} aria-disabled={edge.start}>
            ←
          </button>
          <button type="button" onClick={() => step(1)} aria-label={content.next} aria-disabled={edge.end}>
            →
          </button>
        </div>
      </div>
      <div
        ref={scroller}
        className={styles.scroller}
        onScroll={update}
        data-cursor={content.cursorDrag}
        data-lenis-prevent-horizontal=""
      >
        <ul role="list">
          {products.map((product) => (
            <li key={product.id} className={styles.card}>
              <div className={styles.cardPhoto}>
                <Media asset={product.cutout ?? product.image} sizes="300px" fill draggable={false} />
              </div>
              <h4>{product.name}</h4>
              <p>{product.tagline}</p>
              <div className={styles.cardBuy}>
                <span>{formatMoney(product.price)}</span>
                <button
                  type="button"
                  aria-label={fill(content.add, { name: product.name })}
                  data-cursor={content.cursorAdd}
                  onClick={(event) =>
                    addToCart(
                      { productId: product.id, selections: defaultSelections(product) },
                      { source: event.currentTarget.closest("li")?.querySelector<HTMLElement>(`.${styles.cardPhoto}`) },
                    )
                  }
                >
                  +
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
