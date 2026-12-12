"use client";
/** Montagem (S2): o lanche explodido se encaixa camada por camada. Gesto: empilha. */
import clsx from "clsx";
import { useRef, useState } from "react";
import type { CSSProperties } from "react";
import { useAddToCart } from "@/components/cart/useAddToCart";
import type { SectionProps } from "@/components/layout/SectionShell";
import { assetUrl, Media } from "@/components/media/Media";
import { Button } from "@/components/ui/Button";
import { build } from "@/content/sections/build";
import { getProduct } from "@/content/menu";
import { formatMoney } from "@/lib/format";
import { useSectionMotion } from "@/lib/motion";
import { buildScene, type BuildApi } from "./animation";
import styles from "./build.module.css";

const { stage, pieces, steps, labels } = build;
const pct = (v: number) => `${v}%`;

/** molho desenhado sobre o pão (coordenadas do palco) */
const SAUCE = "M150 1420 C 220 1500, 330 1350, 420 1440 S 560 1520, 650 1430 S 800 1370, 870 1470 S 940 1480, 955 1450";

export function BuildSection({ meta }: SectionProps) {
  const root = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const api = useRef<BuildApi | null>(null);
  const [assembled, setAssembled] = useState(false);
  const addToCart = useAddToCart();
  const product = getProduct(build.productId);
  const carne = pieces.find((p) => p.id === "carne")!;

  useSectionMotion(root, (conditions) => {
    api.current = buildScene(root.current!, conditions, setAssembled);
    return () => {
      api.current = null;
    };
  });

  const boxStyle = (box: (typeof pieces)[number]["box"]): CSSProperties => ({
    left: pct(((box.x - stage.x) / stage.w) * 100),
    top: pct(((box.y - stage.y) / stage.h) * 100),
    width: pct((box.w / stage.w) * 100),
    aspectRatio: `${box.w} / ${box.h}`,
  });

  return (
    <div ref={root} className={styles.root} data-chapter-mark={meta.chapter}>
      <div className={styles.scene} data-scene>
        <header className={styles.copy}>
          <h2 className={clsx("t-display", styles.title)}>{build.title}</h2>
          <p className={clsx("t-serif", styles.intro)}>{build.intro}</p>
          {product && (
            <p className={clsx("t-mono", styles.price)}>
              <span>{product.name}</span>
              <strong>{formatMoney(product.price)}</strong>
              <small>{labels.priceNote}</small>
            </p>
          )}
          <div className={styles.actions}>
            <Button
              size="lg"
              onClick={() => addToCart({ productId: build.productId }, { source: stageRef.current })}
              disabled={!product}
            >
              {labels.order}
            </Button>
            <Button
              variant="ghost"
              size="lg"
              onClick={() => (assembled ? api.current?.explode() : api.current?.assemble())}
              aria-pressed={assembled}
            >
              {assembled ? labels.explode : labels.assemble}
            </Button>
          </div>
          <p className={clsx("t-mono", styles.seal)}>{labels.seal}</p>
        </header>

        <div className={styles.arena}>
          <div ref={stageRef} className={styles.stage} style={{ aspectRatio: `${stage.w} / ${stage.h}`, "--ratio": `${stage.w} / ${stage.h}` } as CSSProperties}>
            <div className={styles.burger} data-burger>
              <span className={styles.shadow} data-shadow aria-hidden="true" />
              {pieces.map((piece, index) => (
                <div
                  key={piece.id}
                  className={styles.piece}
                  data-piece={piece.id}
                  data-stack={(piece.stack / piece.box.h) * 100}
                  style={{ ...boxStyle(piece.box), zIndex: index * 2 + 2 }}
                >
                  <div className={styles.art} data-art>
                    <Media asset={piece.image} sizes="(min-width: 1024px) 32vw, 80vw" className={styles.img} />
                  </div>
                  {piece.id === "carne" && (
                    <span
                      className={styles.ball}
                      data-ball
                      aria-hidden="true"
                      style={{ backgroundImage: `url(${assetUrl(carne.image)})` }}
                    />
                  )}
                  {piece.id === "queijo" && (
                    <svg
                      className={styles.drips}
                      viewBox={`0 0 ${piece.box.w} ${piece.box.h}`}
                      aria-hidden="true"
                    >
                      <path data-drip d="M438 268 C 452 296, 452 318, 449 356 C 445 392, 499 392, 495 356 C 491 320, 496 290, 514 266 Z" />
                      <path data-drip d="M212 150 C 232 170, 234 182, 232 214 C 230 242, 268 242, 266 214 C 264 188, 268 178, 290 182 Z" />
                      <path data-drip d="M640 190 C 652 204, 654 214, 652 232 C 650 254, 682 254, 680 232 C 678 212, 684 190, 704 170 Z" />
                    </svg>
                  )}
                </div>
              ))}
              <svg className={styles.sauce} viewBox={`0 0 ${stage.w} ${stage.h}`} aria-hidden="true">
                <path data-sauce d={SAUCE} />
                <path data-sauce d={SAUCE} className={styles.sauceShine} />
              </svg>
            </div>

            <ol className={styles.notes} role="list">
              {steps.map((step, index) => (
                <li
                  key={step.id}
                  className={clsx(styles.note, styles[step.side])}
                  data-note={step.id}
                  style={{ "--top": pct(step.top) } as CSSProperties}
                >
                  <p className={clsx("t-mono", styles.noteName)}>
                    {String(index + 1).padStart(2, "0")} · {step.name}
                  </p>
                  <p className={clsx("t-serif", styles.noteText)}>{step.note}</p>
                  <svg className={styles.arrow} viewBox="0 0 110 46" aria-hidden="true">
                    <path data-arrow d="M4 12 C 30 42, 66 40, 102 22" />
                    <path data-arrow d="M87 19 L 103 21.5 L 94 34" />
                  </svg>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <p className={clsx("t-mono", styles.hint)} data-hint aria-hidden="true">
          {labels.hint}
        </p>
      </div>
    </div>
  );
}
