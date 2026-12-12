"use client";
/**
 * ATIÇA Forno — dono: S5. Gesto: Giro + frames.
 *
 * Sem JavaScript de animação (ou com movimento reduzido), os quatro atos aparecem
 * empilhados, na composição final. A animação liga `data-animated` e transforma os
 * atos em camadas de um único palco fixo.
 */
import clsx from "clsx";
import { useRef } from "react";
import { useAddToCart } from "@/components/cart/useAddToCart";
import type { SectionProps } from "@/components/layout/SectionShell";
import { FrameSequence, type FrameSequenceHandle } from "@/components/media/FrameSequence";
import { Media } from "@/components/media/Media";
import { Button } from "@/components/ui/Button";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { getProduct } from "@/content/menu";
import { pizzaContent as content } from "@/content/sections/pizza";
import type { Product } from "@/content/types";
import { formatMoney, pad } from "@/lib/format";
import { useSectionMotion } from "@/lib/motion";
import { pizzaTimeline } from "./animation";
import styles from "./pizza.module.css";

const ORBIT_RADIUS = 64;
const round = (n: number) => Math.round(n * 100) / 100;

const flavors = content.productIds.map((id) => getProduct(id)).filter((p): p is Product => Boolean(p));
const heroPizza = getProduct(content.heroProductId) ?? flavors[0];

