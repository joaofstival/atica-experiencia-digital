/**
 * Wordmark da marca. Dono: S1.
 * O texto vem de content/brand.ts (brand.logo). S1 desenha a cedilha-gota do Ç.
 *
 * - `decorative`: use dentro de um link que já tem nome acessível.
 */
import clsx from "clsx";
import { brand } from "@/content/brand";
import styles from "./Logo.module.css";

export function Logo({ className, decorative = false }: { className?: string; decorative?: boolean }) {
  return (
    <span
      className={clsx(styles.logo, className)}
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": brand.logo.alt })}
    >
      {brand.logo.wordmark}
    </span>
  );
}
