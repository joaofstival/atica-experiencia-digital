"use client";
/** Ingredientes (S2): um palco fixo com voo em arco, galeria horizontal por capítulo e corte de faca. */
import clsx from "clsx";
import { useRef } from "react";
import type { CSSProperties } from "react";
import type { SectionProps } from "@/components/layout/SectionShell";
import { LazyVideo } from "@/components/media/LazyVideo";
import { Media } from "@/components/media/Media";
import { ingredients, type IngredientChapter } from "@/content/sections/ingredients";
import { pad } from "@/lib/format";
import { useSectionMotion } from "@/lib/motion";
import { ingredientsTimeline } from "./animation";
import { MaskDefs, MASKS } from "./Masks";
import styles from "./ingredients.module.css";

const { flyers, chapters, cut } = ingredients;

/** traços de molho que acompanham o voo (viewBox 1440×900) */
const SWOOSHES = [
  { color: "var(--c-brasa)", d: "M-40 640 C 180 520, 320 760, 520 640 S 700 420, 610 330" },
  { color: "var(--c-cheddar)", d: "M1480 250 C 1290 180, 1190 430, 1010 380 S 820 160, 900 90" },
  { color: "var(--c-brasa)", d: "M960 880 C 1010 720, 1190 800, 1240 660 S 1360 520, 1490 560" },
];

function Shape({ chapter, kind }: { chapter: IngredientChapter; kind: "main" | "side" }) {
  const hasBoth = Boolean(chapter.video && chapter.macro);
  if (kind === "side" && !hasBoth) return null;
  const useVideo = kind === "main" ? Boolean(chapter.video) : false;
  return (
    <div className={clsx(styles.shape, styles[kind])} data-shape={kind}>
      <div className={styles.clip} style={{ clipPath: `url(#ing-${chapter.mask})` }}>
        <div className={styles.zoom} data-zoom>
          {useVideo && chapter.video ? (
            <LazyVideo video={chapter.video} />
          ) : (
            chapter.macro && <Media asset={chapter.macro} sizes="(min-width: 1024px) 45vw, 85vw" fill />
          )}
        </div>
      </div>
      {kind === "main" && (
        <svg className={styles.outline} viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true">
          <path d={MASKS[chapter.mask]} data-outline />
          {chapter.mask === "folha" && <path d="M0.05 0.95 C0.3 0.7 0.55 0.45 0.9 0.1" data-outline />}
        </svg>
      )}
    </div>
  );
}

export function IngredientsSection({ meta }: SectionProps) {
  const root = useRef<HTMLDivElement>(null);
  useSectionMotion(root, (conditions) => ingredientsTimeline(root.current!, conditions));

  return (
    <div ref={root} className={styles.root} data-chapter-mark={meta.chapter}>
      <MaskDefs />
      <div className={styles.stage} data-stage>
        <div className={styles.flight} data-flight>
          <h2 className={clsx("t-display", styles.title)} data-title>
            {ingredients.title}
          </h2>
          <svg className={styles.swooshes} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            {SWOOSHES.map((s) => (
              <path key={s.d} d={s.d} style={{ stroke: s.color }} data-swoosh />
            ))}
          </svg>
          <div className={styles.hero}>
            <div data-hero>
              <Media asset={ingredients.hero} sizes="(min-width: 1024px) 46vw, 90vw" className={styles.heroImg} />
            </div>
          </div>
          {flyers.map((f) => (
            <div
              key={f.id}
              className={styles.flyer}
              data-flyer
              data-spin={f.spin}
              data-bend={f.bend}
              style={
                {
                  "--x": `${f.desktop.x}%`,
                  "--y": `${f.desktop.y}%`,
                  "--w": `${f.desktop.w}vw`,
                  "--mx": `${f.mobile.x}%`,
                  "--my": `${f.mobile.y}%`,
                  "--mw": `${f.mobile.w}vw`,
                } as CSSProperties
              }
            >
              <div data-fly>
                <Media asset={{ ...f.image, alt: "" }} sizes="(min-width: 1024px) 20vw, 40vw" className={styles.flyerImg} />
              </div>
            </div>
          ))}
          <p className={clsx("t-serif", styles.intro)} data-intro>
            {ingredients.intro}
          </p>
        </div>

        <div className={styles.gallery} data-gallery>
          <div className={styles.track} data-track>
            {chapters.map((chapter, i) => (
              <article key={chapter.id} className={clsx(styles.panel, styles[chapter.mask])} data-panel>
                <div className={styles.figure}>
                  <Shape chapter={chapter} kind="main" />
                  <Shape chapter={chapter} kind="side" />
                </div>
                <div className={styles.text}>
                  <p className={clsx("t-mono", styles.index)}>
                    {pad(i + 1)} / {pad(chapters.length)}
                  </p>
                  <h3 className={clsx("t-display", styles.name)} data-name>
                    {chapter.title}
                  </h3>
                  <p className={clsx("t-serif", styles.body)}>{chapter.text}</p>
                </div>
              </article>
            ))}
          </div>
          <p className={clsx("t-mono", styles.disclaimer)}>{ingredients.disclaimer}</p>
        </div>

        <div className={styles.slice} data-slice>
          <div className={styles.reveal}>
            <h3 className={clsx("t-display", styles.cutTitle)} data-cut-title>
              {cut.title}
            </h3>
            <p className={clsx("t-serif", styles.cutText)}>{cut.text}</p>
          </div>
          {(["upper", "lower"] as const).map((half) => (
            <div key={half} className={clsx(styles.half, styles[half])} data-half={half} aria-hidden="true">
              <Media asset={cut.image} sizes="100vw" fill />
              <span className={clsx("t-display", styles.cutLabel)}>{cut.label}</span>
            </div>
          ))}
          <svg className={styles.blade} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M-2 62.9 L102 37.1" data-blade />
          </svg>
        </div>
      </div>
    </div>
  );
}
