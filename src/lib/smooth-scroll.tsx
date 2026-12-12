"use client";
/**
 * Scroll suave (Lenis) sincronizado ao ScrollTrigger (Fase 0 — não editar nas sessões).
 *
 * - Desligado com movimento reduzido (fica o scroll nativo).
 * - No toque, o Lenis mantém o scroll nativo do aparelho.
 * - Use scrollToTarget() para rolar até uma seção e lockScroll()/unlockScroll()
 *   ao abrir/fechar painéis (comanda, detalhe do produto).
 */
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsap, ScrollTrigger } from "./gsap";
import { isReducedMotion } from "./motion";

let lenis: Lenis | null = null;
let lockCount = 0;

/** Instância atual do Lenis (null com movimento reduzido). */
export const getLenis = () => lenis;

/** Rola até um seletor ("#forno"), elemento ou posição em px. */
export function scrollToTarget(
  target: string | HTMLElement | number,
  options: { offset?: number; immediate?: boolean; duration?: number } = {},
) {
  const { offset = 0, immediate = false, duration } = options;
  if (lenis) {
    lenis.scrollTo(target, { offset, immediate, duration });
    return;
  }
  let top = 0;
  if (typeof target === "number") top = target;
  else {
    const el = typeof target === "string" ? document.querySelector<HTMLElement>(target) : target;
    if (!el) return;
    top = el.getBoundingClientRect().top + window.scrollY + offset;
  }
  window.scrollTo({ top, behavior: immediate || isReducedMotion() ? "auto" : "smooth" });
}

/** Trava o scroll da página. As chamadas são contadas (abra/feche em pares). */
export function lockScroll() {
  lockCount += 1;
  if (lockCount > 1) return;
  lenis?.stop();
  document.documentElement.classList.add("is-scroll-locked");
}

export function unlockScroll() {
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount > 0) return;
  lenis?.start();
  document.documentElement.classList.remove("is-scroll-locked");
}

export function SmoothScroll() {
  useEffect(() => {
    let instance: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;

    if (!isReducedMotion()) {
      instance = new Lenis({ lerp: 0.11, wheelMultiplier: 1, anchors: true, autoRaf: false });
      lenis = instance;
      instance.on("scroll", ScrollTrigger.update);
      tick = (time: number) => instance?.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    // posições mudam quando fontes e imagens terminam de carregar
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh).catch(() => {});
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      if (tick) gsap.ticker.remove(tick);
      instance?.destroy();
      if (lenis === instance) lenis = null;
    };
  }, []);

  return null;
}

/** Recalcula os ScrollTriggers depois de cada navegação. Fica dentro de <Suspense> no layout. */
export function ScrollRefreshOnRoute() {
  const pathname = usePathname();
  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    return () => window.clearTimeout(id);
  }, [pathname]);
  return null;
}
