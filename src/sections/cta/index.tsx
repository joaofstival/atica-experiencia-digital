"use client";
/**
 * CTA final — dono: S5. Gesto: Smash (o botão-hambúrguer se prensa ao pedir).
 */
import clsx from "clsx";
import { useRef } from "react";
import type { SectionProps } from "@/components/layout/SectionShell";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { brand } from "@/content/brand";
import { cta as content } from "@/content/sections/cta";
import { useCartCount } from "@/lib/cart/store";
import { useSectionMotion } from "@/lib/motion";
import { ctaMotion } from "./animation";
import { BurgerButton } from "./BurgerButton";
import { OpenStatus } from "./OpenStatus";
import styles from "./cta.module.css";

export function CtaSection({ meta }: SectionProps) {
  const root = useRef<HTMLDivElement>(null);
  const count = useCartCount();
  useSectionMotion(root, (conditions) => ctaMotion(root.current!, conditions));

  return (
    <div ref={root} className={styles.root} data-chapter-root={meta.id}>
      <div className={styles.main}>
        <h2 className={clsx("t-display", styles.title)}>{content.title}</h2>
        <p className={clsx("t-serif", styles.subtitle)}>{content.subtitle}</p>
        <BurgerButton
          href={count > 0 ? content.checkoutHref : content.href}
          label={count > 0 ? content.buttonLabelWithCart : content.buttonLabel}
        />
        <OpenStatus />
      </div>

      <div className={styles.channels}>
        <h3 className="t-mono">{content.channelsTitle}</h3>
        <ul role="list" className={styles.list}>
          {brand.orderLinks.map((link) => {
            const off = link.demo || link.url === "#";
            const body = (
              <>
                <span className={clsx("t-display", styles.channelName)}>{link.label}</span>
                <span className={styles.channelNote}>{content.channelNotes[link.kind]}</span>
                {off ? <span className={styles.off}>{content.demoChannel}</span> : null}
              </>
            );
            return (
              <li key={link.id}>
                {off ? (
                  <div className={clsx(styles.channel, styles.channelOff)}>{body}</div>
                ) : (
                  <TransitionLink href={link.url} className={styles.channel}>
                    {body}
                  </TransitionLink>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
