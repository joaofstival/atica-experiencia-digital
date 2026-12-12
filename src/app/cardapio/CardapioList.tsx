"use client";
/**
 * /cardapio: lista editorial por categoria, com indicador que acompanha a rolagem.
 * Com mouse (desktop), a foto do item segue o cursor; no toque, vira miniatura na linha.
 */
import { motion } from "motion/react";
import { useRef, useState } from "react";
import type { CSSProperties, FocusEvent, MouseEvent, PointerEvent } from "react";
import { Media } from "@/components/media/Media";
import { DetailLink, PhotoAnchor } from "@/components/product/shared-photo";
import { categories, productsByCategory } from "@/content/menu";
import { menuPage } from "@/content/sections/showcase";
import { ui } from "@/content/ui";
import type { Product } from "@/content/types";
import { formatMoney, pad } from "@/lib/format";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { MQ, springs, useMediaQuery, useReducedMotion, useSectionMotion } from "@/lib/motion";
import { scrollToTarget } from "@/lib/smooth-scroll";
import styles from "./cardapio.module.css";

const groups = categories
  .slice()
  .sort((a, b) => a.order - b.order)
  .map((category) => ({ ...category, items: productsByCategory(category.id) }))
  .filter((group) => group.items.length > 0);

const flat = groups.flatMap((group) => group.items);

