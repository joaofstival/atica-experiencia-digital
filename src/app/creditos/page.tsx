/**
 * /creditos — créditos de todas as fotos e vídeos. Dono: S5.
 * A lista é montada sozinha a partir de src/content (todo ImageAsset/VideoAsset com `credit`),
 * agrupada pela área em que a mídia aparece primeiro.
 */
import clsx from "clsx";
import type { Metadata } from "next";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { Media } from "@/components/media/Media";
import { siteContent } from "@/content";
import { brand } from "@/content/brand";
import { creditsContent as t } from "@/content/sections/footer";
import { fill } from "@/content/ui";
import { collectCredits } from "@/lib/credits";
import { findThumbnails } from "./thumbnails";
import styles from "./creditos.module.css";

export const metadata: Metadata = { title: "Créditos das imagens" };

export default function CreditosPage() {
  const credits = collectCredits(siteContent);
  const thumbs = findThumbnails(siteContent);
  const areaName = (area: string) => t.areas[area] ?? area;
  const order = Object.keys(t.areas);
  const rank = (area: string) => (order.indexOf(area) + 1 || order.length + 1);
  const groups = [...new Set(credits.map((c) => c.usedIn[0]))].sort((a, b) => rank(a) - rank(b));

  return (
    <div className={styles.page} data-theme="papel">
      <header className={styles.head}>
        <p className={styles.stamp}>{brand.demo.notice}</p>
        <h1 className={clsx("t-display", styles.title)}>{t.title}</h1>
        <p className={clsx("t-serif", styles.lead)}>{t.lead}</p>
        <p className={styles.note}>
          {t.note} {fill(t.count, { n: credits.length })}.
        </p>
      </header>

      {groups.map((area) => (
        <section key={area} className={styles.group} aria-labelledby={`creditos-${area}`}>
          <h2 id={`creditos-${area}`} className={clsx("t-display", styles.area)}>
            {areaName(area)}
          </h2>
          <ul role="list" className={styles.sheet}>
            {credits
              .filter((credit) => credit.usedIn[0] === area)
              .map((credit) => {
                const thumb = thumbs.get(credit.url);
                return (
                  <li key={credit.url} className={styles.print}>
                    <div className={styles.frame}>
                      {thumb ? (
                        <Media
                          asset={thumb}
                          sizes="(min-width: 1024px) 18vw, 45vw"
                          fill
                          className={thumb.cutout ? styles.cutout : styles.photo}
                        />
                      ) : null}
                    </div>
                    <p className={styles.author}>{credit.author}</p>
                    <p className={styles.license}>
                      {credit.source} · {credit.license}
                    </p>
                    {credit.usedIn.length > 1 ? (
                      <p className={styles.license}>+ {credit.usedIn.slice(1).map(areaName).join(", ")}</p>
                    ) : null}
                    <a className={styles.link} href={credit.url} target="_blank" rel="noreferrer">
                      {t.open}
                      <span className="sr-only">: {credit.author}</span>
                    </a>
                  </li>
                );
              })}
          </ul>
        </section>
      ))}

      <p className={styles.back}>
        <TransitionLink href="/">{t.back}</TransitionLink>
      </p>
    </div>
  );
}
