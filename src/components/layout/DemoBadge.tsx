/**
 * Selo fixo "marca fictícia · demonstração". Dono: S5 (junto com brand.ts).
 * Texto em content/brand.ts → demo. Some quando brand.demo.enabled = false.
 */
import { brand } from "@/content/brand";
import styles from "./DemoBadge.module.css";

export function DemoBadge() {
  if (!brand.demo.enabled) return null;
  return (
    <details className={styles.badge}>
      <summary>{brand.demo.notice}</summary>
      <p>{brand.demo.detail}</p>
    </details>
  );
}
