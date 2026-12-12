"use client";
/**
 * Hero — dono: S1.
 *
 * Profundidade em três planos: foto escurecida → ATIÇA gigante → recorte alinhado do lanche.
 * O lanche entra com escala e desfoque enquanto o título é prensado; no scroll os ingredientes
 * surgem um a um e a câmera mergulha no lanche até a crosta ocupar a tela.
 */
import { useRef } from "react";
import { Logo } from "@/components/brand/Logo";
import { useAddToCart } from "@/components/cart/useAddToCart";
import { Media } from "@/components/media/Media";
import { Button } from "@/components/ui/Button";
import { Magnetic } from "@/components/ui/Magnetic";
import { hero } from "@/content/sections/hero";
import { useSectionMotion } from "@/lib/motion";
import { heroMotion } from "./animation";
import styles from "./hero.module.css";

const photoSizes = "(min-width: 768px) 100vw, 170vw";

export function HeroSection() {
  const root = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const addToCart = useAddToCart();

  useSectionMotion(root, (conditions) => heroMotion(root.current!, conditions, hero.dive));

  return (
    <div ref={root} className={styles.root} data-rail="collapse">
      <div className={styles.stage} data-stage>
        <div className={styles.camera}>
          <div className={styles.frame} data-frame>
            <div className={styles.plate} data-plate>
              <div className={styles.base}>
                <Media asset={hero.image} sizes={photoSizes} fill preload />
              </div>
            </div>
          </div>

          <h1 className={styles.title} data-title>
            <span data-parallax="-14">
              <Logo className={styles.wordmark} />
            </span>
          </h1>

          <div ref={photo} className={styles.frame} data-front>
            <div className={styles.plate} data-plate>
              <div className={styles.cutout}>
                <Media asset={hero.cutout} sizes={photoSizes} preload fill />
              </div>
            </div>
          </div>

          {/* só a gota do Ç passa para a frente do lanche, como molho que pingou */}
          <div className={`${styles.title} ${styles.dripping}`} data-title aria-hidden="true">
            <span data-parallax="-14">
              <Logo className={styles.wordmark} decorative />
            </span>
          </div>
        </div>

        <div className={styles.floating} aria-hidden="true">
          {hero.floating.slice(0, 5).map((item, index) => (
            <div key={index} className={styles.slot} data-slot={index} data-float>
              <div data-parallax={[34, 12, 56, 24, 8][index]}>
                <Media asset={item} sizes="(min-width: 768px) 20vw, 34vw" />
              </div>
            </div>
          ))}
        </div>

        <div className={styles.copy} data-copy>
          <div className={styles.say}>
            <p className="t-mono">{hero.eyebrow}</p>
            <p className={`t-serif ${styles.tagline}`}>{hero.tagline}</p>
          </div>
          <div className={styles.order}>
            <Magnetic>
              <Button size="lg" onClick={() => addToCart({ productId: hero.cta.productId }, { source: photo.current })}>
                {hero.cta.label}
              </Button>
            </Magnetic>
            <p className={`t-mono ${styles.hint}`}>{hero.scrollHint}</p>
          </div>
        </div>

        <div className={styles.crust} data-crust>
          <div className={styles.crustImage} data-crust-image>
            <Media asset={hero.crust} sizes="100vw" fill />
          </div>
        </div>
      </div>
    </div>
  );
}
