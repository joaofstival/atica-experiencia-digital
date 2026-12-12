"use client";
/**
 * A Casa — dono: S1.
 *
 * Começa na mesma crosta em que o hero terminou (espelhada, para a emenda sumir) e segue
 * como uma página editorial: as palavras acendem como brasa na leitura, fotos em tamanhos
 * diferentes andam em compassos diferentes e os números contam.
 */
import clsx from "clsx";
import { useRef } from "react";
import type { SectionProps } from "@/components/layout/SectionShell";
import { Media } from "@/components/media/Media";
import { Counter } from "@/components/ui/Counter";
import { hero } from "@/content/sections/hero";
import { manifesto, type ManifestoLine } from "@/content/sections/manifesto";
import { useSectionMotion } from "@/lib/motion";
import { manifestoMotion } from "./animation";
import styles from "./manifesto.module.css";

/** Separa a frase em palavras e marca o trecho entre *asteriscos*. */
function splitWords(text: string) {
  const words: { text: string; accent: boolean }[] = [];
  let accent = false;
  for (const raw of text.split(" ")) {
    if (raw.startsWith("*")) accent = true;
    words.push({ text: raw.replaceAll("*", ""), accent });
    if (raw.endsWith("*")) accent = false;
  }
  return words;
}

function Line({ line }: { line: ManifestoLine }) {
  return (
    <p className={clsx(styles.line, line.voice === "grito" ? ["t-display", styles.shout] : ["t-serif", styles.note])} data-line>
      {splitWords(line.text).map((word, index) => (
        <span key={index}>
          <span className={styles.word} data-word data-accent={word.accent || undefined}>
            {word.text}
          </span>{" "}
        </span>
      ))}
      {line.voice === "grito" ? (
        <span className={styles.sparks} aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
        </span>
      ) : null}
    </p>
  );
}

export function ManifestoSection({ meta }: SectionProps) {
  const root = useRef<HTMLDivElement>(null);
  useSectionMotion(root, (conditions) => manifestoMotion(root.current!, conditions));

  return (
    <div ref={root} className={styles.root}>
      <div className={styles.crust} aria-hidden="true">
        <div className={styles.crustImage}>
          <Media asset={{ ...hero.crust, alt: "" }} sizes="100vw" fill />
        </div>
      </div>

      <div className={styles.page}>
        <h2 className={clsx("t-mono", styles.kicker)}>
          {meta.chapter} · {manifesto.kicker}
        </h2>

        {manifesto.lines.map((line, index) => {
          const photo = manifesto.photos[index];
          return (
            <div key={line.text} className={styles.row} data-row={index}>
              <Line line={line} />
              {photo ? (
                <figure className={styles.figure} data-figure>
                  <div className={styles.shot}>
                    <div className={styles.shotInner} data-shot>
                      <Media asset={photo.image} sizes="(min-width: 768px) 36vw, 72vw" fill />
                    </div>
                  </div>
                  <figcaption className="t-serif">{photo.note}</figcaption>
                </figure>
              ) : null}
            </div>
          );
        })}

        <dl className={styles.stats}>
          {manifesto.stats.map((stat) => (
            <div key={stat.label} className={styles.stat}>
              <dt className="t-mono">{stat.label}</dt>
              <dd className="t-display">
                <Counter value={stat.value} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </dl>
        <p className={clsx("t-mono", styles.disclaimer)}>{manifesto.disclaimer}</p>
      </div>
    </div>
  );
}
