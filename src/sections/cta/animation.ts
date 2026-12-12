/** Entrada do CTA: o burger chega esticado e assenta num smash (uma vez). */
import { gsap } from "@/lib/gsap";
import { ease, type MotionConditions } from "@/lib/motion";

export function ctaMotion(root: HTMLElement, { reduce }: MotionConditions) {
  if (reduce) return;
  const burger = gsap.utils.selector(root)("a[aria-label] svg");
  gsap.from(burger, {
    scaleY: 1.45,
    scaleX: 0.72,
    transformOrigin: "50% 100%",
    duration: 1.1,
    ease: ease.smash,
    scrollTrigger: { trigger: burger[0], start: "top 80%", once: true },
  });
}
