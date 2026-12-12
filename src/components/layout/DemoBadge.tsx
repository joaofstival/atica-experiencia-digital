/**
 * Selo "marca fictícia · demonstração": um chip no centro do cabeçalho (área que não
 * cobre conteúdo) que abre o texto completo ao tocar. Dono: S5.
 * Texto em content/brand.ts → demo. Some quando brand.demo.enabled = false, e também
 * enquanto a comanda ou um painel estiverem abertos (regra no CSS).
 */
import { brand } from "@/content/brand";
import { demoBadgeContent } from "@/content/sections/footer";
import styles from "./DemoBadge.module.css";

export function DemoBadge() {
  if (!brand.demo.enabled) return null;
  return (
    <details className={styles.badge}>
      <summary aria-label={brand.demo.notice}>
        <span className={styles.chip}>
          <span className={styles.short}>{demoBadgeContent.short}</span>
          <span className={styles.full}>{brand.demo.notice}</span>
        </span>
      </summary>
      <div className={styles.panel}>
        <p>
          <strong>{brand.demo.notice}</strong>
        </p>
        <p>{brand.demo.detail}</p>
      </div>
    </details>
  );
}
