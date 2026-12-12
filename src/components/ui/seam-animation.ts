/** Timelines das costuras: todas presas ao scroll, sem pin. */
import type { SeamVariant } from "@/content/types";
import { gsap } from "@/lib/gsap";
import { dripPath } from "./seam-scenes";

export function seamTimeline(root: HTMLElement, variant: SeamVariant) {
  const q = gsap.utils.selector(root);
  const timeline = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: root,
      start: "top 92%",
      end: "bottom 30%",
      scrub: 0.4,
      invalidateOnRefresh: true,
    },
  });

  if (variant === "gota") {
    const cheese = q('[data-drip="queijo"]')[0];
    const cold = q('[data-drip="frio"]')[0];
    const state = { a: -40, al: 20, b: -260, bl: 10 };
    const draw = () => {
      cheese.setAttribute("d", dripPath(state.a, state.al));
      cold.setAttribute("d", dripPath(state.b, state.bl, 4));
    };
    draw();
    timeline
      // o queijo desce devagar e de repente escorre
      .to(state, { a: 300, al: 300, duration: 0.6, ease: "gota", onUpdate: draw }, 0)
      .to(state, { a: 640, duration: 0.3, ease: "power1.in", onUpdate: draw }, 0.6)
      // atrás dele, a tela esfria na cor de chegada
      .to(state, { b: 620, bl: 190, duration: 0.6, ease: "power1.inOut", onUpdate: draw }, 0.4);
    return;
  }

  if (variant === "disco") {
    timeline
      // a bola de carne aparece…
      .fromTo(q("[data-disc]"), { scale: 0.16, yPercent: 40, rotate: -20 }, { scale: 0.34, yPercent: 0, rotate: 0, duration: 0.3 })
      // …a espátula desce e prensa
      .fromTo(q("[data-spatula]"), { yPercent: -260 }, { yPercent: 0, duration: 0.14, ease: "power3.in" }, 0.2)
      .to(q("[data-disc]"), { scaleX: 0.95, scaleY: 0.36, duration: 0.08 }, 0.34)
      .to(q("[data-spatula]"), { yPercent: -320, duration: 0.14, ease: "power2.in" }, 0.44)
      .to(q("[data-disc]"), { scale: 1.9, rotate: 18, duration: 0.5, ease: "smash" }, 0.44)
      .to(q("[data-crust]"), { opacity: 0, duration: 0.2 }, 0.6)
      .fromTo(q("[data-flood]"), { opacity: 0 }, { opacity: 1, duration: 0.14 }, 0.8);
    return;
  }

  if (variant === "fumaca") {
    const puffs = q("[data-puff]");
    timeline
      .fromTo(
        puffs,
        { xPercent: -50, yPercent: 40, scale: 0.2, opacity: 0, rotate: 0 },
        {
          yPercent: -50,
          scale: 1.35,
          opacity: 1,
          rotate: (i: number) => (i % 2 ? 40 : -40),
          duration: 0.55,
          stagger: 0.035,
          ease: "power1.out",
        },
      )
      .fromTo(q("[data-haze]"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.6);
    return;
  }

  if (variant === "rasgo") {
    timeline
      // o papel treme antes de ceder
      .fromTo(q("[data-sheet]"), { x: 0 }, { x: (i: number) => (i ? 10 : -10), duration: 0.05, repeat: 3, yoyo: true }, 0.08)
      .to(q('[data-sheet="top"]'), { yPercent: -118, xPercent: -6, rotate: -5, duration: 0.6, ease: "power1.inOut" }, 0.28)
      .to(q('[data-sheet="bottom"]'), { yPercent: 118, xPercent: 5, rotate: 4, duration: 0.6, ease: "power1.inOut" }, 0.28)
      // respiro no fim: a campanha já aparece inteira
      .set({}, {}, 1);
    return;
  }

  // corte seco: a lâmina atravessa e a parte de cima escorrega
  timeline
    .fromTo(q("[data-blade]"), { scaleX: 0 }, { scaleX: 1, duration: 0.2, ease: "power4.in" }, 0.14)
    .fromTo(q("[data-under]"), { opacity: 0 }, { opacity: 1, duration: 0.01 }, 0.34)
    .to(q("[data-over]"), { xPercent: -7, yPercent: -100, duration: 0.35, ease: "power3.out" }, 0.36)
    .to(q("[data-blade]"), { opacity: 0, duration: 0.14 }, 0.44)
    .set({}, {}, 1);
}
