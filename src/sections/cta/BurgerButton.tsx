"use client";
/** Botão em forma de hambúrguer: as camadas se prensam e só então levam ao pedido. */
import { useRef, type MouseEvent } from "react";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { gsap } from "@/lib/gsap";
import { ease, isReducedMotion } from "@/lib/motion";
import styles from "./cta.module.css";

export function BurgerButton({ href, label }: { href: string; label: string }) {
  const art = useRef<SVGSVGElement>(null);
  const busy = useRef(false);
  /* depois de prensar, o próprio link é clicado de novo para a transição dele valer */
  const passThrough = useRef(false);

  const press = (event: MouseEvent<HTMLAnchorElement>) => {
    if (passThrough.current) {
      passThrough.current = false;
      return;
    }
    // cmd/ctrl-clique e movimento reduzido: navegação normal
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || isReducedMotion()) return;
    event.preventDefault();
    const link = event.currentTarget;
    if (busy.current || !art.current) return;
    busy.current = true;
    const layers = art.current.querySelectorAll("[data-layer]");
    gsap
      .timeline({
        onComplete: () => {
          busy.current = false;
          passThrough.current = true;
          link.click();
          gsap.set([art.current, ...layers], { clearProps: "all" });
        },
      })
      .to(layers, { y: (i: number) => [0, 12, 24, 36, 48][i] ?? 0, duration: 0.16, ease: "power3.in" })
      .to(art.current, { scaleY: 0.6, scaleX: 1.24, transformOrigin: "50% 100%", duration: 0.5, ease: ease.smash }, 0.08)
      .to({}, { duration: 0.08 });
  };

  return (
    <TransitionLink href={href} className={styles.burger} onClick={press} aria-label={label} data-cursor={label}>
      {/* traço chapado: cores da marca e contorno, sem brilho nem sombra */}
      <svg ref={art} viewBox="0 0 360 290" aria-hidden="true">
        {/* camadas de baixo para cima; data-layer na ordem em que descem ao prensar */}
        <g data-layer="pao-de-baixo" className={styles.l5}>
          <path d="M38 242h284v4c0 20-16 34-38 34H76c-22 0-38-14-38-34Z" fill="var(--c-papel)" />
        </g>
        <g data-layer="carne" className={styles.l4}>
          <rect x="24" y="186" width="312" height="52" rx="26" fill="var(--c-carvao)" />
        </g>
        <g data-layer="queijo" className={styles.l3}>
          <path d="M36 168h288v20h-12l-18 28-18-28H84l-18 28-18-28H36Z" fill="var(--c-cheddar)" />
        </g>
        <g data-layer="folha" className={styles.l2}>
          <rect x="44" y="148" width="272" height="18" rx="9" fill="var(--c-tomate)" />
          <path
            d="M32 134h296v8q-18.5 20-37 0-18.5 20-37 0-18.5 20-37 0-18.5 20-37 0-18.5 20-37 0-18.5 20-37 0-18.5 20-37 0-18.5 20-37 0Z"
            fill="var(--c-picles)"
          />
        </g>
        <g data-layer="pao-de-cima" className={styles.l1}>
          <path d="M34 132C34 62 98 20 180 20s146 42 146 112Z" fill="var(--c-papel)" />
          {[
            [116, 68, -28], [164, 50, 10], [214, 62, 32], [256, 90, 48],
            [100, 100, -44], [150, 90, 20], [198, 98, -16], [240, 112, 8],
          ].map(([x, y, r]) => (
            <path key={`${x}-${y}`} d="M-7 0h14" transform={`translate(${x} ${y}) rotate(${r})`} />
          ))}
        </g>
      </svg>
      <span className={styles.burgerLabel} aria-hidden="true">
        {label}
      </span>
    </TransitionLink>
  );
}
