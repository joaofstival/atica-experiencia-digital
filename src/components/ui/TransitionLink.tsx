"use client";
/**
 * Link com transição de página. Dono: S4.
 *
 * Use no lugar de next/link quando a navegação muda de página (ex.: home → /cardapio).
 * `transition`: "corte" (lâmina na diagonal), "gota" (cheddar escorrendo) ou
 * "disco" (smash que cresce a partir do clique). Voltar/avançar do navegador não animam.
 */
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, type ComponentProps } from "react";
import { startTransitionTo, type TransitionVariant } from "./page-transition";

export type TransitionLinkProps = ComponentProps<typeof Link> & {
  /** estilo da transição */
  transition?: TransitionVariant;
};

export function TransitionLink({ transition = "corte", onClick, onNavigate, ...props }: TransitionLinkProps) {
  const router = useRouter();
  const origin = useRef<{ x: number; y: number } | undefined>(undefined);
  const { href, replace, scroll } = props;

  return (
    <Link
      {...props}
      data-transition={transition}
      onClick={(event) => {
        // teclado (clientX = 0): o disco cresce do centro do link
        const rect = event.currentTarget.getBoundingClientRect();
        origin.current = event.clientX
          ? { x: event.clientX, y: event.clientY }
          : { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
        onClick?.(event);
      }}
      onNavigate={(event) => {
        onNavigate?.(event);
        if (typeof href !== "string") return;
        const url = new URL(href, window.location.href);
        // âncoras e a própria página não precisam de cortina
        if (url.pathname === window.location.pathname) return;
        event.preventDefault();
        const target = url.pathname + url.search + url.hash;
        startTransitionTo(
          transition,
          () => (replace ? router.replace(target, { scroll }) : router.push(target, { scroll })),
          origin.current,
        );
      }}
    />
  );
}
