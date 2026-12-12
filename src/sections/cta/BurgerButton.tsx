"use client";
/** Botão em forma de hambúrguer: as camadas se prensam e só então levam ao pedido. */
import { useRouter } from "next/navigation";
import { useRef, type MouseEvent } from "react";
import { gsap } from "@/lib/gsap";
import { ease, isReducedMotion } from "@/lib/motion";
import styles from "./cta.module.css";

export function BurgerButton({ href, label }: { href: string; label: string }) {
  const router = useRouter();
  const art = useRef<SVGSVGElement>(null);
  const busy = useRef(false);

  const press = (event: MouseEvent<HTMLAnchorElement>) => {
    // cmd/ctrl-clique e movimento reduzido: navegação normal
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || isReducedMotion()) return;
    event.preventDefault();
    if (busy.current || !art.current) return;
    busy.current = true;
    const layers = art.current.querySelectorAll("[data-layer]");
    gsap
      .timeline({
        onComplete: () => {
          busy.current = false;
          router.push(href);
          gsap.set([art.current, ...layers], { clearProps: "all" });
        },
      })
      .to(layers, { y: (i: number) => [0, 12, 24, 36, 48][i] ?? 0, duration: 0.16, ease: "power3.in" })
      .to(art.current, { scaleY: 0.6, scaleX: 1.24, transformOrigin: "50% 100%", duration: 0.5, ease: ease.smash }, 0.08)
      .to({}, { duration: 0.08 });
  };

  return (
    <a href={href} className={styles.burger} onClick={press} aria-label={label} data-cursor={label}>
      <svg ref={art} viewBox="0 0 360 290" aria-hidden="true">
        {/* camadas de baixo para cima; data-layer na ordem em que descem ao prensar */}
        <g data-layer="pao-de-baixo" className={styles.l5}>
          <path d="M40 232h280c5 0 8 3 7 8-5 27-31 42-61 42H94c-30 0-56-15-61-42-1-5 2-8 7-8Z" fill="#c9782b" />
          <path d="M40 232h280c5 0 8 3 7 8l-1 5H34l-1-5c-1-5 2-8 7-8Z" fill="#f3cf8c" />
        </g>
        <g data-layer="carne" className={styles.l4}>
          <path
            d="M30 196c10-12 24-4 40-10s34 2 52-4 36 4 56-1 38 6 58 0 36 2 52 2 34 4 44 15c6 8 3 18-7 20-9 2-11 12-28 12-16 0-18 7-38 6s-30 4-52 1-36 5-58 1-38 4-58 0-34 2-46-6c-12-4-21-5-23-15-3-8 2-15 8-21Z"
            fill="#4a1f0e"
          />
          <path d="M46 196c40-8 90-6 134-8s98 0 132 8" fill="none" stroke="#8a3d17" strokeWidth="6" strokeLinecap="round" />
        </g>
        <g data-layer="queijo" className={styles.l3}>
          <path
            d="M46 160h268c10 0 16 7 14 14l-22 14c-9 6-10 30-22 30s-9-22-20-24c-12-2-20 6-38 6h-52c-12 0-12 20-24 20s-8-24-22-24H82c-14 0-12 16-22 16s-6-20-14-26l-14-12c-2-7 4-14 14-14Z"
            fill="#f6a800"
          />
          <path d="M52 168h240" stroke="#ffd45c" strokeWidth="6" strokeLinecap="round" />
        </g>
        <g data-layer="folha" className={styles.l2}>
          <path
            d="M34 150c2-14 22-20 34-14 8-12 30-12 40-3 12-10 34-9 44 1 13-10 35-10 46 1 13-10 36-9 45 2 14-9 34-6 40 5 16-4 40 3 43 16 2 10-12 15-24 9-10 10-28 8-37 0-12 11-34 10-45 0-12 10-34 10-45 0-13 10-35 10-46 0-12 10-33 9-43-1-12 8-30 8-37-3-9 4-17-4-15-13Z"
            fill="#7d9a2f"
          />
        </g>
        <g data-layer="pao-de-cima" className={styles.l1}>
          <path d="M34 134C34 62 100 18 180 18s146 44 146 116c0 8-6 14-14 14H48c-8 0-14-6-14-14Z" fill="#d9892f" />
          <path d="M62 96c16-34 52-56 96-60" fill="none" stroke="#f0ac52" strokeWidth="11" strokeLinecap="round" />
          {[
            [112, 62, -24], [158, 46, 8], [206, 56, 30], [250, 78, -12], [134, 92, 16],
            [186, 82, -32], [228, 106, 12], [92, 108, 36], [278, 114, 28], [166, 116, -6],
          ].map(([x, y, r]) => (
            <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="7" ry="3.6" fill="#f9e6bd" transform={`rotate(${r} ${x} ${y})`} />
          ))}
        </g>
      </svg>
      <span className={styles.burgerLabel} aria-hidden="true">
        {label}
      </span>
    </a>
  );
}
