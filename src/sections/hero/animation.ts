import { gsap } from "@/lib/gsap";
import { ease, type MotionConditions } from "@/lib/motion";

/** Câmera do hero: ingredientes um a um → mergulho no lanche → crosta em tela cheia. */
export function heroMotion(
  root: HTMLElement,
  { isDesktop, reduce, canHover }: MotionConditions,
  dive: { x: number; y: number },
) {
  if (reduce) return; // composição estática (CSS)

  const q = gsap.utils.selector(root);
  const stage = q("[data-stage]")[0] as HTMLElement;
  const frame = q("[data-frame]")[0] as HTMLElement;
  const plates = q("[data-plate]");
  const floats = q("[data-float]");

  // leva o ponto de mergulho (em coordenadas da foto) até o centro da tela
  const point = () => ({
    x: frame.offsetLeft + frame.offsetWidth * dive.x,
    y: frame.offsetTop + frame.offsetHeight * dive.y,
  });

  gsap.set(plates, { transformOrigin: `${dive.x * 100}% ${dive.y * 100}%` });
  gsap.set(floats, { autoAlpha: 0, scale: 0.2, rotate: (i) => (i % 2 ? 50 : -50) });
  gsap.set(q("[data-crust]"), { clipPath: "circle(0% at 50% 50%)" });

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: root,
      start: "top top",
      // o percurso é a altura que o CSS reservou além do palco (que é sticky)
      end: () => `+=${root.offsetHeight - stage.offsetHeight}`,
      scrub: 0.5,
      invalidateOnRefresh: true,
    },
  });

  // um a um, cada ingrediente salta para o seu plano
  floats.forEach((el, i) => {
    tl.to(el, { autoAlpha: 1, scale: 1, rotate: 0, duration: 0.12, ease: ease.smash }, 0.01 + i * 0.065);
    tl.to(el, { y: () => -window.innerHeight * [0.16, 0.06, 0.28, 0.12, 0.04][i], duration: 0.55 }, 0.01 + i * 0.065);
  });
  tl.to(q("[data-title]"), { yPercent: -7, scale: 1.04, duration: 0.45 }, 0);

  // mergulho
  tl.to(q("[data-copy]"), { autoAlpha: 0, y: 40, duration: 0.1 }, 0.46);
  tl.to(
    plates,
    {
      x: () => stage.offsetWidth / 2 - point().x,
      y: () => stage.offsetHeight / 2 - point().y,
      scale: isDesktop ? 6 : 7,
      duration: 0.46,
      ease: "power2.in",
    },
    0.48,
  );
  tl.to(q("[data-title]"), { scale: 2.6, scaleY: 3.4, autoAlpha: 0, duration: 0.3, ease: "power2.in" }, 0.5);
  tl.to(
    floats,
    {
      x: (i) => [-1, 1, -1, 1, -1][i] * window.innerWidth * 0.45,
      scale: 2.4,
      autoAlpha: 0,
      duration: 0.3,
      ease: "power2.in",
    },
    0.52,
  );
  tl.to(q("[data-crust]"), { clipPath: "circle(75% at 50% 50%)", duration: 0.18, ease: "power1.in" }, 0.72);
  tl.fromTo(q("[data-crust-image]"), { scale: 1.7 }, { scale: 1, duration: 0.24, ease: "power2.out" }, 0.72);

  if (!canHover) return;

  // a câmera acompanha o mouse; a foto e o recorte ficam parados juntos (senão dobram)
  const layers = q("[data-parallax]").map((el) => ({
    depth: Number((el as HTMLElement).dataset.parallax),
    x: gsap.quickTo(el, "x", { duration: 0.9, ease: "power3.out" }),
    y: gsap.quickTo(el, "y", { duration: 0.9, ease: "power3.out" }),
  }));
  const move = (event: PointerEvent) => {
    const x = event.clientX / window.innerWidth - 0.5;
    const y = event.clientY / window.innerHeight - 0.5;
    layers.forEach((layer) => {
      layer.x(x * layer.depth);
      layer.y(y * layer.depth * 0.6);
    });
  };
  stage.addEventListener("pointermove", move);
  return () => stage.removeEventListener("pointermove", move);
}
