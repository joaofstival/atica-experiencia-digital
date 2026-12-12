"use client";
/**
 * Painel do produto (rota interceptada). Dono: S3.
 * Fecha com router.back(), ESC ou clique fora; foco preso; scroll da página travado.
 */
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { productDetail } from "@/content/sections/showcase";
import type { Product } from "@/content/types";
import { useCart } from "@/lib/cart/store";
import { gsap } from "@/lib/gsap";
import { isReducedMotion } from "@/lib/motion";
import { lockScroll, unlockScroll } from "@/lib/smooth-scroll";
import { ProductDetail } from "./ProductDetail";
import { findPhotoOrigin, flightTo, useSharedPhoto } from "./shared-photo";
import styles from "./ProductModal.module.css";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

export function ProductModal({ product }: { product: Product }) {
  const router = useRouter();
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const closing = useRef(false);
  const openCart = useCart((s) => s.open);

  const close = useCallback(
    (then?: () => void) => {
      if (closing.current) return;
      closing.current = true;
      const origin = useSharedPhoto.getState().origin;
      const finish = () => {
        useSharedPhoto.getState().clear();
        router.back();
        then?.();
      };
      const el = root.current;
      if (!el || isReducedMotion()) return finish();

      // a foto volta para o lugar de onde saiu, se ele ainda estiver na tela
      const photo = el.querySelector<HTMLElement>("[data-detail-photo]");
      const target = origin?.slug === product.slug ? findPhotoOrigin(origin.key) : null;
      const to = target?.getBoundingClientRect();
      const tl = gsap.timeline({ onComplete: finish });
      if (photo && to && to.width > 0 && to.bottom > 0 && to.top < window.innerHeight) {
        photo.setAttribute("data-flying", "");
        tl.fromTo(
          photo,
          { clipPath: "inset(0px 0px 0px 0px)" },
          { ...flightTo(photo, to), duration: 0.45, ease: "power3.inOut" },
          0,
        )
          .to(el.querySelectorAll("[data-fade]"), { opacity: 0, duration: 0.2 }, 0)
          .to(photo, { opacity: 0, duration: 0.12 }, 0.38);
      } else {
        tl.to(el, { opacity: 0, duration: 0.25, ease: "power1.in" });
      }
    },
    [router, product.slug],
  );

  // abertura: a foto sai de onde foi clicada até o lugar dela no painel
  useLayoutEffect(() => {
    // reexibida pelo Activity: volta ao estado aberto
    closing.current = false;
    const el = root.current;
    const photo = el?.querySelector<HTMLElement>("[data-detail-photo]");
    if (!el || !photo) return;
    gsap.set([el, photo, ...el.querySelectorAll("[data-fade]")], { clearProps: "opacity,transform,clipPath" });
    photo.removeAttribute("data-flying");
    const origin = useSharedPhoto.getState().origin;
    const from = origin?.slug === product.slug ? origin.rect : null;
    if (!from || from.width === 0 || isReducedMotion()) return;
    photo.setAttribute("data-flying", "");
    const tl = gsap
      .timeline()
      .fromTo(
        photo,
        flightTo(photo, from),
        {
          x: 0,
          y: 0,
          scale: 1,
          clipPath: "inset(0px 0px 0px 0px)",
          duration: 0.55,
          ease: "power3.inOut",
          clearProps: "transform,clipPath",
          onComplete: () => photo.removeAttribute("data-flying"),
        },
        0,
      )
      .from(el.querySelectorAll("[data-fade]"), { opacity: 0, duration: 0.3, clearProps: "opacity" }, 0.2);
    return () => {
      tl.kill();
    };
  }, [product.slug]);

  useEffect(() => {
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    lockScroll();
    const raf = requestAnimationFrame(() =>
      panel.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus({ preventScroll: true }),
    );
    const onKey = (event: KeyboardEvent) => {
      if (useCart.getState().isOpen) return; // a comanda cuida do próprio teclado
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab" || !panel.current) return;
      const items = Array.from(panel.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const inside = panel.current.contains(document.activeElement);
      if (event.shiftKey && (document.activeElement === first || !inside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !inside)) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      unlockScroll();
      opener?.focus({ preventScroll: true });
    };
  }, [close]);

  return (
    <div ref={root} className={styles.root}>
      <div className={styles.backdrop} data-fade="" onClick={() => close()} />
      <div
        ref={panel}
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`detalhe-${product.id}`}
      >
        <button type="button" className={styles.close} data-fade="" data-autofocus="" onClick={() => close()}>
          {productDetail.close}
        </button>
        <ProductDetail product={product} variant="modal" onSeeCart={() => close(openCart)} />
      </div>
    </div>
  );
}
