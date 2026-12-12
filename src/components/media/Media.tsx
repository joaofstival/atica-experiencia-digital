/**
 * Imagem do conteúdo (Fase 0 — não editar nas sessões).
 * next/image com AVIF/WebP, blur automático (imports estáticos) e ponto focal.
 *
 * - `sizes` é obrigatório: diga a largura exibida, ex.: "(min-width: 1024px) 50vw, 100vw".
 * - `preload` só na imagem principal da página (LCP), ex.: a foto do hero.
 * - Com `fill`, o pai precisa de position: relative (ou absolute/fixed) e tamanho definido.
 */
import Image from "next/image";
import type { CSSProperties } from "react";
import type { ImageAsset } from "@/content/types";

export interface MediaProps {
  asset: ImageAsset;
  sizes: string;
  preload?: boolean;
  fill?: boolean;
  /** qualidades permitidas no next.config: 60, 75, 85 */
  quality?: 60 | 75 | 85;
  className?: string;
  style?: CSSProperties;
  draggable?: boolean;
}

export function Media({
  asset,
  sizes,
  preload = false,
  fill = false,
  quality = 75,
  className,
  style,
  draggable,
}: MediaProps) {
  const isStatic = typeof asset.src !== "string";
  const objectPosition = asset.focal ? `${asset.focal.x * 100}% ${asset.focal.y * 100}%` : undefined;
  return (
    <Image
      src={asset.src}
      alt={asset.alt}
      sizes={sizes}
      preload={preload}
      fill={fill}
      quality={quality}
      placeholder={isStatic && !asset.cutout ? "blur" : "empty"}
      className={className}
      style={objectPosition ? { objectPosition, ...style } : style}
      draggable={draggable}
    />
  );
}

/** URL simples de uma ImageAsset (para pôster de vídeo, canvas etc.). */
export function assetUrl(asset: ImageAsset): string {
  return typeof asset.src === "string" ? asset.src : asset.src.src;
}
