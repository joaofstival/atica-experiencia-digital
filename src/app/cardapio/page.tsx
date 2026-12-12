/**
 * /cardapio — dono: S3.
 * Fase 0: lista funcional mínima. S3 implementa: categorias com indicador animado e lista
 * editorial em que a foto do item segue o cursor.
 */
import type { Metadata } from "next";
import Link from "next/link";
import { categories, productsByCategory } from "@/content/menu";
import { ui } from "@/content/ui";
import { formatMoney } from "@/lib/format";
import styles from "./cardapio.module.css";

export const metadata: Metadata = { title: ui.menu.title };

export default function CardapioPage() {
  return (
    <div className={styles.page} data-theme="papel">
      <h1 className={`t-display ${styles.title}`}>{ui.menu.title}</h1>
      <p className={styles.intro}>{ui.menu.intro}</p>
      {categories.map((category) => {
        const items = productsByCategory(category.id);
        if (items.length === 0) return null;
        return (
          <section key={category.id} aria-labelledby={`cat-${category.id}`} className={styles.category}>
            <h2 id={`cat-${category.id}`} className="t-mono">
              {category.label}
            </h2>
            <ul role="list" className={styles.list}>
              {items.map((product) => (
                <li key={product.id}>
                  <Link href={`/cardapio/${product.slug}`} className={styles.item}>
                    <span className={styles.name}>{product.name}</span>
                    <span className={styles.tagline}>{product.tagline}</span>
                    <span className={styles.price}>{formatMoney(product.price)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
