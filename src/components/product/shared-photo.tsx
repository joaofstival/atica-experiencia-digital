"use client";
/**
 * Foto compartilhada entre a lista/vitrine e o painel de detalhe (S3).
 *
 * No clique, guardamos de onde a foto saiu; o painel anima a própria foto desse retângulo
 * até o lugar dela (FLIP) e, ao fechar, faz o caminho de volta. Não usamos <ViewTransition>:
 * o painel chega num commit depois da troca de rota e o par de fotos não se forma.
 */
import Link from "next/link";
import type { ComponentProps } from "react";
import { create } from "zustand";

interface Origin {
  /** qual foto da página originou a navegação */
  key: string;
  slug: string;
  /** onde ela estava na tela no momento do clique */
  rect: DOMRect | null;
}

interface SharedPhotoState {
  origin: Origin | null;
  arm: (origin: Origin) => void;
  clear: () => void;
}

export const useSharedPhoto = create<SharedPhotoState>()((set) => ({
  origin: null,
  arm: (origin) => set({ origin }),
  clear: () => set({ origin: null }),
}));

/** Elemento da foto de origem (para a animação de fechamento). */
export const findPhotoOrigin = (key: string) =>
  document.querySelector<HTMLElement>(`[data-photo-origin="${CSS.escape(key)}"]`);

/**
 * Transformação que encaixa `photo` sobre o retângulo `to`: escala uniforme + recorte,
 * para a imagem nunca esticar.
 */
export function flightTo(photo: HTMLElement, to: DOMRect) {
  const from = photo.getBoundingClientRect();
  const scale = Math.max(to.width / from.width, to.height / from.height);
  const insetX = Math.max(0, (from.width - to.width / scale) / 2);
  const insetY = Math.max(0, (from.height - to.height / scale) / 2);
  return {
    x: to.left + to.width / 2 - (from.left + from.width / 2),
    y: to.top + to.height / 2 - (from.top + from.height / 2),
    scale,
    clipPath: `inset(${insetY}px ${insetX}px ${insetY}px ${insetX}px)`,
  };
}

type DetailLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  slug: string;
  /** mesma chave do <PhotoAnchor> que deve "viajar" até o painel */
  originKey: string;
};

/** Link que abre o detalhe em painel (rota interceptada), sem rolar a página. */
export function DetailLink({ slug, originKey, onClick, ...props }: DetailLinkProps) {
  const arm = useSharedPhoto((s) => s.arm);
  return (
    <Link
      {...props}
      href={`/cardapio/${slug}`}
      scroll={false}
      prefetch
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        arm({ key: originKey, slug, rect: findPhotoOrigin(originKey)?.getBoundingClientRect() ?? null });
      }}
    />
  );
}

/** Marca o contêiner da foto (position: relative | absolute) como ponto de partida. */
export function PhotoAnchor({ originKey }: { originKey: string }) {
  return <span data-photo-origin={originKey} style={{ position: "absolute", inset: 0, pointerEvents: "none" }} />;
}