export function CardapioList() {
  const root = useRef<HTMLElement>(null);
  const float = useRef<HTMLDivElement>(null);
  const follow = useRef<{ move: (x: number, y: number, jump?: boolean) => void } | null>(null);
  const [current, setCurrent] = useState(groups[0]?.id);
  const [preview, setPreview] = useState<{ id: string; open: boolean }>({ id: flat[0]?.id ?? "", open: false });
  const reduce = useReducedMotion();
  const pointer = useMediaQuery(`${MQ.desktop} and ${MQ.hover}`);
  const floating = pointer && !reduce;

  // qual categoria está no meio da tela, e quanto dela já passou
  useSectionMotion(root, () => {
    const host = root.current!;
    host.querySelectorAll<HTMLElement>("[data-category]").forEach((section) => {
      const id = section.dataset.category as Product["category"];
      const link = host.querySelector<HTMLElement>(`[data-nav="${id}"]`);
      ScrollTrigger.create({
        trigger: section,
        start: "top 45%",
        end: "bottom 45%",
        onToggle: (self) => self.isActive && setCurrent(id),
        onUpdate: (self) => link?.style.setProperty("--progress", self.progress.toFixed(3)),
      });
    });
  });

  useSectionMotion(
    root,
    () => {
      const node = float.current;
      if (!node || !floating) return;
      const x = gsap.quickTo(node, "x", { duration: 0.55, ease: "power3.out" });
      const y = gsap.quickTo(node, "y", { duration: 0.55, ease: "power3.out" });
      const tilt = gsap.quickTo(node, "rotation", { duration: 0.7, ease: "power3.out" });
      let last = 0;
      follow.current = {
        move(px, py, jump) {
          // a foto fica ao lado do ponteiro, sem sair da tela
          const w = node.offsetWidth;
          const h = node.offsetHeight;
          const left = gsap.utils.clamp(16, window.innerWidth - w - 16, px + 32);
          const top = gsap.utils.clamp(80, window.innerHeight - h - 16, py - h / 2);
          if (jump) {
            gsap.set(node, { x: left, y: top, rotation: 0 });
            x(left, left);
            y(top, top);
          } else {
            x(left);
            y(top);
            tilt(gsap.utils.clamp(-7, 7, (px - last) * 0.35));
          }
          last = px;
        },
      };
      return () => {
        follow.current = null;
      };
    },
    [floating],
  );

  const enter = (id: string, x: number, y: number) => {
    follow.current?.move(x, y, !preview.open);
    setPreview({ id, open: true });
  };
  const leave = () => setPreview((p) => ({ ...p, open: false }));

  const goTo = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    const target = document.getElementById(`categoria-${id}`);
    if (!target) return;
    event.preventDefault();
    scrollToTarget(target.getBoundingClientRect().top + window.scrollY - 140);
  };

  return (
    <main id="conteudo" ref={root} className={styles.page} data-theme="papel" data-floating={floating ? "" : undefined}>
      <header className={styles.head}>
        <h1 className={`t-display ${styles.title}`}>{ui.menu.title}</h1>
        <p className={`t-serif ${styles.intro}`}>{ui.menu.intro}</p>
        <p className={styles.demo}>{menuPage.demo}</p>
      </header>

      <div className={styles.body}>
        <nav className={styles.nav} aria-label={menuPage.categoriesLabel}>
          <ol role="list">
            {groups.map((group, i) => (
              <li key={group.id}>
                <a
                  href={`#categoria-${group.id}`}
                  data-nav={group.id}
                  aria-current={current === group.id ? "location" : undefined}
                  onClick={(event) => goTo(event, group.id)}
                >
                  {current === group.id && (
                    <motion.span
                      layoutId="cardapio-indicador"
                      className={styles.indicator}
                      transition={reduce ? { duration: 0 } : springs.smash}
                      aria-hidden="true"
                    >
                      <i />
                    </motion.span>
                  )}
                  <span className={styles.navNumber}>{pad(i + 1)}</span>
                  <span className={styles.navLabel}>{group.label}</span>
                  <span className={styles.navCount}>{pad(group.items.length)}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className={styles.groups}>
          {groups.map((group) => (
            <section
              key={group.id}
              id={`categoria-${group.id}`}
              className={styles.category}
              data-category={group.id}
              aria-labelledby={`categoria-${group.id}-nome`}
            >
              <header className={styles.categoryHead}>
                <h2 id={`categoria-${group.id}-nome`} className={`t-display ${styles.categoryName}`}>
                  {group.label}
                </h2>
                <p className="t-serif">{group.description}</p>
              </header>
              <ul role="list" className={styles.list}>
                {group.items.map((product) => {
                  const key = floating ? `menu-float-${product.id}` : `menu-${product.id}`;
                  return (
                    <li key={product.id}>
                      <DetailLink
                        slug={product.slug}
                        originKey={key}
                        className={styles.item}
                        onPointerEnter={(e: PointerEvent) => floating && enter(product.id, e.clientX, e.clientY)}
                        onPointerMove={(e: PointerEvent) => floating && follow.current?.move(e.clientX, e.clientY)}
                        onPointerLeave={leave}
                        onFocus={(e: FocusEvent<HTMLAnchorElement>) => {
                          if (!floating || !e.currentTarget.matches(":focus-visible")) return;
                          const box = e.currentTarget.getBoundingClientRect();
                          enter(product.id, box.left + box.width * 0.55, box.top + box.height / 2);
                        }}
                        onBlur={leave}
                      >
                        <span className={styles.thumb}>
                          <Media asset={product.image} sizes="96px" fill className={product.image.cutout ? styles.cutout : undefined} />
                          <PhotoAnchor originKey={`menu-${product.id}`} />
                        </span>
                        <span className={styles.text}>
                          <span className={styles.name}>{product.name}</span>
                          <span className={styles.tagline}>{product.tagline}</span>
                          {product.badges?.length ? (
                            <span className={styles.badges}>
                              {product.badges.map((badge) => (
                                <span key={badge}>{badge}</span>
                              ))}
                            </span>
                          ) : null}
                        </span>
                        <span className={styles.price}>{formatMoney(product.price)}</span>
                      </DetailLink>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>

      <div
        ref={float}
        className={styles.float}
        data-open={floating && preview.open ? "" : undefined}
        style={{ "--count": flat.length } as CSSProperties}
        aria-hidden="true"
      >
        {floating &&
          flat.map((product) => (
            <div key={product.id} className={styles.frame} data-active={preview.id === product.id ? "" : undefined}>
              <Media
                asset={{ ...product.image, alt: "" }}
                sizes="300px"
                fill
                className={product.image.cutout ? styles.cutout : undefined}
              />
              <PhotoAnchor originKey={`menu-float-${product.id}`} />
            </div>
          ))}
        <span className={styles.cursorLabel}>{menuPage.cursorLabel}</span>
      </div>
    </main>
  );
}
