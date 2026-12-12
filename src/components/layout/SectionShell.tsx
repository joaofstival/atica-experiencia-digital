/**
 * Moldura de cada seção da home (Fase 0 — não editar nas sessões).
 *
 * O app/page.tsx envolve cada seção registrada com este componente, que aplica:
 * id (âncora), data-section, data-theme (cores via [data-theme] e ThemeScroller),
 * data-chapter e data-label (lidos pelo índice lateral).
 * A seção em si (sections/<nome>/index.tsx) recebe `meta` por props e NÃO renderiza <section>.
 */
import type { ReactNode } from "react";
import type { SectionMeta } from "@/content/types";

export interface SectionProps {
  meta: SectionMeta;
}

export function SectionShell({ meta, children }: { meta: SectionMeta; children: ReactNode }) {
  return (
    <section
      id={meta.id}
      data-section={meta.id}
      data-theme={meta.theme}
      data-chapter={meta.chapter}
      data-label={meta.label}
      aria-label={meta.label}
      style={{ position: "relative" }}
    >
      {children}
    </section>
  );
}
