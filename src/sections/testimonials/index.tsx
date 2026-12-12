"use client";
/**
 * Depoimentos FICTÍCIOS — dono: S5. Gesto: Balanço.
 * Comandas penduradas num trilho: balançam com a velocidade do scroll e
 * "imprimem" o texto ao chegar perto do centro. A última leva ao pedido.
 */
import clsx from "clsx";
import { useRef } from "react";
import type { SectionProps } from "@/components/layout/SectionShell";
import { testimonials as content } from "@/content/sections/testimonials";
import { useSectionMotion } from "@/lib/motion";
import { railMotion } from "./animation";
import styles from "./testimonials.module.css";

export function TestimonialsSection({ meta }: SectionProps) {
  const root = useRef<HTMLDivElement>(null);
  useSectionMotion(root, (conditions) => railMotion(root.current!, conditions));

  return (
    <div ref={root} className={styles.root} data-chapter-root={meta.id}>
      <div className={styles.stage} data-stage>
        <header className={styles.head}>
          <h2 className={clsx("t-display", styles.title)}>{content.title}</h2>
          <p className={styles.notice}>{content.notice}</p>
        </header>

        <div className={styles.rail} data-rail>
          <ul className={styles.track} role="list" data-track>
            {content.items.map((item) => (
              <li key={item.id} className={styles.slot}>
                <figure className={styles.ticket} data-ticket>
                  <span className={styles.clip} aria-hidden="true" />
                  <div className={styles.paper}>
                    <p className={styles.order}>{item.order}</p>
                    <div className={styles.print} data-print>
                      <blockquote className={clsx("t-serif", styles.quote)}>{item.text}</blockquote>
                      <figcaption className={styles.name}>
                        {content.orderedBy} {item.name}
                      </figcaption>
                    </div>
                    <p className={styles.stamp}>{content.stamp}</p>
                  </div>
                </figure>
              </li>
            ))}
            <li className={styles.slot}>
              <div className={clsx(styles.ticket, styles.last)} data-ticket>
                <span className={styles.clip} aria-hidden="true" />
                <a className={styles.paper} href={content.next.href} data-cursor={content.next.label}>
                  <span className={styles.order}>{content.next.title}</span>
                  <span className={clsx("t-display", styles.nextLabel)}>{content.next.label}</span>
                  <span className={clsx("t-serif", styles.quote)}>{content.next.text}</span>
                </a>
              </div>
            </li>
          </ul>
        </div>

        <p className={clsx("t-mono", styles.hint)}>
          <span className={styles.hintScroll}>{content.hint}</span>
          <span className={styles.hintSwipe}>{content.swipeHint}</span>
        </p>
      </div>
    </div>
  );
}
