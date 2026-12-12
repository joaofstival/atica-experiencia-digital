"use client";
/** As cinco cenas da vitrine (marcação). O movimento está em animation.ts. */
import { useRef } from "react";
import type { CSSProperties, ReactNode, RefObject } from "react";
import { useAddToCart } from "@/components/cart/useAddToCart";
import { Media } from "@/components/media/Media";
import { DetailLink, PhotoAnchor } from "@/components/product/shared-photo";
import { Button } from "@/components/ui/Button";
import { showcase } from "@/content/sections/showcase";
import type { ImageAsset, Product } from "@/content/types";
import { ui } from "@/content/ui";
import { formatMoney, pad } from "@/lib/format";
import { EMBERS, LACE_POLYGON } from "./shapes";
import styles from "./showcase.module.css";

export interface SceneProps {
  product: Product;
  index: number;
  total: number;
}

const originKey = (product: Product) => `vitrine-${product.id}`;

/** Escolhas padrão dos grupos obrigatórios, para o pedido rápido. */
function quickSelections(product: Product) {
  return Object.fromEntries(
    (product.optionGroups ?? [])
      .filter((g) => g.required || g.defaultChoice)
      .map((g) => {
        const value = g.defaultChoice ?? g.choices[0]?.id;
        return [g.id, Array.isArray(value) ? value : value ? [value] : []];
      }),
  );
}

/** Nome, preço e os dois botões: igual nas cinco cenas, para o pedido estar sempre à mão. */
function Order({ product, source, children }: { product: Product; source: RefObject<HTMLElement | null>; children?: ReactNode }) {
  const addToCart = useAddToCart();
  return (
    <div className={styles.order} data-late="">
      <p className={`t-serif ${styles.tagline}`}>{product.tagline}</p>
      {children}
      <div className={styles.actions}>
        <p className={styles.price}>{formatMoney(product.price)}</p>
        <Button
          onClick={() =>
            addToCart({ productId: product.id, selections: quickSelections(product) }, { source: source.current })
          }
          className={styles.cta}
        >
          {ui.product.add}
        </Button>
        <DetailLink slug={product.slug} originKey={originKey(product)} className={styles.details}>
          {ui.product.details}
          <span className="sr-only">: {product.name}</span>
        </DetailLink>
      </div>
    </div>
  );
}