export function PizzaSection({ meta }: SectionProps) {
  const root = useRef<HTMLDivElement>(null);
  const seq = useRef<FrameSequenceHandle>(null);
  const addToCart = useAddToCart();

  useSectionMotion(root, (conditions) => pizzaTimeline(root.current!, conditions, seq));

  const add = (product: Product, source: HTMLElement | null) =>
    addToCart(
      {
        productId: product.id,
        selections: Object.fromEntries(
          (product.optionGroups ?? []).map((group) => [group.id, [group.defaultChoice ?? []].flat()]),
        ),
      },
      { source },
    );

  return (
    <div ref={root} className={styles.root} data-chapter-root={meta.id}>
      <div className={styles.stage} data-theme="forno" data-stage>
        {/* ato 1: o forno acende e a pizza gira */}
        <div className={clsx(styles.act, styles.fire)} data-act="fire">
          <div className={styles.night} aria-hidden="true" data-night />
          <div className={styles.glow} aria-hidden="true" data-glow />
          <div className={styles.flood} aria-hidden="true" data-flood />

          <header className={styles.intro}>
            <p className={styles.label}>{content.label}</p>
            <h2 className={clsx("t-display", styles.title)}>{content.title}</h2>
            <p className={clsx("t-serif", styles.kicker)}>{content.kicker}</p>
            <p className={styles.lead}>{content.intro}</p>
          </header>

          <div className={styles.hearth} data-hearth>
            {heroPizza?.cutout ? (
              <div className={styles.heroDisc} data-hero-disc>
                <Media asset={heroPizza.cutout} sizes="(min-width: 1024px) 44vw, 80vw" fill />
              </div>
            ) : null}
            <div className={styles.ring} aria-hidden="true" data-ring>
              {content.orbit.map((item) => {
                const rad = (item.angle * Math.PI) / 180;
                return (
                  <div
                    key={item.id}
                    className={styles.satellite}
                    style={{
                      left: `${round(50 + Math.sin(rad) * ORBIT_RADIUS)}%`,
                      top: `${round(50 - Math.cos(rad) * ORBIT_RADIUS)}%`,
                      width: `${item.size}%`,
                    }}
                  >
                    <div data-satellite>
                      <Media asset={item.image} sizes="(min-width: 1024px) 15vw, 28vw" />
                    </div>
                  </div>
                );
              })}
            </div>
            <svg className={styles.stamp} viewBox="0 0 120 120" aria-hidden="true" data-stamp>
              <defs>
                <path id="forno-stamp" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1 -92 0" />
              </defs>
              <circle cx="60" cy="60" r="58" />
              <text>
                <textPath href="#forno-stamp" textLength="284">
                  {content.stamp}
                </textPath>
              </text>
              <text x="60" y="68" className={styles.stampCore}>
                {flavors.length > 0 ? "220°" : ""}
              </text>
            </svg>
          </div>
        </div>

        {/* ato 2: a fatia sobe e o queijo estica */}
        <div className={clsx(styles.act, styles.slice)} data-act="slice">
          <div className={styles.sliceCopy}>
            <h3 className={clsx("t-display", styles.big)}>{content.slice.title}</h3>
            <p className={clsx("t-serif", styles.note)}>{content.slice.text}</p>
            <p className={clsx("t-mono", styles.hint)}>{content.slice.hint}</p>
          </div>
          <div className={styles.mouth} data-mouth>
            <FrameSequence ref={seq} frames={content.slice.frames} />
          </div>
        </div>

        {/* ato 3: toca-discos de sabores */}
        <div className={clsx(styles.act, styles.deck)} data-act="deck">
          <header className={styles.deckHead}>
            <h3 className={clsx("t-display", styles.deckTitle)}>{content.flavors.title}</h3>
            <p className={styles.deckIntro}>{content.flavors.intro}</p>
          </header>

          <div className={styles.platter} aria-hidden="true" data-platter />
          <svg className={styles.arm} viewBox="0 0 120 260" aria-hidden="true" data-arm>
            <circle cx="88" cy="30" r="24" />
            <circle cx="88" cy="30" r="9" className={styles.armPin} />
            <path d="M88 30 L92 150 Q92 168 78 182 L42 222" />
            <rect x="18" y="214" width="34" height="20" rx="4" transform="rotate(-48 35 224)" />
          </svg>

          <ul className={styles.flavorList} role="list">
            {flavors.map((product, index) => (
              <li key={product.id} className={styles.flavor} data-flavor={index}>
                <div className={styles.record} data-record>
                  {product.cutout ? (
                    <div className={styles.spin} data-spin>
                      <Media asset={product.cutout} sizes="(min-width: 1024px) 40vw, 70vw" fill />
                    </div>
                  ) : null}
                </div>
                <article className={styles.card} data-card aria-labelledby={`sabor-${product.id}`}>
                  <p className="t-mono">
                    {pad(index + 1)} / {pad(flavors.length)}
                  </p>
                  <h4 id={`sabor-${product.id}`} className={clsx("t-display", styles.name)}>
                    {product.name}
                  </h4>
                  <p className={clsx("t-serif", styles.tagline)}>{product.tagline}</p>
                  <ul className={styles.ingredients} role="list">
                    {product.ingredients.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p className={styles.price}>
                    <span className="t-mono">{content.flavors.priceFrom}</span>
                    <strong>{formatMoney(product.price)}</strong>
                    <span className="t-mono">{content.flavors.priceNote}</span>
                  </p>
                  <div className={styles.actions}>
                    <Button
                      size="lg"
                      onClick={(event) =>
                        add(
                          product,
                          event.currentTarget.closest("[data-flavor]")?.querySelector<HTMLElement>("[data-spin]") ?? null,
                        )
                      }
                    >
                      {content.flavors.add}
                    </Button>
                    <TransitionLink href={`/cardapio/${product.slug}`} className={clsx("t-mono", styles.customize)}>
                      {content.flavors.customize}
                    </TransitionLink>
                  </div>
                </article>
              </li>
            ))}
          </ul>

          <div className={styles.dots} role="group" aria-label={content.flavors.pick}>
            {flavors.map((product, index) => (
              <button
                key={product.id}
                type="button"
                className={styles.dot}
                data-goto={index}
                aria-label={`${content.flavors.pick}: ${product.name}`}
              >
                {pad(index + 1)}
              </button>
            ))}
          </div>
        </div>

        {/* ato 4: massa e borda de perto */}
        <div className={clsx(styles.act, styles.textures)} data-act="textures">
          <h3 className={clsx("t-display", styles.texturesTitle)}>{content.textures.title}</h3>
          <ul className={styles.lenses} role="list">
            {content.textures.items.map((item) => (
              <li key={item.id} className={styles.lensItem}>
                <div className={styles.lens} data-lens>
                  <div className={styles.lensInner} data-lens-image>
                    <Media asset={item.image} sizes="(min-width: 1024px) 34vw, 70vw" fill />
                  </div>
                </div>
                <p className={clsx("t-display", styles.lensLabel)}>{item.label}</p>
                <p className={clsx("t-serif", styles.lensNote)}>{item.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
