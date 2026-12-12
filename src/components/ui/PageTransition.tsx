"use client";
/**
 * Cortina entre páginas, com os motivos da marca. Dono: S4.
 * Cobre a tela, navega, e sai quando a rota nova aparece. Trabalha com <TransitionLink>.
 */
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef } from "react";
import { brand } from "@/content/brand";
import { gsap } from "@/lib/gsap";
import { registerTransition, type TransitionVariant } from "./page-transition";
import styles from "./PageTransition.module.css";

export function PageTransition() {
  return (
    <Suspense fallback={null}>
      <Curtain />
    </Suspense>
  );
}

/** disco de borda rendada, como a beira de um smash (raio 50, viewBox -55…55) */
function lacyDisc(bumps = 26) {
  let d = "";
  for (let i = 0; i <= bumps; i++) {
    const a = (i / bumps) * Math.PI * 2;
    const r = 50 + (i % 3 === 0 ? 1.2 : 0);
    const x = (Math.cos(a) * r).toFixed(2);
    const y = (Math.sin(a) * r).toFixed(2);
    d += i === 0 ? `M${x} ${y}` : `A6.6 6.6 0 0 1 ${x} ${y}`;
  }
  return `${d}Z`;
}

const DISC = lacyDisc();
/* cortina com gotas em cima e embaixo */
const DRIP =
  "M0 60 C40 60 40 20 80 20 S120 90 160 90 S200 30 250 30 S300 70 330 70 S380 0 430 0 S470 110 520 110 S560 40 610 40 S660 80 700 80 S750 10 800 10 S840 70 880 70 S940 30 1000 40 V880 C960 880 960 960 920 960 S880 900 840 900 S800 1000 760 1000 S710 890 660 890 S600 940 560 940 S520 880 470 880 S420 990 380 990 S330 900 270 900 S220 950 180 950 S120 890 80 890 S40 930 0 930 Z";

/** tempo máximo coberto, caso a rota demore ou a aba fique oculta */
const MAX_WAIT = 2500;

function Curtain() {
  const root = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const state = useRef<{ variant: TransitionVariant; covered: boolean; safety: number } | null>(null);
  const reveal = useRef<() => void>(() => {});

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);
    const layer = (variant: TransitionVariant) => q(`[data-layer="${variant}"]`)[0] as HTMLElement | SVGElement;
    let timeline: gsap.core.Timeline | null = null;

    const reset = () => {
      timeline?.kill();
      if (state.current) window.clearTimeout(state.current.safety);
      state.current = null;
      el.removeAttribute("data-active");
      gsap.set(q("[data-layer], [data-word]"), { clearProps: "all" });
    };

    const focusMain = () => {
      const main = document.getElementById("conteudo");
      if (!main) return;
      // página nova: o foco vai para o conteúdo, a não ser que ela já o tenha colocado lá dentro
      const active = document.activeElement as HTMLElement | null;
      if (active && main.contains(active) && active.checkVisibility?.()) return;
      main.setAttribute("tabindex", "-1");
      main.focus({ preventScroll: true });
      main.addEventListener("blur", () => main.removeAttribute("tabindex"), { once: true });
    };

    reveal.current = () => {
      const current = state.current;
      if (!current?.covered) return;
      current.covered = false;
      const target = layer(current.variant);
      timeline?.kill();
      timeline = gsap.timeline({
        delay: 0.08,
        onComplete: () => {
          reset();
          focusMain();
        },
      });
      timeline.to(q("[data-word]"), { opacity: 0, scaleY: 0.4, duration: 0.18, ease: "power2.in" });
      if (current.variant === "gota") timeline.to(target, { yPercent: 106, duration: 0.6, ease: "power3.inOut" }, 0.05);
      else if (current.variant === "disco")
        timeline.to(target, { scale: 0, rotate: 120, duration: 0.55, ease: "power3.inOut" }, 0.05);
      else timeline.to(target, { xPercent: 130, duration: 0.5, ease: "power4.inOut" }, 0.05);
    };

    const unregister = registerTransition(({ variant, navigate, origin }) => {
      if (state.current) return; // já há uma transição em curso
      el.setAttribute("data-active", "");
      el.dataset.variant = variant;
      const target = layer(variant);
      let navigated = false;
      const go = () => {
        if (navigated || !state.current) return;
        navigated = true;
        state.current.covered = true;
        navigate();
      };
      state.current = {
        variant,
        covered: false,
        safety: window.setTimeout(() => {
          go();
          reset();
        }, MAX_WAIT),
      };

      timeline = gsap.timeline({ onComplete: go });
      if (variant === "gota") {
        timeline.fromTo(
          target,
          { display: "block", yPercent: -106 },
          { yPercent: 0, duration: 0.55, ease: "power3.in" },
        );
      } else if (variant === "disco") {
        const x = origin?.x ?? window.innerWidth / 2;
        const y = origin?.y ?? window.innerHeight / 2;
        const reach = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
        timeline.fromTo(
          target,
          { display: "block", x, y, scale: 0, rotate: -90 },
          { scale: (reach * 2.15) / 100, rotate: 0, duration: 0.55, ease: "power3.in" },
        );
      } else {
        timeline.fromTo(
          target,
          { display: "block", xPercent: -130 },
          { xPercent: 0, duration: 0.45, ease: "power4.in" },
        );
      }
      timeline.fromTo(
        q("[data-word]"),
        { display: "block", opacity: 0, scaleY: 1.8, "--wdth": 50 },
        { opacity: 1, scaleY: 1, "--wdth": 140, duration: 0.25, ease: "smash" },
        "-=0.12",
      );
    });

    // voltar/avançar no meio da transição: solta a cortina
    window.addEventListener("popstate", reset);
    return () => {
      unregister();
      window.removeEventListener("popstate", reset);
      reset();
    };
  }, []);

  useEffect(() => {
    reveal.current();
  }, [pathname]);

  return (
    <div ref={root} className={styles.root} aria-hidden="true">
      <svg data-layer="gota" className={styles.gota} viewBox="0 0 1000 1000" preserveAspectRatio="none">
        <path d={DRIP} />
      </svg>
      <svg data-layer="disco" className={styles.disco} viewBox="-55 -55 110 110">
        <path d={DISC} />
      </svg>
      <div data-layer="corte" className={styles.corte} />
      <span data-word="" className={`t-display ${styles.word}`}>
        {brand.logo.wordmark}
      </span>
    </div>
  );
}
