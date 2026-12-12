/**
 * Link com transição de página. API final da Fase 0; dono: S4.
 *
 * Use no lugar de next/link quando a navegação muda de página (ex.: home → /cardapio).
 * Fase 0: repassa para next/link. S4 implementa a transição (ex.: <ViewTransition> do
 * React 19.3 — ver node_modules/next/dist/docs/app/guides/view-transitions.md — ou cortina GSAP).
 */
import Link from "next/link";
import type { ComponentProps } from "react";

export type TransitionLinkProps = ComponentProps<typeof Link> & {
  /** estilo da transição */
  transition?: "corte" | "gota" | "disco";
};

export function TransitionLink({ transition = "corte", ...props }: TransitionLinkProps) {
  return <Link {...props} data-transition={transition} />;
}
