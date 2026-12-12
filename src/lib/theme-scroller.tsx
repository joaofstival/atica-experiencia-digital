"use client";
/**
 * ThemeScroller (Fase 0 — não editar nas sessões).
 *
 * Observa qual elemento [data-theme] está no centro da tela (o mais aninhado vence)
 * e anima --page-bg / --page-fg / --page-accent no <html>. Assim, seções feitas por
 * sessões diferentes passam de uma cor para outra de forma contínua.
 *
 * Também grava html[data-page-theme="<nome>"] — útil para o header se adaptar.
 * Seções podem ter elementos internos com data-theme próprio (ex.: cada lanche da vitrine).
 */
import { useEffect } from "react";
import { brand } from "@/content/brand";
import type { ThemeName } from "@/content/types";
import { gsap } from "./gsap";
import { isReducedMotion } from "./motion";

function themeDepth(el: Element): number {
  let depth = 0;
  for (let p = el.parentElement; p; p = p.parentElement) if (p.hasAttribute("data-theme")) depth++;
  return depth;
}

export function ThemeScroller() {
  useEffect(() => {
    const root = document.documentElement;
    let current: string | null = null;
    let frame = 0;

    const apply = (name: string) => {
      const tokens = brand.themes[name as ThemeName];
      if (!tokens) return;
      root.dataset.pageTheme = name;
      gsap.to(root, {
        "--page-bg": tokens.bg,
        "--page-fg": tokens.fg,
        "--page-accent": tokens.accent,
        duration: isReducedMotion() ? 0 : 0.7,
        ease: "power2.out",
        overwrite: true,
      });
    };

    const check = () => {
      frame = 0;
      const y = window.innerHeight * 0.5;
      let best: HTMLElement | null = null;
      let bestDepth = -1;
      for (const el of document.querySelectorAll<HTMLElement>("main [data-theme], footer[data-theme]")) {
        const r = el.getBoundingClientRect();
        if (r.height === 0 || r.top > y || r.bottom < y) continue;
        const depth = themeDepth(el);
        if (depth > bestDepth) {
          best = el;
          bestDepth = depth;
        }
      }
      const name = best?.dataset.theme ?? brand.defaultTheme;
      if (name !== current) {
        current = name;
        apply(name);
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };

    check();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // navegação entre rotas e seções que trocam de tema
    const observer = new MutationObserver(schedule);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["data-theme", "hidden"],
    });

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
