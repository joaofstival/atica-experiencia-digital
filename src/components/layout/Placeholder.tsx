/**
 * Marcador provisório de seção (Fase 0). Cada sessão troca o seu pelo conteúdo real.
 */
import type { ReactNode } from "react";
import type { SectionMeta } from "@/content/types";
import styles from "./Placeholder.module.css";

export function Placeholder({
  meta,
  owner,
  scene,
  height = "100vh",
  children,
}: {
  meta: SectionMeta;
  owner: string;
  scene: string;
  height?: string;
  children?: ReactNode;
}) {
  return (
    <div className={styles.placeholder} style={{ minHeight: height }}>
      <p className={styles.chapter}>
        {meta.chapter} · {meta.label}
      </p>
      <p className={styles.scene}>{scene}</p>
      <p className={styles.owner}>Em construção · {owner}</p>
      {children}
    </div>
  );
}
