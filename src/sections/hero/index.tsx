/**
 * Seção "hero" — dono: S1.
 * Fase 0: marcador provisório com a foto-âncora (valida Media + imagens otimizadas).
 * Substitua pelo hero cinematográfico (docs/ARCHITECTURE.md e docs/ART-DIRECTION.md).
 */
import { Placeholder } from "@/components/layout/Placeholder";
import type { SectionProps } from "@/components/layout/SectionShell";
import { Media } from "@/components/media/Media";
import { hero } from "@/content/sections/hero";
import styles from "./hero.module.css";

export function HeroSection({ meta }: SectionProps) {
  return (
    <Placeholder meta={meta} owner="S1" scene={hero.tagline} height="100svh">
      <div className={styles.photo}>
        <Media asset={hero.image} sizes="100vw" fill preload quality={75} />
      </div>
    </Placeholder>
  );
}
