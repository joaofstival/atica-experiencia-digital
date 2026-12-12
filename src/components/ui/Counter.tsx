"use client";
/**
 * Número que conta até o valor quando entra na tela. API final da Fase 0; dono: S4.
 * O valor final fica sempre disponível para leitores de tela.
 * Lembre: números de demonstração precisam do selo "dados ilustrativos" na seção.
 *
 *   <Counter value={180} suffix="°C" />
 */
import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { formatNumber } from "@/lib/format";
import { useSectionMotion } from "@/lib/motion";

export interface CounterProps {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  /** segundos */
  duration?: number;
  className?: string;
  start?: string;
}

export function Counter({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1.6,
  className,
  start = "top 90%",
}: CounterProps) {
  const root = useRef<HTMLSpanElement>(null);
  const digits = useRef<HTMLSpanElement>(null);
  const text = (v: number) => `${prefix}${formatNumber(v, decimals)}${suffix}`;
  const finalText = text(value);

  useSectionMotion(
    root,
    ({ reduce }) => {
      const el = digits.current;
      if (!el || reduce) return;
      const state = { v: 0 };
      el.textContent = text(0);
      gsap.to(state, {
        v: value,
        duration,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start, once: true },
        onUpdate: () => {
          el.textContent = text(state.v);
        },
      });
      return () => {
        el.textContent = text(value);
      };
    },
    [value, decimals, prefix, suffix, duration, start],
  );

  return (
    <span ref={root} className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      <span ref={digits} aria-hidden="true">
        {finalText}
      </span>
      <span className="sr-only">{finalText}</span>
    </span>
  );
}
