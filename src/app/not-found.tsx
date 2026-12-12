/**
 * 404 — dono: S5.
 */
import clsx from "clsx";
import Link from "next/link";
import { Media } from "@/components/media/Media";
import { Button } from "@/components/ui/Button";
import { notFoundContent as t } from "@/content/sections/cta";
import { pizzaContent } from "@/content/sections/pizza";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <div className={styles.page} data-theme="carvao">
      <div className={styles.copy}>
        <p className="t-mono">{t.code}</p>
        <h1 className={clsx("t-display", styles.title)}>{t.title}</h1>
        <p className={clsx("t-serif", styles.text)}>{t.text}</p>
        <div className={styles.actions}>
          <Button href="/cardapio" size="lg">
            {t.menu}
          </Button>
          <Link href="/" className="t-mono">
            {t.home}
          </Link>
        </div>
      </div>
      <div className={styles.photo}>
        <Media asset={pizzaContent.slice.frames.poster} sizes="(min-width: 1024px) 34vw, 80vw" fill />
      </div>
    </div>
  );
}
