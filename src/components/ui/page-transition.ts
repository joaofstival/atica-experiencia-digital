/**
 * Ponte entre quem navega (TransitionLink, checkout) e a cortina (<PageTransition>).
 * Sem cortina montada ou com movimento reduzido, navega na hora.
 */
import { isReducedMotion } from "@/lib/motion";

export type TransitionVariant = "corte" | "gota" | "disco";

export interface TransitionRequest {
  variant: TransitionVariant;
  navigate: () => void;
  /** de onde o disco cresce (px na tela) */
  origin?: { x: number; y: number };
}

type Handler = (request: TransitionRequest) => void;

let handler: Handler | null = null;

export function registerTransition(next: Handler) {
  handler = next;
  return () => {
    if (handler === next) handler = null;
  };
}

export function startTransitionTo(
  variant: TransitionVariant,
  navigate: () => void,
  origin?: TransitionRequest["origin"],
) {
  if (!handler || isReducedMotion() || document.hidden) {
    navigate();
    return;
  }
  handler({ variant, navigate, origin });
}
