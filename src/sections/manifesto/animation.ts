import { gsap } from "@/lib/gsap";
import type { MotionConditions } from "@/lib/motion";

/** Faísca: cada palavra acende (--heat) e depois assenta na cor final (--cool). */
export function manifestoMotion(root: HTMLElement, { isDesktop, reduce }: MotionConditions) {
  if (reduce) return; // tudo já aceso (CSS)

  const q = gsap.utils.selector(root);

  q("[data-line]").forEach((line) => {
    const words = line.querySelectorAll("[data-word]");
    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: line, start: "top 82%", end: "bottom 45%", scrub: 0.4 },
      })
      .fromTo(words, { "--heat": 0 }, { "--heat": 1, duration: 0.3, stagger: 0.12 }, 0)
      .fromTo(words, { "--cool": 0 }, { "--cool": 1, duration: 0.5, stagger: 0.12 }, 0.35);
  });

  const drift = isDesktop ? [90, 160, 60, 130] : [10, 18, 8, 14];
  q("[data-figure]").forEach((figure, i) => {
    const scrollTrigger = { trigger: figure, start: "top bottom", end: "bottom top", scrub: true };
    gsap.fromTo(
      figure,
      { y: drift[i % drift.length] },
      { y: -drift[i % drift.length], ease: "none", scrollTrigger },
    );
    gsap.fromTo(
      figure.querySelector("[data-shot]"),
      { yPercent: -7 },
      { yPercent: 7, ease: "none", scrollTrigger: { ...scrollTrigger } },
    );
  });
}
