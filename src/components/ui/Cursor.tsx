"use client";
/**
 * Cursor customizado. Dono: S4.
 *
 * Contrato: qualquer elemento com data-cursor="Texto" mostra esse rótulo num disco
 * rendado (a beira de um smash) que acompanha o mouse. O cursor do sistema continua lá.
 * Só com mouse/trackpad; nunca no toque nem com movimento reduzido.
 */
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { MQ, useMediaQuery, useReducedMotion } from "@/lib/motion";
import styles from "./Cursor.module.css";

export function Cursor() {
  const canHover = useMediaQuery(MQ.hover);
  const reduce = useReducedMotion();
  if (!canHover || reduce) return null;
  return <CursorDisc />;
}

function CursorDisc() {
  const root = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current;
    const label = text.current;
    if (!el || !label) return;
    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });
    const point = { x: -200, y: -200, seen: false };
    let frame = 0;

    const read = (node: Element | null) => {
      const value = node?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "";
      if (value) label.textContent = value;
      el.toggleAttribute("data-on", Boolean(value));
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      if (!point.seen) {
        gsap.set(el, { x: event.clientX, y: event.clientY });
        point.seen = true;
      }
      point.x = event.clientX;
      point.y = event.clientY;
      xTo(point.x);
      yTo(point.y);
      read(event.target instanceof Element ? event.target : null);
    };
    // ao rolar, o elemento sob o mouse muda sem o mouse se mexer
    const scroll = () => {
      if (frame || !point.seen) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        read(document.elementFromPoint(point.x, point.y));
      });
    };
    const down = () => el.setAttribute("data-down", "");
    const up = () => {
      el.removeAttribute("data-down");
      scroll();
    };
    const leave = () => el.removeAttribute("data-on");

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={root} className={styles.cursor} aria-hidden="true">
      <div className={styles.disc}>
        <span ref={text} />
      </div>
    </div>
  );
}
