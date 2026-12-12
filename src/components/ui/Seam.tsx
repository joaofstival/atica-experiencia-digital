"use client";
/**
 * Costura visual entre duas seções da home. Dono: S4.
 *
 * O app/page.tsx insere <Seam> depois de cada seção que declara `seam` em
 * content/sections.ts, informando o tema de saída (`from`) e o de chegada (`to`).
 * Cada uma é um momento curto, controlado pelo scroll:
 *   gota   — cheddar escorre e esfria na cor de chegada
 *   disco  — um disco prensado, de borda rendada, abre a próxima cena
 *   fumaca — a fumaça sobe e toma a tela
 *   rasgo  — o papel de embrulho rasga e mostra o que vem
 *   corte  — um golpe de espátula, seco
 * Com movimento reduzido viram um divisor estático (sem scroll).
 */
import { useRef, type CSSProperties } from "react";
import { brand } from "@/content/brand";
import type { SeamVariant, ThemeName } from "@/content/types";
import { useSectionMotion } from "@/lib/motion";
import { seamTimeline } from "./seam-animation";
import { DripScene, PaperScene, PressScene, SliceScene, SmokeScene, StillEdge } from "./seam-scenes";
import styles from "./Seam.module.css";

export interface SeamProps {
  variant: SeamVariant;
  from: ThemeName;
  to: ThemeName;
}

const SCENES = { gota: DripScene, disco: PressScene, fumaca: SmokeScene, rasgo: PaperScene, corte: SliceScene };

export function Seam({ variant, from, to }: SeamProps) {
  const root = useRef<HTMLDivElement>(null);
  const Scene = SCENES[variant];

  useSectionMotion(root, ({ reduce }) => {
    if (reduce || !root.current) return;
    seamTimeline(root.current, variant);
  });

  return (
    // data-theme no topo e na metade de baixo: o ThemeScroller troca o fundo da página no meio da costura
    <div
      ref={root}
      aria-hidden="true"
      className={styles.seam}
      data-seam={variant}
      data-from={from}
      data-to={to}
      data-theme={from}
      style={{ "--from": brand.themes[from].bg, "--to": brand.themes[to].bg } as CSSProperties}
    >
      <div className={styles.half} data-theme={to} />
      <div className={styles.stage}>
        <Scene />
      </div>
      <StillEdge variant={variant} />
    </div>
  );
}
