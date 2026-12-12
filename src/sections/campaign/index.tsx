"use client";
/**
 * Campanha — dono: S1.
 *
 * "FOME" gigante com a foto dentro das letras; as letras incham, um disco prensado rompe
 * e a foto toma a tela; os pôsteres são colados por cima e o letreiro entorta com a
 * velocidade do scroll.
 */
import clsx from "clsx";
import { getImageProps } from "next/image";
import { useId, useRef } from "react";
import { Drop } from "@/components/brand/Drop";
import { assetUrl, Media } from "@/components/media/Media";
import { brand } from "@/content/brand";
import { campaign } from "@/content/sections/campaign";
import { useSectionMotion } from "@/lib/motion";
import { campaignMotion } from "./animation";
import styles from "./campaign.module.css";

const inLetters = getImageProps({
  src: assetUrl(campaign.image),
  alt: "",
  width: 1920,
  height: 1440,
  quality: 75,
}).props.src;

const middle = Math.ceil(campaign.word.length / 2);
const halves = [campaign.word.slice(0, middle), campaign.word.slice(middle)];

export function CampaignSection() {
  const root = useRef<HTMLDivElement>(null);
  const clip = `palavra-${useId().replace(/[^a-z0-9]/gi, "")}`;
  useSectionMotion(root, (conditions) => campaignMotion(root.current!, conditions));

  return (
    <div ref={root} className={styles.root} data-rail="collapse">
      <div className={styles.stage} data-stage>
        <h2 className="sr-only">
          {campaign.label}: {campaign.word}
        </h2>

        <svg className={styles.word} aria-hidden="true">
          <defs>
            <clipPath id={clip}>
              <text
                className={styles.letters}
                x="50%"
                y="50%"
                dy="0.36em"
                textAnchor="middle"
                textLength="94%"
                lengthAdjust="spacingAndGlyphs"
                data-letters
              >
                {campaign.word}
              </text>
              {/* em tela estreita a palavra quebra em duas, para continuar legível */}
              {halves.map((half, index) => (
                <text
                  key={index}
                  className={styles.stacked}
                  x="50%"
                  y={index === 0 ? "34%" : "66%"}
                  dy="0.36em"
                  textAnchor="middle"
                  textLength="92%"
                  lengthAdjust="spacingAndGlyphs"
                  data-letters
                >
                  {half}
                </text>
              ))}
            </clipPath>
          </defs>
          <image href={inLetters} width="100%" height="100%" preserveAspectRatio="xMidYMid slice" clipPath={`url(#${clip})`} />
        </svg>

        <div className={styles.burst} data-burst>
          <Media asset={campaign.image} sizes="100vw" fill />
          <div className={styles.shade} data-shade />
        </div>

        <ul className={styles.posters} role="list">
          {campaign.posters.map((poster, index) => (
            <li key={poster.caption} className={styles.slot} data-poster={index}>
              <figure className={styles.poster} data-tilt>
                <div className={styles.photo}>
                  <Media asset={poster.image} sizes="(min-width: 1024px) 26vw, 62vw" fill />
                </div>
                <figcaption className={clsx("t-display", styles.caption)}>{poster.caption}</figcaption>
                <p className={clsx("t-mono", styles.sign)} aria-hidden="true">
                  <Drop className={styles.signDrop} />
                  {brand.name}
                </p>
              </figure>
            </li>
          ))}
        </ul>

        <p className={clsx("t-mono", styles.badge)}>{campaign.label}</p>

        <div className={styles.marquee} aria-hidden="true">
          <div className={styles.skew} data-skew>
            <div className={styles.track} data-track>
              {[0, 1].map((copy) => (
                <div key={copy} className={clsx("t-display", styles.run)}>
                  {[...campaign.marquee, ...campaign.marquee].map((phrase, index) => (
                    <span key={index}>
                      {phrase}
                      <Drop className={styles.runDrop} />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
