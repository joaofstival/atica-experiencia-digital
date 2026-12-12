import { gsap, ScrollTrigger } from "@/lib/gsap";
import { ease, type MotionConditions } from "@/lib/motion";
import { build } from "@/content/sections/build";

export interface BuildApi {
  explode: () => void;
  assemble: () => void;
}

/**
 * Uma timeline só, pausada: o scroll e os botões movem o mesmo progresso.
 * 0 = explodido (carne em bola, vegetais no fundo); 1 = lanche montado.
 */
export function buildScene(
  root: HTMLElement,
  { isDesktop, reduce }: MotionConditions,
  onAssembled: (value: boolean) => void,
): BuildApi {
  const q = gsap.utils.selector(root);
  const piece = (id: string) => q(`[data-piece="${id}"]`)[0] as HTMLElement;
  const art = (id: string) => piece(id).querySelector<HTMLElement>("[data-art]")!;
  const note = (id: string) => q(`[data-note="${id}"]`)[0] as HTMLElement;
  const stack = (id: string) => Number(piece(id).dataset.stack);
  const burger = q("[data-burger]")[0] as HTMLElement;
  const shift = build.assembledShift;

  if (reduce) {
    const set = (assembled: boolean) => {
      for (const p of build.pieces) gsap.set(piece(p.id), { yPercent: assembled ? stack(p.id) : 0 });
      gsap.set(burger, { yPercent: assembled ? shift : 0 });
      gsap.set(q("[data-note]"), { autoAlpha: assembled ? 1 : 0 });
      onAssembled(assembled);
    };
    set(true);
    root.dataset.static = "true";
    return { explode: () => set(false), assemble: () => set(true) };
  }

  let wasAssembled = false;
  const tl = gsap.timeline({
    paused: true,
    defaults: { ease: "none" },
    onUpdate: () => {
      const now = tl.progress() > 0.96;
      if (now !== wasAssembled) {
        wasAssembled = now;
        onAssembled(now);
      }
    },
  });

  const ball = q("[data-ball]")[0];
  const drips = q("[data-drip]");
  const sauce = q("[data-sauce]");
  const depth = [art("tomate"), art("verdes")];

  // estado explodido
  gsap.set(art("carne"), { autoAlpha: 0, transformOrigin: "50% 80%" });
  gsap.set(ball, { autoAlpha: 1, xPercent: -50, yPercent: -50 });
  gsap.set(depth, { autoAlpha: 0, scale: 0.35, filter: "blur(9px)" });
  gsap.set(drips, { scaleY: 0, transformOrigin: "50% 0%" });
  gsap.set(sauce, { drawSVG: "0%" });
  gsap.set(q("[data-note]"), { autoAlpha: 0 });
  gsap.set(q("[data-arrow]"), { drawSVG: "0%" });
  gsap.set(q("[data-shadow]"), { scaleX: 0.6, opacity: 0.35 });

  /** anotação entra (texto + seta a traço); no celular só a atual fica visível */
  let previous: HTMLElement | null = null;
  const annotate = (id: string, at: number) => {
    const el = note(id);
    if (!isDesktop && previous) tl.to(previous, { autoAlpha: 0, duration: 0.2 }, at - 0.2);
    previous = el;
    tl.fromTo(el, { autoAlpha: 0, x: id === "pao" ? 0 : -12 }, { autoAlpha: 1, x: 0, duration: 0.3 }, at);
    tl.to(el.querySelectorAll("[data-arrow]"), { drawSVG: "100%", duration: 0.35, stagger: 0.2 }, at);
  };

  // o conjunto sobe aos poucos para o lanche montado ficar no centro
  tl.to(burger, { yPercent: shift, duration: 7.2 }, 0);

  // 1. pão de baixo: assenta com um quique
  tl.to(piece("base"), { keyframes: { yPercent: [0, -9, 0] }, duration: 0.8, ease: ease.empilha }, 0.05);
  tl.to(art("base"), { keyframes: { scaleY: [1, 1.02, 0.9, 1], scaleX: [1, 0.99, 1.05, 1] }, duration: 0.8 }, 0.05);
  annotate("pao", 0.35);

  // 2. molho: traço desenhado
  tl.to(sauce, { drawSVG: "100%", duration: 0.9, ease: ease.gota }, 1);
  annotate("molho", 1.35);

  // 3. carne: a bola cai e vira disco (smash)
  tl.to(piece("carne"), { yPercent: stack("carne"), duration: 0.6, ease: "power3.in" }, 2);
  tl.to(ball, { rotation: 60, duration: 0.6 }, 2);
  tl.to(ball, { scaleX: 2, scaleY: 0.34, duration: 0.3, ease: "power4.in" }, 2.6);
  tl.to(ball, { autoAlpha: 0, duration: 0.12 }, 2.88);
  tl.fromTo(
    art("carne"),
    { autoAlpha: 0, scaleX: 1.18, scaleY: 0.5 },
    { autoAlpha: 1, scaleX: 1, scaleY: 1, duration: 0.5, ease: ease.smash, immediateRender: false },
    2.86,
  );
  tl.to(art("base"), { keyframes: { scaleY: [1, 0.93, 1] }, duration: 0.3 }, 2.88);
  annotate("carne", 2.95);

  // 4. queijo: cai, amolece e escorre
  tl.to(piece("queijo"), { yPercent: stack("queijo"), duration: 0.55, ease: "power2.in" }, 3.55);
  tl.to(art("queijo"), { scaleX: 1.05, scaleY: 1.14, rotation: -1.5, transformOrigin: "50% 20%", duration: 0.6, ease: ease.gota }, 4.1);
  tl.to(drips, { scaleY: 1, duration: 0.7, ease: ease.gota, stagger: 0.14 }, 4.1);
  annotate("queijo", 4.15);

  // 5. vegetais: vêm da profundidade
  tl.to(depth, { autoAlpha: 1, scale: 1, filter: "blur(0px)", duration: 0.7, ease: "power2.out", stagger: 0.18 }, 4.7);
  tl.to(piece("tomate"), { yPercent: stack("tomate"), duration: 0.6, ease: ease.empilha }, 5.35);
  tl.to(piece("verdes"), { yPercent: stack("verdes"), duration: 0.6, ease: ease.empilha }, 5.5);
  annotate("vegetais", 5.3);

  // 6. pão de cima: tudo comprime e assenta
  tl.to(piece("topo"), { yPercent: stack("topo"), duration: 0.6, ease: "power3.in" }, 6.1);
  tl.to(burger, { scaleY: 0.92, scaleX: 1.05, transformOrigin: "50% 95%", duration: 0.18, ease: "power2.out" }, 6.68);
  tl.to(burger, { scaleY: 1, scaleX: 1, duration: 0.55, ease: ease.empilha }, 6.86);
  tl.to(q("[data-shadow]"), { scaleX: 1, opacity: 1, duration: 4.5 }, 2.4);
  annotate("topo", 6.75);
  tl.to({}, { duration: 0.4 });

  const follow = (progress: number, duration = 0.45) =>
    gsap.to(tl, { progress, duration, ease: "power2.out", overwrite: true });

  ScrollTrigger.create({
    trigger: q("[data-scene]")[0],
    start: "top top",
    end: isDesktop ? "+=260%" : "+=170%",
    pin: true,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    onUpdate: (self) => {
      follow(Math.min(1, self.progress / 0.94));
    },
  });

  gsap.to(q("[data-hint]"), {
    autoAlpha: 0,
    scrollTrigger: { trigger: q("[data-scene]")[0], start: "top -10%", toggleActions: "play none none reverse" },
  });

  return {
    explode: () => gsap.to(tl, { progress: 0, duration: 1.3, ease: "power2.inOut", overwrite: true }),
    assemble: () => gsap.to(tl, { progress: 1, duration: 3.4, ease: "none", overwrite: true }),
  };
}
