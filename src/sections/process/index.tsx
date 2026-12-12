"use client";
/** Preparo (S2): cinco passos em cena cheia, smash em frames, cronômetro e temperatura no scroll. */
import clsx from "clsx";
import { useRef, useState } from "react";
import type { SectionProps } from "@/components/layout/SectionShell";
import { FrameSequence, type FrameSequenceHandle } from "@/components/media/FrameSequence";
import { LazyVideo } from "@/components/media/LazyVideo";
import { Media } from "@/components/media/Media";
import { processContent } from "@/content/sections/process";
import { useSectionMotion } from "@/lib/motion";
import { clock, frameUrl, processTimeline } from "./animation";
import styles from "./process.module.css";

const { title, steps, wrapped, labels } = processContent;

export function ProcessSection({ meta }: SectionProps) {
  const root = useRef<HTMLDivElement>(null);
  const sequence = useRef<FrameSequenceHandle>(null);
  const [active, setActive] = useState(0);

  useSectionMotion(root, (conditions) =>
    processTimeline(root.current!, conditions, {
      steps,
      onStep: setActive,
      onFrames: (p) => sequence.current?.setProgress(p),
    }),
  );

  return (
    <div ref={root} className={styles.root} data-chapter-mark={meta.chapter}>
      <div className={styles.stage} data-stage>
        <h2 className={clsx("t-display", styles.title)}>{title}</h2>

        <ol className={styles.steps}>
          {steps.map((step, i) => (
            <li key={step.id} className={styles.step} data-step={step.transition}>
              <div className={styles.media}>
                <div
                  className={styles.mediaInner}
                  data-media
                  // o primeiro frame fica por baixo do canvas: o passo nunca entra em preto
                  style={step.media.frames ? { backgroundImage: `url(${frameUrl(step.media.frames, 0)})` } : undefined}
                >
                  {step.media.frames ? (
                    <FrameSequence ref={sequence} frames={step.media.frames} />
                  ) : (
                    step.media.video && <LazyVideo video={step.media.video} playing={active === i} />
                  )}
                </div>
              </div>
              <div className={styles.copy} data-copy>
                <h3 className={clsx("t-display", styles.name)} data-name>
                  {step.title}
                </h3>
                <p className={clsx("t-serif", styles.caption)} data-caption>
                  {step.caption}
                </p>
                <p className={clsx("t-mono", styles.readout)}>
                  {clock(step.seconds)} · {labels.temperature.toLowerCase()} {step.temperature}°
                </p>
              </div>
            </li>
          ))}
        </ol>

        <svg className={styles.steam} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {["M22 112 C10 86 36 70 22 46 S 30 14 24 -8", "M52 114 C66 90 40 72 54 50 S 42 16 56 -10", "M80 112 C68 88 92 70 78 48 S 88 16 80 -8"].map(
            (d) => (
              <path key={d} d={d} data-steam />
            ),
          )}
        </svg>

        <div className={styles.wrapped} data-wrapped>
          <Media asset={wrapped.image} sizes="100vw" fill />
          <div className={styles.wrappedCopy}>
            <p className={clsx("t-display", styles.wrappedTitle)} data-wrapped-title>
              {wrapped.title}
            </p>
            <p className={clsx("t-serif", styles.caption)}>{wrapped.text}</p>
          </div>
        </div>

        <div className={styles.glow} aria-hidden="true" />

        <div className={styles.hud}>
          <dl className={styles.gauges}>
            <div>
              <dt className="t-mono">{labels.timer}</dt>
              <dd className="t-mono" data-timer>
                {clock(steps[0].seconds)}
              </dd>
            </div>
            <div>
              <dt className="t-mono">{labels.temperature}</dt>
              <dd className="t-mono">
                <span data-temp>{steps[0].temperature}</span>°
              </dd>
            </div>
          </dl>
          <p className={clsx("t-mono", styles.seal)}>{labels.seal}</p>
        </div>

        <ol className={clsx("t-mono", styles.rail)} aria-hidden="true">
          {steps.map((step, i) => (
            <li key={step.id} data-on={active === i || undefined}>
              {step.title}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