function Facts({ product }: { product: Product }) {
  return (
    <>
      <p className={styles.ingredients}>{product.ingredients.join(" · ")}</p>
      <ul role="list" className={styles.highlights}>
        {product.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  );
}

function Scene({ product, index, total, name, children }: SceneProps & { name: string; children: ReactNode }) {
  return (
    <article
      className={`${styles.scene} ${styles[name]}`}
      data-scene={index}
      data-kind={name}
      data-theme={product.theme}
      aria-labelledby={`vitrine-${product.id}-nome`}
    >
      <p className={styles.number} data-late="">
        {pad(index + 1)}/{pad(total)}
      </p>
      {children}
    </article>
  );
}

function Hero({ product, asset, className, sizes, fit = "contain", style, children }: {
  product: Product;
  style?: CSSProperties;
  asset: ImageAsset;
  className: string;
  sizes: string;
  fit?: "cover" | "contain";
  children?: ReactNode;
}) {
  return (
    <div className={className} style={style}>
      <Media asset={asset} sizes={sizes} fill style={{ objectFit: fit }} />
      <PhotoAnchor originKey={originKey(product)} />
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ 01 · Smash */

export function SmashScene(props: SceneProps) {
  const { product } = props;
  const source = useRef<HTMLDivElement>(null);
  const copy = showcase.featured;
  const textures = product.gallery ?? [];
  return (
    <Scene {...props} name="smash">
      <h3 id={`vitrine-${product.id}-nome`} className={`t-display ${styles.giant}`} data-giant="" data-late="">
        {product.name}
      </h3>
      <div className={styles.art} data-art="">
        <div ref={source} className={styles.smashHero} data-hero="">
          <div className={styles.discReveal} data-disc="">
            <Hero
              product={product}
              asset={product.image}
              className={styles.disc}
              style={{ clipPath: LACE_POLYGON }}
              sizes="(min-width: 1024px) 40vw, 90vw"
              fit="cover"
            />
          </div>
        </div>
      </div>
      <Order product={product} source={source} />

      <div className={`${styles.column} ${styles.left}`}>
        <section className={styles.feature} data-feature="0" data-late="">
          <h4>{copy.ingredientsTitle}</h4>
          <ul role="list" className={styles.lines}>
            {product.ingredients.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section className={styles.feature} data-feature="2" data-late="">
          <h4>{copy.stepsTitle}</h4>
          <ol role="list" className={styles.steps}>
            {copy.steps.map((step, i) => (
              <li key={step}>
                <span aria-hidden="true">{i + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </section>
        <section className={`${styles.feature} ${styles.ticket}`} data-feature="4" data-late="">
          <h4>{copy.specsTitle}</h4>
          <dl>
            {copy.specs.map((spec) => (
              <div key={spec.label}>
                <dt>{spec.label}</dt>
                <dd>{spec.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
      <div className={`${styles.column} ${styles.right}`}>
        <section className={styles.feature} data-feature="1" data-late="">
          <h4>{copy.highlightsTitle}</h4>
          <ul role="list" className={styles.stamps}>
            {product.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        {textures.length > 0 && (
          <section className={styles.feature} data-feature="3" data-late="">
            <h4>{copy.texturesTitle}</h4>
            <ul role="list" className={styles.textures}>
              {textures.slice(0, 3).map((asset, i) => (
                <li key={copy.textures[i] ?? i}>
                  <span className={styles.texture} style={{ clipPath: LACE_POLYGON }}>
                    <Media asset={asset} sizes="(min-width: 1024px) 8vw, 28vw" fill />
                  </span>
                  <span>{copy.textures[i]}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </Scene>
  );
}

/* ------------------------------------------------------------------ 02 · Fumaça */

export function SmokeScene(props: SceneProps) {
  const { product } = props;
  const source = useRef<HTMLDivElement>(null);
  return (
    <Scene {...props} name="smoke">
      <h3 id={`vitrine-${product.id}-nome`} className={`t-display ${styles.title}`} data-late="">
        {product.name}
      </h3>
      <div className={styles.art} data-art="">
        <p className={`t-display ${styles.ghost}`} aria-hidden="true" data-late="">
          {showcase.smoke.ghost}
        </p>
        <div ref={source} className={styles.smokeHero} data-hero="">
          <Hero product={product} asset={product.cutout ?? product.image} className={styles.fill} sizes="(min-width: 1024px) 55vw, 100vw" />
        </div>
        <div className={styles.darkness} data-darkness="" aria-hidden="true" data-late="" />
        <div className={styles.smokeLayer} aria-hidden="true" data-late="">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className={styles.embers} aria-hidden="true" data-late="">
          {EMBERS.map((ember, i) => (
            <i
              key={i}
              style={
                {
                  left: ember.left,
                  width: ember.size,
                  height: ember.size,
                  animationDelay: ember.delay,
                  animationDuration: ember.duration,
                  "--drift": ember.drift,
                } as CSSProperties
              }
            />
          ))}
        </div>
      </div>
      <p className={styles.hint} data-late="">
        <span data-hint-pointer="">{showcase.smoke.hintPointer}</span>
        <span data-hint-scroll="">{showcase.smoke.hintScroll}</span>
      </p>
      <Order product={product} source={source}>
        <Facts product={product} />
      </Order>
    </Scene>
  );
}

/* ------------------------------------------------------------------ 03 · Gota */

const DRIPS = [
  { x: "19%", w: "5.5%", h: "30%" },
  { x: "34%", w: "3.6%", h: "17%" },
  { x: "58%", w: "6.4%", h: "38%" },
  { x: "76%", w: "4.2%", h: "22%" },
];

export function DripScene(props: SceneProps) {
  const { product } = props;
  const source = useRef<HTMLDivElement>(null);
  return (
    <Scene {...props} name="drip">
      <h3 id={`vitrine-${product.id}-nome`} className={`t-display ${styles.melt}`} data-late="">
        <span className="sr-only">{product.name}</span>
        <span aria-hidden="true">
          {Array.from(showcase.drip.shout).map((letter, i) => (
            <span key={i} className={styles.letter} data-letter="">
              {letter}
              <span className={styles.letterDrip} data-letter-drip="" />
            </span>
          ))}
        </span>
      </h3>
      <div className={styles.art} data-art="">
        <div className={styles.wave} data-wave="" data-late="" aria-hidden="true">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M0 70C90 20 170 10 260 48s150 62 250 22 150-66 250-38 120 80 230 62 130-72 210-54v80H0Z" />
          </svg>
          <span />
        </div>
        <div ref={source} className={styles.dripHero} data-hero="">
          <div className={styles.dripBody} data-dip="">
            <Hero product={product} asset={product.cutout ?? product.image} className={styles.fill} sizes="(min-width: 1024px) 48vw, 100vw" />
            <div className={styles.drips} aria-hidden="true" data-late="">
              {DRIPS.map((drip) => (
                <span key={drip.x} data-drip="" style={{ left: drip.x, width: drip.w, height: drip.h }} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <p className={`t-serif ${styles.aside}`} data-late="">
        {showcase.drip.note}
      </p>
      <Order product={product} source={source}>
        <Facts product={product} />
      </Order>
    </Scene>
  );
}

/* ------------------------------------------------------------------ 04 · Explosão */

export function GardenScene(props: SceneProps) {
  const { product } = props;
  const source = useRef<HTMLDivElement>(null);
  return (
    <Scene {...props} name="garden">
      <h3 id={`vitrine-${product.id}-nome`} className={`t-display ${styles.title}`} data-late="">
        {product.name}
      </h3>
      <div className={styles.art} data-art="">
        {showcase.garden.items.map((item) => (
          <figure
            key={item.id}
            className={styles.specimen}
            data-specimen=""
            data-late=""
            data-side={item.at.x < 50 ? "left" : "right"}
            style={
              {
                "--x": item.at.x,
                "--y": item.at.y,
                "--w": item.at.w,
                "--r": `${item.at.rotate}deg`,
                "--mx": item.atMobile.x,
                "--my": item.atMobile.y,
                "--mw": item.atMobile.w,
              } as CSSProperties
            }
          >
            <div className={styles.specimenImage} data-specimen-image="">
              <Media asset={item.image} sizes="(min-width: 1024px) 14vw, 28vw" fill style={{ objectFit: "contain" }} />
            </div>
            <figcaption data-label="">
              <strong>{item.label}</strong>
              <em>{item.latin}</em>
            </figcaption>
          </figure>
        ))}
        <div ref={source} className={styles.arch} data-hero="">
          <Hero product={product} asset={product.image} className={styles.archPhoto} sizes="(min-width: 1024px) 28vw, 70vw" fit="cover" />
        </div>
      </div>
      <p className={styles.plate} data-late="">
        {showcase.garden.note}
      </p>
      <Order product={product} source={source}>
        <Facts product={product} />
      </Order>
    </Scene>
  );
}

/* ------------------------------------------------------------------ 05 · Calor */

const FLIGHTS = [
  { top: "14%", size: 18, kind: 0, spin: -28 },
  { top: "30%", size: 9, kind: 1, spin: 40 },
  { top: "66%", size: 13, kind: 1, spin: -14 },
  { top: "82%", size: 22, kind: 0, spin: 18 },
  { top: "48%", size: 7, kind: 0, spin: 62 },
];

export function HeatScene(props: SceneProps) {
  const { product } = props;
  const source = useRef<HTMLDivElement>(null);
  const heat = showcase.heat;
  const macro = product.gallery?.[1] ?? product.gallery?.[0];
  return (
    <Scene {...props} name="heat">
      <svg className={styles.filterDef} aria-hidden="true" focusable="false">
        <filter id="atica-calor" x="-8%" y="-8%" width="116%" height="116%">
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.055" numOctaves="2" seed="7" result="ar" data-turbulence="" />
          <feDisplacementMap in="SourceGraphic" in2="ar" scale="11" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <h3 id={`vitrine-${product.id}-nome`} className={`t-display ${styles.title}`} data-late="">
        {product.name}
      </h3>
      <div className={styles.art} data-art="">
        <div className={styles.track} data-track="">
          <div className={styles.panel}>
            <p className={`t-display ${styles.shout}`} aria-hidden="true" data-late="">
              {heat.shout}
            </p>
            <div ref={source} className={styles.heatHero} data-hero="">
              <Hero product={product} asset={product.cutout ?? product.image} className={`${styles.fill} ${styles.shimmer}`} sizes="(min-width: 1024px) 52vw, 100vw" />
            </div>
          </div>
          <div className={`${styles.panel} ${styles.gauge}`} data-late="">
            {macro && (
              <div className={styles.heatMacro}>
                <Media asset={macro} sizes="(min-width: 1024px) 24vw, 60vw" fill />
              </div>
            )}
            <div
              className={styles.meter}
              role="meter"
              aria-label={heat.title}
              aria-valuemin={0}
              aria-valuemax={heat.levels.length}
              aria-valuenow={heat.value}
              aria-valuetext={heat.levels[heat.value - 1]}
            >
              <p className={styles.meterTitle}>{heat.title}</p>
              <ol role="list">
                {heat.levels.map((level, i) => (
                  <li key={level} data-on={i < heat.value ? "" : undefined}>
                    <span className={styles.bar}>
                      <i data-fill={i < heat.value ? "" : undefined} />
                    </span>
                    {level}
                  </li>
                ))}
              </ol>
              <p className={styles.caption}>{heat.caption}</p>
            </div>
          </div>
        </div>
        <div className={styles.flights} aria-hidden="true" data-late="">
          {FLIGHTS.map((flight, i) => (
            <span key={i} data-flight={flight.spin} style={{ top: flight.top, width: `${flight.size}%` }}>
              <Media asset={heat.peppers[flight.kind]} sizes="20vw" />
            </span>
          ))}
        </div>
      </div>
      <Order product={product} source={source}>
        <Facts product={product} />
      </Order>
    </Scene>
  );
}

export const SCENES: Record<string, (props: SceneProps) => ReactNode> = {
  smash: SmashScene,
  fumaca: SmokeScene,
  gota: DripScene,
  explosao: GardenScene,
  calor: HeatScene,
};
