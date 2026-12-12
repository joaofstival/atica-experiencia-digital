"use client";
/**
 * Acompanha — dono: S4.
 * "A bandeja": os acompanhamentos caem com peso enquanto se rola (gesto Empilha),
 * depois uma prateleira arrastável com "+" rápido e a sugestão de combo.
 */
import { useRef, type CSSProperties } from "react";
import { useAddToCart } from "@/components/cart/useAddToCart";
import { defaultSelections } from "@/components/cart/defaults";
import type { SectionProps } from "@/components/layout/SectionShell";
import { Media } from "@/components/media/Media";
import { Button } from "@/components/ui/Button";
import { brand } from "@/content/brand";
import { getProduct } from "@/content/menu";
import { sidesContent as content } from "@/content/sections/sides";
import type { Product } from "@/content/types";
import { fill } from "@/content/ui";
import { formatMoney } from "@/lib/format";
import { useSectionMotion } from "@/lib/motion";
import { trayTimeline } from "./animation";
import { Shelf } from "./Shelf";
import styles from "./sides.module.css";

const found = (ids: string[]) => ids.map((id) => getProduct(id)).filter((p): p is Product => Boolean(p));

export function SidesSection({ meta }: SectionProps) {
  const root = useRef<HTMLDivElement>(null);
  useSectionMotion(root, (conditions) => trayTimeline(root.current!, conditions));

  return (
    <div ref={root} className={styles.root}>
      <div className={styles.stage} data-stage="">
        <header className={styles.head}>
          <div>
            <p className={styles.kicker}>
              {meta.chapter} · {content.kicker}
            </p>
            <h2 className={`t-display ${styles.title}`}>{content.title}</h2>
          </div>
          <p className={styles.intro}>
            {content.intro}
            <span className={styles.seal}>{content.seal}</span>
          </p>
        </header>

        <div className={styles.tray} data-tray="">
          <p className={styles.liner} aria-hidden="true">
            {Array.from({ length: 48 }, () => brand.logo.wordmark).join(" · ")}
          </p>
          <ul role="list">
            {content.tray.map((item) => {
              const product = getProduct(item.productId);
              if (!product) return null;
              const small = content.trayMobile.find((m) => m.productId === item.productId) ?? item;
              const image = product.cutout ?? product.image;
              return (
                <li
                  key={item.productId}
                  data-item=""
                  className={styles.item}
                  style={
                    {
                      "--x": item.x,
                      "--y": item.y,
                      "--w": item.w,
                      "--r": `${item.rotate}deg`,
                      "--z": Math.round(item.y),
                      "--mx": small.x,
                      "--my": small.y,
                      "--mw": small.w,
                      "--mz": Math.round(small.y),
                    } as CSSProperties
                  }
                >
                  <span className={styles.shadow} data-shadow="" aria-hidden="true" />
                  <span className={styles.food} data-food="">
                    {/* recortes importados: as dimensões vêm do arquivo */}
                    <Media asset={image} sizes="(min-width: 768px) 36vw, 64vw" className={styles.photo} draggable={false} />
                  </span>
                  <span className={styles.tag} data-tag="">
                    {product.name} <b>{formatMoney(product.price)}</b>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <Shelf products={found(content.productIds)} />

      {content.combo && <Combo combo={content.combo} />}
    </div>
  );
}

function Combo({ combo }: { combo: NonNullable<typeof content.combo> }) {
  const addToCart = useAddToCart();
  const photos = useRef<HTMLUListElement>(null);
  const products = found(combo.productIds);
  const price = products.reduce((sum, p) => sum + p.price, 0);

  return (
    <div className={styles.combo}>
      <ul ref={photos} role="list" className={styles.comboPhotos}>
        {products.map((product) => (
          <li key={product.id}>
            <Media asset={product.cutout ?? product.image} sizes="160px" fill />
          </li>
        ))}
      </ul>
      <div className={styles.comboText}>
        <h3 className="t-display">{combo.label}</h3>
        <p>{combo.description}</p>
      </div>
      <Button
        size="lg"
        onClick={() => {
          const sources = photos.current?.querySelectorAll<HTMLElement>("li");
          products.forEach((product, index) => {
            window.setTimeout(
              () =>
                addToCart(
                  { productId: product.id, selections: defaultSelections(product) },
                  { source: sources?.[index], silent: index < products.length - 1 },
                ),
              index * 140,
            );
          });
        }}
      >
        {fill(combo.action, { price: formatMoney(price) })}
      </Button>
    </div>
  );
}
