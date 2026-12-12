/**
 * Voo da foto do produto até a comanda. Dono: S4.
 *
 * Contrato: `source` é o elemento de onde a foto sai (a foto do produto); o destino é o
 * elemento com [data-cart-target] (o botão Comanda do header). A Promise resolve quando
 * a animação termina (ou na hora, com movimento reduzido). Nunca rejeita.
 *
 * Ao pousar (ou na hora, sem voo), dispara CART_LANDED_EVENT para o contador pular.
 */
import { gsap } from "@/lib/gsap";
import { isReducedMotion } from "@/lib/motion";

export const CART_LANDED_EVENT = "atica:cart-landed";

export interface FlyToCartOptions {
  /** URL da imagem que voa (padrão: a imagem dentro de `source`) */
  image?: string;
  /** foto com fundo: voa recortada em disco (recortes transparentes voam inteiros) */
  round?: boolean;
}

/** tempo máximo de espera (aba oculta pausa o requestAnimationFrame) */
const SAFETY_MS = 2400;

const land = () => window.dispatchEvent(new CustomEvent(CART_LANDED_EVENT));

export function flyToCart(source: HTMLElement | null | undefined, options: FlyToCartOptions = {}): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();

  const target = document.querySelector<HTMLElement>("[data-cart-target]");
  const img = source instanceof HTMLImageElement ? source : source?.querySelector("img");
  const url = options.image ?? img?.currentSrc ?? img?.src;
  const from = source?.getBoundingClientRect();

  if (!source || !target || !url || !from || from.width === 0 || isReducedMotion() || document.hidden) {
    land();
    return Promise.resolve();
  }

  const to = target.getBoundingClientRect();
  const size = Math.min(Math.max(from.width, from.height), 260, window.innerWidth * 0.5);
  const start = { x: from.left + from.width / 2 - size / 2, y: from.top + from.height / 2 - size / 2 };
  const end = {
    x: to.left + to.width / 2 - size / 2,
    // o header pode estar escondido (acima da tela): pousa na borda de cima
    y: Math.max(to.top + to.height / 2, 28) - size / 2,
  };
  const apex = {
    x: start.x + (end.x - start.x) * 0.4,
    y: Math.max(Math.min(start.y, end.y) - 130, -size * 0.25),
  };

  const clone = document.createElement("img");
  clone.src = url;
  clone.alt = "";
  clone.setAttribute("aria-hidden", "true");
  clone.dataset.flyClone = "";
  Object.assign(clone.style, {
    position: "fixed",
    left: "0",
    top: "0",
    width: `${size}px`,
    height: `${size}px`,
    maxWidth: "none",
    objectFit: options.round ? "cover" : "contain",
    borderRadius: options.round ? "50%" : "0",
    pointerEvents: "none",
    zIndex: "95",
    filter: "drop-shadow(0 18px 18px rgb(20 16 13 / 0.35))",
    willChange: "transform",
  });
  document.body.appendChild(clone);

  return new Promise<void>((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      window.clearTimeout(safety);
      timeline.kill();
      clone.remove();
      land();
      resolve();
    };
    const safety = window.setTimeout(finish, SAFETY_MS);
    const timeline = gsap
      .timeline({ onComplete: finish })
      .set(clone, { x: start.x, y: start.y, scale: from.width > size ? 1 : from.width / size })
      // toma impulso
      .to(clone, { scaleX: 1.08, scaleY: 0.9, duration: 0.12, ease: "power2.out" })
      .to(clone, {
        motionPath: { path: [start, apex, end], curviness: 1.4 },
        duration: 0.78,
        ease: "power2.inOut",
      })
      .to(clone, { scale: 0.14, rotate: 220, duration: 0.78, ease: "power2.in" }, "<")
      .to(clone, { opacity: 0, duration: 0.12 }, "-=0.1");
  });
}
