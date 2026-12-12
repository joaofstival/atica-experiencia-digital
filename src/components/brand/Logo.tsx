/**
 * Wordmark da marca. Dono: S1.
 * O texto vem de content/brand.ts (brand.logo). A cedilha do Ç é desenhada como uma gota:
 * se o wordmark do cliente não tiver Ç, o texto sai como está.
 *
 * - `decorative`: use dentro de um link que já tem nome acessível.
 * - Cor da gota: --logo-drop (padrão: --accent do tema).
 */
import clsx from "clsx";
import { brand } from "@/content/brand";
import { Drop } from "./Drop";
import styles from "./Logo.module.css";

export function Logo({ className, decorative = false }: { className?: string; decorative?: boolean }) {
  const parts = brand.logo.wordmark.split(/ç/i);
  return (
    <span
      className={clsx(styles.logo, className)}
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": brand.logo.alt })}
    >
      {parts.map((part, index) => (
        <span key={index}>
          {index > 0 ? (
            <span className={styles.cedilla}>
              C
              <Drop className={styles.drop} />
            </span>
          ) : null}
          {part}
        </span>
      ))}
    </span>
  );
}
