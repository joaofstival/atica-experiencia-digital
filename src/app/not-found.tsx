/**
 * 404 — dono: S5.
 */
import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <div className={styles.page} data-theme="carvao">
      <p className="t-mono">Erro 404</p>
      <h1 className="t-display">Esse lanche saiu do cardápio.</h1>
      <p>
        <Link href="/cardapio">Ver o que está na chapa</Link>
      </p>
    </div>
  );
}
