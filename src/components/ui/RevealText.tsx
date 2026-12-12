"use client";
/**
 * Texto revelado por linhas, palavras ou letras atrás de uma máscara (SplitText).
 * API final da Fase 0; dono: S4.
 *
 * Use com parcimônia: cada seção tem o próprio gesto (docs/ART-DIRECTION.md).
 * Com movimento reduzido o texto aparece pronto.
 *
 *   <RevealText as="h2" split="words" className="t-display">Queijo sem dó.</RevealText>
 */
import { useRef } from "react";
import type { ElementType, ReactNode } from "react";
import { gsap, SplitText } from "@/lib/gsap";
import { ease, useSectionMotion } from "@/lib/motion";

type Tag = "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div" | "blockquote" | "li";

export interface RevealTextProps {
  as?: Tag;
  children: ReactNode;
  split?: "lines" | "words" | "chars";
  className?: string;
  id?: string;
  /** início do ScrollTrigger (padrão: "top 85%") */
  start?: string;
  delay?: number;
  stagger?: number;
}

export function RevealText({
  as = "p",
  children,
  split = "lines",
  className,
  id,
  start = "top 85%",
  delay = 0,
  stagger,
}: RevealTextProps) {
  const ref = useRef<HTMLElement>(null);

  useSectionMotion(
    ref,
    ({ reduce }) => {
      const el = ref.current;
      if (reduce || !el) return;
      SplitText.create(el, {
        type: split === "chars" ? "lines,chars" : split === "words" ? "lines,words" : "lines",
        mask: "lines",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self[split], {
            yPercent: 110,
            duration: split === "lines" ? 0.9 : 0.7,
            ease: ease.out,
            stagger: stagger ?? (split === "lines" ? 0.08 : split === "words" ? 0.035 : 0.015),
            delay,
            scrollTrigger: { trigger: el, start, once: true },
          }),
      });
    },
    [split, start, delay, stagger],
  );

  const Component = as as ElementType;
  return (
    <Component ref={ref} className={className} id={id}>
      {children}
    </Component>
  );
}
