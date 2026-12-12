"use client";
/**
 * Sequência de frames desenhada num canvas e controlada pelo scroll (Fase 0 — não editar nas sessões).
 * Técnica para o "smash" do Preparo e o queijo esticando da pizza.
 *
 * Dois jeitos de usar:
 *  1) Controlado pela sua timeline (recomendado dentro de cenas com pin):
 *       const seq = useRef<FrameSequenceHandle>(null);
 *       <FrameSequence ref={seq} frames={asset} />
 *       tl.to(proxy, { p: 1, onUpdate: () => seq.current?.setProgress(proxy.p) })
 *  2) Sozinho, com ScrollTrigger próprio:
 *       <FrameSequence frames={asset} scrollTrigger={{ start: "top top", end: "+=150%", scrub: true }} />
 *
 * - Ocupa 100% do pai (position: relative + tamanho no pai).
 * - Os frames só começam a baixar quando o componente se aproxima da tela.
 * - Com movimento reduzido, mostra o pôster.
 * - Gere os frames com: bash scripts/frames.sh <video> public/media/frames/<nome> ...
 */
import { useEffect, useImperativeHandle, useRef } from "react";
import type { Ref } from "react";
import type { FrameSequenceAsset } from "@/content/types";
import { ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/motion";
import { Media } from "./Media";

export interface FrameSequenceHandle {
  /** 0 → primeiro frame, 1 → último */
  setProgress: (progress: number) => void;
}

export interface FrameSequenceProps {
  frames: FrameSequenceAsset;
  ref?: Ref<FrameSequenceHandle>;
  className?: string;
  fit?: "cover" | "contain";
  /** quando informado, cria um ScrollTrigger com scrub (trigger padrão: o próprio componente) */
  scrollTrigger?: Omit<ScrollTrigger.Vars, "onUpdate">;
  /** margem para começar a baixar */
  preloadMargin?: string;
}

const frameUrl = (asset: FrameSequenceAsset, index: number) =>
  asset.pattern.replace("{i}", String(index + 1).padStart(asset.pad, "0"));

export function FrameSequence({
  frames,
  ref,
  className,
  fit = "cover",
  scrollTrigger,
  preloadMargin = "120% 0px",
}: FrameSequenceProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const images = useRef<(HTMLImageElement | null)[]>([]);
  const loaded = useRef<boolean[]>([]);
  const target = useRef(0);
  const drawn = useRef(-1);
  const raf = useRef(0);
  const reduce = useReducedMotion();

  const draw = () => {
    raf.current = 0;
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    // frame carregado mais próximo do desejado
    let index = -1;
    for (let d = 0; d < frames.count; d++) {
      if (loaded.current[target.current - d]) { index = target.current - d; break; }
      if (loaded.current[target.current + d]) { index = target.current + d; break; }
    }
    if (index < 0 || index === drawn.current) return;
    const img = images.current[index];
    if (!img) return;
    const scale =
      fit === "cover"
        ? Math.max(cv.width / img.naturalWidth, cv.height / img.naturalHeight)
        : Math.min(cv.width / img.naturalWidth, cv.height / img.naturalHeight);
    const w = img.naturalWidth * scale;
    const h = img.naturalHeight * scale;
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.drawImage(img, (cv.width - w) / 2, (cv.height - h) / 2, w, h);
    drawn.current = index;
  };

  const schedule = () => {
    if (!raf.current) raf.current = requestAnimationFrame(draw);
  };

  useImperativeHandle(ref, () => ({
    setProgress: (progress: number) => {
      const p = Math.min(1, Math.max(0, progress));
      target.current = Math.round(p * (frames.count - 1));
      schedule();
    },
  }));

  // tamanho do canvas acompanha o pai (limite de 2x de densidade)
  useEffect(() => {
    const el = wrap.current;
    const cv = canvas.current;
    if (!el || !cv || reduce) return;
    const ro = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(el.clientWidth * dpr);
      cv.height = Math.round(el.clientHeight * dpr);
      drawn.current = -1;
      schedule();
    });
    ro.observe(el);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  // carregamento progressivo quando se aproxima da tela
  useEffect(() => {
    const el = wrap.current;
    if (!el || reduce) return;
    let started = false;
    const order: number[] = [0, frames.count - 1];
    for (let step = 8; step >= 1; step = Math.floor(step / 2)) {
      for (let i = 0; i < frames.count; i += step) if (!order.includes(i)) order.push(i);
      if (step === 1) break;
    }
    const start = () => {
      if (started) return;
      started = true;
      images.current = new Array(frames.count).fill(null);
      loaded.current = new Array(frames.count).fill(false);
      let cursor = 0;
      const next = () => {
        if (cursor >= order.length) return;
        const i = order[cursor++];
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          loaded.current[i] = true;
          schedule();
          next();
        };
        img.onerror = () => next();
        img.src = frameUrl(frames, i);
        images.current[i] = img;
      };
      // 4 downloads em paralelo
      for (let k = 0; k < 4; k++) next();
    };
    const io = new IntersectionObserver(([entry]) => entry.isIntersecting && start(), {
      rootMargin: preloadMargin,
    });
    io.observe(el);
    return () => {
      io.disconnect();
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frames.pattern, frames.count, reduce, preloadMargin]);

  // modo autônomo
  useGSAP(
    () => {
      if (!scrollTrigger || reduce || !wrap.current) return;
      ScrollTrigger.create({
        trigger: wrap.current,
        scrub: true,
        ...scrollTrigger,
        onUpdate: (self) => {
          target.current = Math.round(self.progress * (frames.count - 1));
          schedule();
        },
      });
    },
    { scope: wrap, dependencies: [reduce, frames.count] },
  );

  return (
    <div ref={wrap} className={className} style={{ position: "absolute", inset: 0 }}>
      {reduce ? (
        <Media asset={{ ...frames.poster, alt: frames.description }} sizes="100vw" fill />
      ) : (
        <canvas
          ref={canvas}
          role="img"
          aria-label={frames.description}
          style={{ width: "100%", height: "100%", display: "block" }}
        />
      )}
    </div>
  );
}
