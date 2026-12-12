"use client";
/**
 * Header. Dono: S1.
 *
 * Some ao descer e volta ao subir. No topo é transparente; rolando, ganha fundo sólido
 * com as cores do tema que está na tela (contraste garantido pelos pares de cada tema).
 * No mobile, a navegação vira um painel (foco preso, ESC, scroll travado).
 */
import clsx from "clsx";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { ComponentProps, KeyboardEvent, MouseEvent } from "react";
import { Drop } from "@/components/brand/Drop";
import { Logo } from "@/components/brand/Logo";
import { CartButton } from "@/components/cart/CartButton";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { brand } from "@/content/brand";
import { navigation } from "@/content/navigation";
import { lockScroll, scrollToTarget, unlockScroll } from "@/lib/smooth-scroll";
import styles from "./Header.module.css";

function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-page-theme"] });
  return () => observer.disconnect();
}

/** Tema da seção que está na tela (gravado em <html> pelo ThemeScroller). */
function usePageTheme(): string {
  return useSyncExternalStore(
    subscribeTheme,
    () => document.documentElement.dataset.pageTheme ?? brand.defaultTheme,
    () => brand.defaultTheme,
  );
}

/** Esconde ao rolar para baixo; mostra ao subir e no topo. */
function useHideOnScroll() {
  const [state, setState] = useState({ hidden: false, scrolled: false });
  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const check = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - last;
      // pequenas oscilações (inércia) não contam
      if (Math.abs(delta) < 6 && y > 8) return;
      last = y;
      const hidden = delta > 0 && y > 120;
      const scrolled = y > 8;
      setState((s) => (s.hidden === hidden && s.scrolled === scrolled ? s : { hidden, scrolled }));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return state;
}

/** Âncoras usam o Link comum; o que muda de página ganha a transição. */
function NavLink(props: ComponentProps<typeof Link> & { href: string }) {
  return props.href.includes("#") ? <Link {...props} /> : <TransitionLink {...props} />;
}

export function Header() {
  const { hidden, scrolled } = useHideOnScroll();
  const theme = usePageTheme();
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const afterClose = useRef<string | null>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const button = toggle.current;
    lockScroll();
    panel.current?.querySelector<HTMLElement>("a, button")?.focus();
    const desktop = window.matchMedia("(min-width: 768px)");
    const onResize = () => desktop.matches && close();
    desktop.addEventListener("change", onResize);
    return () => {
      desktop.removeEventListener("change", onResize);
      unlockScroll();
      const target = afterClose.current;
      afterClose.current = null;
      if (target) requestAnimationFrame(() => scrollToTarget(target));
      else button?.focus({ preventScroll: true });
    };
  }, [open, close]);

  const onPanelKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") return close();
    if (event.key !== "Tab") return;
    const items = panel.current?.querySelectorAll<HTMLElement>("a[href], button");
    if (!items?.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  // âncoras da própria home: fecha o painel e rola; nas outras rotas o link navega
  const onPanelLink = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("/#") && window.location.pathname === "/") {
      event.preventDefault();
      afterClose.current = href.slice(1);
    }
    close();
  };

  return (
    <>
      <header
        className={clsx(styles.header, hidden && !open && styles.hidden, scrolled && styles.scrolled)}
        data-theme={theme}
      >
        <TransitionLink href="/" className={styles.home} aria-label={`${brand.name}, início`}>
          <Logo decorative />
        </TransitionLink>
        <nav aria-label="Principal" className={styles.nav}>
          <ul role="list">
            {navigation.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href} className={styles.link}>
                  {item.label}
                  <Drop className={styles.linkDrop} />
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.actions}>
          <CartButton />
          <button
            ref={toggle}
            type="button"
            className={styles.menuButton}
            aria-expanded={open}
            aria-controls="menu-principal"
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
          >
            <span className={styles.bars} aria-hidden="true" />
            <span className="sr-only">Abrir menu</span>
          </button>
        </div>
      </header>
      {open ? (
        <div
          ref={panel}
          id="menu-principal"
          className={styles.panel}
          data-theme="carvao"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          onKeyDown={onPanelKey}
          data-lenis-prevent=""
        >
          <div className={styles.panelTop}>
            <Logo />
            <button type="button" className={styles.close} onClick={close}>
              Fechar
            </button>
          </div>
          <nav aria-label="Menu principal">
            <ul role="list" className={styles.panelList}>
              {navigation.map((item) => (
                <li key={item.href}>
                  <NavLink href={item.href} onClick={(e) => onPanelLink(e, item.href)}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <p className={clsx("t-serif", styles.panelTagline)}>{brand.tagline}</p>
          <p className={clsx("t-mono", styles.panelDemo)}>{brand.demo.notice}</p>
        </div>
      ) : null}
    </>
  );
}
