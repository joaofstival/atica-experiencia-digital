"use client";
/**
 * Efeito magnético: o filho se aproxima do cursor. API final da Fase 0; dono: S4.
 * Só funciona com mouse/trackpad e sem movimento reduzido. No toque, não faz nada.
 *
 *   <Magnetic><Button href="/cardapio">Ver cardápio</Button></Magnetic>
 */
import { useRef } from "react";
import type { ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { isReducedMotion, MQ } from "@/lib/motion";

export interface MagneticProps {
  children: ReactNode;
  /** 0–1: quanto o elemento acompanha o cursor */
  strength?: number;
  className?: string;
}

export function Magnetic({ children, strength = 0.3, className }: MagneticProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || isReducedMotion() || !window.matchMedia(MQ.hover).matches) return;
      const xTo = gsap.quickTo(el, "x", { duration: 0.7, ease: "elastic.out(1, 0.45)" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.7, ease: "elastic.out(1, 0.45)" });
      let rect = el.getBoundingClientRect();
      const enter = () => {
        gsap.set(el, { x: 0, y: 0 });
        rect = el.getBoundingClientRect();
      };
      const move = (event: PointerEvent) => {
        xTo((event.clientX - (rect.left + rect.width / 2)) * strength);
        yTo((event.clientY - (rect.top + rect.height / 2)) * strength);
      };
      const leave = () => {
        xTo(0);
        yTo(0);
      };
      el.addEventListener("pointerenter", enter);
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointerenter", enter);
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    },
    { scope: ref, dependencies: [strength] },
  );

  return (
    <span ref={ref} className={className} style={{ display: "inline-block" }}>
      {children}
    </span>
  );
}
