"use client";
/**
 * Footer. Dono: S5. Gesto: Estica (o wordmark alarga até o fim da página).
 */
import clsx from "clsx";
import Link from "next/link";
import { useRef } from "react";
import { Logo } from "@/components/brand/Logo";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { brand } from "@/content/brand";
import { navigation } from "@/content/navigation";
import { footerContent as t } from "@/content/sections/footer";
import { gsap } from "@/lib/gsap";
import { useSectionMotion } from "@/lib/motion";
import styles from "./Footer.module.css";

export function Footer() {
  const root = useRef<HTMLElement>(null);
  const { address, contact, hours, social } = brand;

  useSectionMotion(root, ({ reduce }) => {
    if (reduce) return;
    const mark = root.current!.querySelector("[data-mark]");
    gsap.fromTo(
      mark,
      { "--wdth": 50 },
      {
        "--wdth": 150,
        ease: "none",
        scrollTrigger: { trigger: mark, start: "top bottom", end: "max", scrub: 0.4, refreshPriority: -1 },
      },
    );
  });

  return (
    <footer ref={root} className={styles.footer} data-theme="carvao">
      <p className={clsx("t-serif", styles.tagline)}>{brand.tagline}</p>

      <div className={styles.grid}>
        <div className={styles.address}>
          <h2 className={styles.label}>{t.address}</h2>
          <address className={styles.big}>
            {address.street}
            <br />
            {address.district}
            <br />
            {address.city}/{address.state}
          </address>
        </div>
        <div className={styles.hours}>
          <h2 className={styles.label}>{t.hours}</h2>
          <dl>
            {hours.map((slot) => (
              <div key={slot.label} className={styles.row}>
                <dt>{slot.label}</dt>
                <dd>
                  {slot.open}–{slot.close}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <h2 className={styles.label}>{t.contact}</h2>
          <p>
            {contact.phone}
            <br />
            {contact.email}
          </p>
          <p className={styles.small}>{t.contactNote}</p>
          <h2 className={clsx(styles.label, styles.gap)}>{t.social}</h2>
          <ul role="list">
            {social.map((item) => (
              <li key={item.id}>
                {item.url === "#" ? (
                  <>
                    {item.label} <span className={styles.small}>({t.placeholder})</span>
                  </>
                ) : (
                  <a href={item.url} target="_blank" rel="noreferrer">
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Rodapé">
          <h2 className={styles.label}>{t.nav}</h2>
          <ul className={styles.nav} role="list">
            {navigation.map((item) => {
              // âncora da home rola; troca de página ganha transição
              const NavLink = item.href.includes("#") ? Link : TransitionLink;
              return (
                <li key={item.href}>
                  <NavLink href={item.href}>{item.label}</NavLink>
                </li>
              );
            })}
            <li>
              <TransitionLink href="/creditos">{t.credits}</TransitionLink>
            </li>
          </ul>
        </nav>
      </div>

      <p className={styles.demo}>
        <strong>{brand.demo.notice}.</strong> {brand.demo.detail}
      </p>

      <div className={styles.mark} data-mark>
        <Logo decorative />
      </div>
    </footer>
  );
}
