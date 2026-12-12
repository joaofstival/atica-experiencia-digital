"use client";
/** Vitrine "Assinaturas": cinco lanches, cinco cenas. Dono: S3. */
import { useRef } from "react";
import type { SectionProps } from "@/components/layout/SectionShell";
import { getProduct } from "@/content/menu";
import { showcase } from "@/content/sections/showcase";
import type { Product } from "@/content/types";
import { fill } from "@/content/ui";
import { pad } from "@/lib/format";
import { useSectionMotion } from "@/lib/motion";
import { showcaseMotion, type ShowcaseControls } from "./animation";
import { SCENES, SmashScene } from "./Scenes";
import styles from "./showcase.module.css";

const items = showcase.productIds.map((id) => getProduct(id)).filter((p): p is Product => Boolean(p));

export function ShowcaseSection({ meta }: SectionProps) {
  const root = useRef<HTMLDivElement>(null);
  const controls = useRef<ShowcaseControls | null>(null);

  useSectionMotion(root, (conditions) => {
    if (!root.current) return;
    const motion = showcaseMotion(root.current, conditions);
    controls.current = motion.controls;
    return motion.cleanup;
  });

  const first = items[0];

  return (
    <div ref={root} className={styles.root}>
      <header className={styles.intro}>
        <h2 className={`t-display ${styles.heading}`}>{showcase.title}</h2>
        <p className="t-serif">{showcase.kicker}</p>
        <p className={styles.demo}>{showcase.demo}</p>
      </header>
      <div className={styles.stage} data-stage="">
        {items.map((product, index) => {
          const Scene = SCENES[product.presentation ?? ""] ?? SmashScene;
          return <Scene key={product.id} product={product} index={index} total={items.length} />;
        })}

        {/* índice fixo e miniatura do próximo (só no modo filme, desktop) */}
        <div className={styles.hud} data-hud="" data-theme={first?.theme ?? meta.theme}>
          <div className={styles.probe} data-probe="" data-theme={first?.theme ?? meta.theme} />
          <nav className={styles.index} aria-label={showcase.title}>
            <p>
              <span data-current="">{pad(1)}</span>/{pad(items.length)}
            </p>
            <ol role="list">
              {items.map((product, i) => (
                <li key={product.id}>
                  <button
                    type="button"
                    data-tick=""
                    aria-current={i === 0 ? "step" : undefined}
                    aria-label={fill(showcase.jumpLabel, { name: product.name })}
                    onClick={() => controls.current?.jump(i)}
                  />
                </li>
              ))}
            </ol>
          </nav>
          <button type="button" className={styles.next} data-next="" onClick={() => controls.current?.next()}>
            {items.map((product, i) => (
              <span key={product.id} data-next-label={i} hidden={i !== 1}>
                {fill(showcase.nextLabel, { name: product.name })}
              </span>
            ))}
          </button>
        </div>
      </div>
    </div>
  );
}
