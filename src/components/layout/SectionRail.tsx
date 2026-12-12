"use client";
/**
 * Índice de capítulos da home. Dono: S1.
 *
 * Lê `sections` (só as com inRail), marca o capítulo que cruza o meio da tela e rola até
 * ele. No mobile vira uma barra de progresso fina no topo. Renderizado só na home.
 * Em cenas de tela cheia (elemento com data-rail="collapse" no meio da tela) ele se
 * recolhe, e volta se receber foco pelo teclado.
 */
import clsx from "clsx";
import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { Drop } from "@/components/brand/Drop";
import { sections } from "@/content/sections";
import { scrollToTarget } from "@/lib/smooth-scroll";
import styles from "./SectionRail.module.css";

const chapters = sections.filter((s) => s.inRail);

export function SectionRail() {
  const [active, setActive] = useState<string>(chapters[0]?.id ?? "");
  const [collapsed, setCollapsed] = useState(false);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const middle = window.innerHeight * 0.5;
      let current = "";
      for (const chapter of chapters) {
        const el = document.getElementById(chapter.id);
        if (el && el.getBoundingClientRect().top <= middle) current = chapter.id;
      }
      if (current) setActive(current);
      setCollapsed(
        Array.from(document.querySelectorAll('[data-rail="collapse"]')).some((el) => {
          const box = el.getBoundingClientRect();
          return box.top <= middle && box.bottom >= middle;
        }),
      );
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.current?.style.setProperty("--progress", String(max > 0 ? Math.min(1, window.scrollY / max) : 0));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const go = (event: MouseEvent<HTMLAnchorElement>, id: string, index: number) => {
    event.preventDefault();
    event.stopPropagation();
    // as cenas começam coladas no topo (o header se esconde ao descer): anula o scroll-padding
    const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    scrollToTarget(index === 0 ? 0 : `#${id}`, { offset: padding });
  };

  return (
    <>
      <nav
        className={clsx(styles.rail, collapsed && styles.collapsed)}
        aria-label="Capítulos"
      >
        <ol role="list">
          {chapters.map((chapter, index) => (
            <li key={chapter.id}>
              <a
                href={`#${chapter.id}`}
                className={styles.item}
                aria-current={active === chapter.id ? "location" : undefined}
                onClick={(e) => go(e, chapter.id, index)}
              >
                <span className={styles.label}>{chapter.label}</span>
                <span className={styles.number}>{chapter.chapter}</span>
                <Drop className={styles.drop} />
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div ref={bar} className={styles.bar} aria-hidden="true">
        <div className={styles.fill} />
        <Drop className={styles.tip} />
      </div>
    </>
  );
}
