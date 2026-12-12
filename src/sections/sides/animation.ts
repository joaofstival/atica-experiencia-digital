/** A queda na bandeja: cada item cai, achata no impacto e assenta. */
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { ease, type MotionConditions } from "@/lib/motion";

export function trayTimeline(root: HTMLElement, { isDesktop, reduce }: MotionConditions) {
  if (reduce) return; // bandeja já servida, parada
  const stage = root.querySelector<HTMLElement>("[data-stage]");
  const tray = root.querySelector<HTMLElement>("[data-tray]");
  if (!stage || !tray) return;
  const items = Array.from(tray.querySelectorAll<HTMLElement>("[data-item]"));

  if (isDesktop) {
    ScrollTrigger.create({ trigger: stage, start: "top top", end: "+=15%", pin: true, anticipatePin: 1 });
  }

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: isDesktop ? stage : tray,
      start: isDesktop ? "top 70%" : "top 85%",
      // no desktop, o último item assenta ainda com o palco preso
      end: isDesktop ? () => `+=${window.innerHeight * 0.82}` : "bottom 60%",
      scrub: 0.4,
      invalidateOnRefresh: true,
    },
  });

  items.forEach((item, index) => {
    const food = item.querySelector("[data-food]");
    const shadow = item.querySelector("[data-shadow]");
    const tag = item.querySelector("[data-tag]");
    const at = index * 0.62;
    const spin = index % 2 ? 28 : -24;

    timeline
      .fromTo(
        food,
        { y: () => -window.innerHeight * 1.1, rotate: spin },
        { y: 0, rotate: 0, duration: 0.7, ease: "power2.in" },
        at,
      )
      .fromTo(shadow, { scale: 0.25, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7, ease: "power2.in" }, at)
      // impacto: achata, a bandeja sente
      .to(food, { scaleX: 1.12, scaleY: 0.84, duration: 0.1, ease: "power1.out" }, at + 0.7)
      .to(food, { scaleX: 1, scaleY: 1, duration: 0.32, ease: ease.empilha }, at + 0.8)
      .to(tray, { y: 9, duration: 0.07 }, at + 0.7)
      .to(tray, { y: 0, duration: 0.2, ease: ease.empilha }, at + 0.77)
      .fromTo(tag, { scale: 0, rotate: -12 }, { scale: 1, rotate: -2, duration: 0.25, ease: ease.smash }, at + 0.82);
  });
}
