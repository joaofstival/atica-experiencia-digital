import { gsap, ScrollTrigger } from "@/lib/gsap";
import { ease, type MotionConditions } from "@/lib/motion";

/** Borda rendada do disco prensado (variação fixa do raio por ponto). */
const LACE = [0, 6, 1, 9, 2, 4, -1, 7, 3, 10, 0, 5, 2, 8, -2, 4, 1, 9, 3, 6, 0, 7, 2, 5, -1, 8, 1, 4, 3, 9, 0, 6];

function lace(width: number, height: number, grow: number) {
  const radius = grow * Math.hypot(width, height) * 0.54;
  const points = LACE.map((bump, i) => {
    const angle = (i / LACE.length) * Math.PI * 2;
    const r = radius * (1 + bump / 100);
    return `${(width / 2 + Math.cos(angle) * r).toFixed(1)}px ${(height / 2 + Math.sin(angle) * r).toFixed(1)}px`;
  });
  return `polygon(${points.join(",")})`;
}

export function campaignMotion(root: HTMLElement, { isDesktop, reduce, canHover }: MotionConditions) {
  if (reduce) return; // palavra com foto, pôsteres em grade, letreiro parado

  const q = gsap.utils.selector(root);
  const stage = q("[data-stage]")[0] as HTMLElement;
  const burst = q("[data-burst]")[0] as HTMLElement;
  const posters = q("[data-poster]");

  const disc = { grow: 0 };
  const press = () => {
    burst.style.clipPath = lace(stage.offsetWidth, stage.offsetHeight, disc.grow);
  };

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: root,
      start: "top top",
      end: isDesktop ? "+=170%" : "+=110%",
      pin: stage,
      scrub: 0.5,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onRefresh: press,
    },
  });

  // as letras incham até a foto não caber mais nelas
  tl.fromTo(q("[data-letters]"), { scale: 0.9, transformOrigin: "50% 50%" }, { scale: 1.14, duration: 0.26 }, 0);
  tl.to(disc, { grow: 1, duration: 0.24, ease: "power2.in", onUpdate: press }, 0.2);
  tl.fromTo(q("[data-shade]"), { opacity: 0 }, { opacity: 1, duration: 0.14 }, 0.44);
  posters.forEach((poster, i) => {
    const at = 0.46 + i * 0.14;
    tl.fromTo(
      poster,
      { clipPath: "inset(0% 0% 100% 0%)", y: -60, scale: 1.12, rotate: [-13, 11, -9][i % 3] },
      { clipPath: "inset(-20% -20% -20% -20%)", y: 0, scale: 1, rotate: [-6, 3, -2][i % 3], duration: 0.14, ease: ease.smash },
      at,
    );
  });
  tl.to({}, { duration: 0.1 }, 0.9);

  // letreiro: anda sozinho; a velocidade do scroll entorta e apressa
  const loop = gsap.to(q("[data-track]"), { xPercent: -50, duration: 26, ease: "none", repeat: -1, paused: true });
  const skew = gsap.quickTo(q("[data-skew]")[0], "skewX", { duration: 0.35, ease: "power3.out" });
  const settle = gsap.delayedCall(0.12, () => skew(0)).pause();
  ScrollTrigger.create({
    trigger: root,
    start: "top bottom",
    end: "bottom top",
    onToggle: (self) => (self.isActive ? loop.play() : loop.pause()),
    onUpdate: (self) => {
      const velocity = self.getVelocity();
      skew(gsap.utils.clamp(-18, 18, velocity / -110));
      gsap.to(loop, {
        timeScale: self.direction * (1 + Math.min(4, Math.abs(velocity) / 500)),
        duration: 0.2,
        overwrite: true,
      });
      settle.restart(true);
    },
  });

  if (!canHover) return;

  const tilts = q("[data-tilt]").map((el, i) => ({
    depth: [10, 16, 12][i % 3],
    x: gsap.quickTo(el, "rotationY", { duration: 0.6, ease: "power3.out" }),
    y: gsap.quickTo(el, "rotationX", { duration: 0.6, ease: "power3.out" }),
  }));
  const move = (event: PointerEvent) => {
    const x = event.clientX / window.innerWidth - 0.5;
    const y = event.clientY / window.innerHeight - 0.5;
    tilts.forEach((tilt) => {
      tilt.x(x * tilt.depth * 2);
      tilt.y(-y * tilt.depth);
    });
  };
  stage.addEventListener("pointermove", move);
  return () => stage.removeEventListener("pointermove", move);
}
