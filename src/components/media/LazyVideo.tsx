"use client";
/**
 * Vídeo curto em loop que só carrega e toca quando está visível (Fase 0 — não editar nas sessões).
 *
 * - Ocupa 100% do pai (object-fit: cover). O pai precisa de position: relative e tamanho.
 * - preload="none": nada é baixado antes de o vídeo chegar perto da tela.
 * - Com movimento reduzido, mostra só o pôster.
 * - `playing={false}` pausa por controle externo (ex.: só o passo ativo do Preparo toca).
 */
import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import type { VideoAsset } from "@/content/types";
import { useReducedMotion } from "@/lib/motion";
import { assetUrl, Media } from "./Media";

export interface LazyVideoProps {
  video: VideoAsset;
  className?: string;
  loop?: boolean;
  /** controle externo: false pausa mesmo visível */
  playing?: boolean;
  /** margem para começar a carregar antes de aparecer */
  rootMargin?: string;
  fit?: "cover" | "contain";
}

export function LazyVideo({
  video,
  className,
  loop = true,
  playing = true,
  rootMargin = "300px 0px",
  fit = "cover",
}: LazyVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const visible = useRef(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting;
        if (entry.isIntersecting) {
          if (!el.getAttribute("src")) el.setAttribute("src", video.src);
          if (playing) el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { rootMargin, threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [video.src, reduce, rootMargin, playing]);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    if (playing && visible.current) el.play().catch(() => {});
    if (!playing) el.pause();
  }, [playing, reduce]);

  const style: CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: fit };

  if (reduce) {
    return <Media asset={{ ...video.poster, alt: video.description }} sizes="100vw" fill className={className} />;
  }

  return (
    <video
      ref={ref}
      className={className}
      style={style}
      muted
      playsInline
      loop={loop}
      preload="none"
      poster={assetUrl(video.poster)}
      aria-label={video.description}
    />
  );
}
