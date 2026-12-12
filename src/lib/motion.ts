/**
 * Tokens e utilitários de movimento (Fase 0 — não editar nas sessões).
 */
import type { RefObject } from "react";
import { useSyncExternalStore } from "react";
import { gsap, useGSAP } from "./gsap";

/** Nomes de curva para GSAP (as CustomEase são criadas em lib/gsap.ts). */
export const ease = {
  smash: "smash",
  gota: "gota",
  empilha: "empilha",
  brasa: "brasa",
  out: "power3.out",
  inOut: "power2.inOut",
  expo: "expo.out",
} as const;

/** Durações em segundos. */
export const dur = { micro: 0.18, fast: 0.35, base: 0.6, slow: 1, cinema: 1.6 } as const;

/** Molas para Motion (motion/react). */
export const springs = {
  snappy: { type: "spring", stiffness: 520, damping: 34, mass: 0.8 },
  soft: { type: "spring", stiffness: 180, damping: 24 },
  smash: { type: "spring", stiffness: 700, damping: 18, mass: 0.7 },
} as const;

/** Breakpoints e preferências. */
export const MQ = {
  desktop: "(min-width: 1024px)",
  tablet: "(min-width: 768px) and (max-width: 1023.98px)",
  mobile: "(max-width: 767.98px)",
  reduce: "(prefers-reduced-motion: reduce)",
  hover: "(hover: hover) and (pointer: fine)",
} as const;

/** true quando o teste forçou movimento reduzido com ?motion=reduce. */
export function isForcedReduce(): boolean {
  return typeof document !== "undefined" && document.documentElement.dataset.motion === "reduce";
}

/** Movimento reduzido (preferência do sistema OU ?motion=reduce). Use fora do render. */
export function isReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return isForcedReduce() || window.matchMedia(MQ.reduce).matches;
}

/** Media query reativa e segura para hidratação. */
export function useMediaQuery(query: string, serverFallback = false): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const m = window.matchMedia(query);
      m.addEventListener("change", onChange);
      return () => m.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => serverFallback,
  );
}

const noopSubscribe = () => () => {};

/** Movimento reduzido como hook (false no servidor e na hidratação). */
export function useReducedMotion(): boolean {
  const os = useMediaQuery(MQ.reduce);
  const forced = useSyncExternalStore(noopSubscribe, isForcedReduce, () => false);
  return os || forced;
}

export interface MotionConditions {
  isDesktop: boolean;
  isTablet: boolean;
  isMobile: boolean;
  /** movimento reduzido: monte a composição final estática, sem pin e sem scrub */
  reduce: boolean;
  /** mouse/trackpad com hover (efeitos de cursor só quando true) */
  canHover: boolean;
}

/**
 * Padrão de animação de TODAS as seções: useGSAP + gsap.matchMedia().
 *
 * - Seletores em texto ficam restritos ao `scope`.
 * - O setup roda de novo quando um breakpoint muda; tudo (tweens, ScrollTriggers,
 *   SplitText) é revertido sozinho. Retorne uma função para limpezas extras.
 *
 * Exemplo:
 *   const root = useRef<HTMLDivElement>(null);
 *   useSectionMotion(root, ({ isDesktop, reduce }) => {
 *     if (reduce) return;
 *     gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top top", end: "+=200%", scrub: true, pin: true } })
 *       .from(".layer", { yPercent: -120, stagger: 0.2, ease: ease.empilha });
 *   });
 */
export function useSectionMotion(
  scope: RefObject<HTMLElement | null>,
  setup: (conditions: MotionConditions, context: gsap.Context) => void | (() => void),
  dependencies: unknown[] = [],
) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          isDesktop: MQ.desktop,
          isTablet: MQ.tablet,
          isMobile: MQ.mobile,
          reduceOS: MQ.reduce,
          canHover: MQ.hover,
        },
        (context) => {
          const c = (context.conditions ?? {}) as Record<string, boolean>;
          return setup(
            {
              isDesktop: Boolean(c.isDesktop),
              isTablet: Boolean(c.isTablet),
              isMobile: Boolean(c.isMobile),
              reduce: Boolean(c.reduceOS) || isForcedReduce(),
              canHover: Boolean(c.canHover),
            },
            context,
          );
        },
        scope,
      );
      return () => mm.revert();
    },
    { scope, dependencies },
  );
}
