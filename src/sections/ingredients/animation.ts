import { gsap } from "@/lib/gsap";
import { ease, type MotionConditions } from "@/lib/motion";

export function ingredientsTimeline(root: HTMLElement, { isDesktop, reduce }: MotionConditions) {
  if (reduce) {
    root.dataset.static = "true";
    return () => {
      delete root.dataset.static;
    };
  }

  const q = gsap.utils.selector(root);
  const one = (s: string) => q(s)[0] as HTMLElement;

  /* 1. voo em arco: os ingredientes saem da foto, que cresce */
  const flight = one("[data-flight]");
  const hero = one("[data-hero]");
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: flight,
      start: "top top",
      end: isDesktop ? "+=130%" : "+=90%",
      scrub: 0.6,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });
  tl.fromTo(hero, { scale: 0.7, rotation: -4 }, { scale: 1.04, rotation: 2, duration: 1, ease: "power1.out" }, 0);
  tl.fromTo(one("[data-title]"), { "--wdth": 50 }, { "--wdth": isDesktop ? 112 : 90, duration: 1, ease: "none" }, 0);

  // o bloco de fora posiciona (CSS); o de dentro voa (GSAP)
  (q("[data-flyer]") as HTMLElement[]).forEach((flyer, i) => {
    const piece = flyer.firstElementChild as HTMLElement;
    const bend = Number(flyer.dataset.bend);
    const x = () => flight.clientWidth / 2 - flyer.offsetLeft;
    const y = () => flight.clientHeight / 2 - flyer.offsetTop;
    const at = 0.04 + i * 0.05;
    // curva: sai do lanche, abre para o lado e pousa no lugar
    tl.fromTo(
      piece,
      { scale: 0.3, rotation: Number(flyer.dataset.spin) },
      {
        scale: 1,
        rotation: 0,
        duration: 0.75,
        ease: "power2.out",
        motionPath: {
          path: [
            { x: x(), y: y() },
            { x: x() * 0.55 - y() * 0.45 * bend, y: y() * 0.55 + x() * 0.3 * bend },
            { x: 0, y: 0 },
          ],
          curviness: 1.6,
        },
      },
      at,
    );
    tl.fromTo(piece, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12 }, at);
    // continuam flutuando até a tela soltar
    tl.to(piece, { yPercent: bend * -9, rotation: bend * 8, duration: 0.3, ease: "none" }, 0.8 + i * 0.02);
  });

  tl.fromTo(q("[data-swoosh]"), { drawSVG: "0% 0%" }, { drawSVG: "0% 100%", duration: 0.7, stagger: 0.12, ease: ease.gota }, 0.1);
  tl.fromTo(one("[data-intro]"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.3 }, 0.55);
  tl.to({}, { duration: 0.15 });

  /* 2. galeria horizontal fixa */
  const gallery = one("[data-gallery]");
  const track = one("[data-track]");
  const distance = () => Math.max(0, track.scrollWidth - gallery.clientWidth);
  const slide = gsap.to(track, {
    x: () => -distance(),
    ease: "none",
    scrollTrigger: {
      trigger: gallery,
      start: "top top",
      end: () => `+=${distance() * (isDesktop ? 0.85 : 0.9)}`,
      scrub: 0.6,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  (q("[data-panel]") as HTMLElement[]).forEach((panel) => {
    const inView = { trigger: panel, containerAnimation: slide, start: "left right", end: "right left", scrub: true };
    gsap.fromTo(panel.querySelectorAll("[data-zoom]"), { scale: 1.45, xPercent: 7 }, { scale: 1.05, xPercent: -3, ease: "none", scrollTrigger: inView });
    gsap.fromTo(
      panel.querySelector('[data-shape="side"]'),
      { xPercent: 70, rotation: 16 },
      { xPercent: -30, rotation: -8, ease: "none", scrollTrigger: inView },
    );
    gsap.fromTo(panel.querySelector("[data-name]"), { "--wdth": 100 }, { "--wdth": 62, ease: "none", scrollTrigger: inView });
    gsap.fromTo(
      panel.querySelectorAll("[data-outline]"),
      { drawSVG: "0%" },
      { drawSVG: "100%", ease: "none", scrollTrigger: { ...inView, end: "center center" } },
    );
  });

  /* 3. corte de faca: risca, separa e revela o que vem */
  const slice = one("[data-slice]");
  gsap
    .timeline({
      scrollTrigger: {
        trigger: slice,
        start: "top top",
        end: isDesktop ? "+=90%" : "+=70%",
        scrub: 0.4,
        pin: true,
        anticipatePin: 1,
      },
    })
    .fromTo(one("[data-blade]"), { drawSVG: "0% 0%" }, { drawSVG: "0% 100%", duration: 0.25, ease: "power3.in" }, 0.08)
    .to(one("[data-blade]"), { drawSVG: "100% 100%", duration: 0.15 }, 0.36)
    .to(one('[data-half="upper"]'), { yPercent: -64, xPercent: -5, rotation: -3, duration: 0.55, ease: "power2.in" }, 0.4)
    .to(one('[data-half="lower"]'), { yPercent: 66, xPercent: 5, rotation: 2, duration: 0.55, ease: "power2.in" }, 0.4)
    .fromTo(one("[data-cut-title]"), { "--wdth": 150, scale: 1.12 }, { "--wdth": 70, scale: 1, duration: 0.55, ease: ease.smash }, 0.45)
    .to({}, { duration: 0.1 });
}
