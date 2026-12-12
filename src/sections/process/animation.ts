import type { ProcessStep } from "@/content/sections/process";
import type { FrameSequenceAsset } from "@/content/types";
import { pad } from "@/lib/format";
import { gsap } from "@/lib/gsap";
import { ease, type MotionConditions } from "@/lib/motion";

export const clock = (seconds: number) => `${pad(Math.floor(seconds / 60))}:${pad(Math.floor(seconds % 60))}`;

export const frameUrl = (asset: FrameSequenceAsset, index: number) =>
  asset.pattern.replace("{i}", pad(index + 1, asset.pad));

/**
 * Baixa frames e imagens quando o palco se aproxima. O FrameSequence só começa quando o
 * próprio canvas aparece, e ele fica escondido pelo clip-path até a íris abrir.
 */
function preload(stage: HTMLElement, steps: ProcessStep[]) {
  const io = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      stage.querySelectorAll("img").forEach((img) => (img.loading = "eager"));
      for (const { media } of steps) {
        const frames = media.frames;
        if (frames) for (let i = 0; i < frames.count; i++) new Image().src = frameUrl(frames, i);
      }
    },
    { rootMargin: "200% 0px" },
  );
  io.observe(stage);
  return () => io.disconnect();
}

/** borda de vapor: mesma quantidade de pontos para o clip-path interpolar */
const vapor = (y: number) => {
  const wave = [0, -7, -2, -9, -3, -8, -1, -6, -2, -9, 0];
  return `polygon(${wave.map((d, i) => `${i * 10}% ${y + d}%`).join(", ")}, 100% 100%, 0% 100%)`;
};

interface Hooks {
  steps: ProcessStep[];
  onStep: (index: number) => void;
  onFrames: (progress: number) => void;
}

export function processTimeline(root: HTMLElement, { isDesktop, reduce }: MotionConditions, hooks: Hooks) {
  if (reduce) {
    root.dataset.static = "true";
    return () => {
      delete root.dataset.static;
    };
  }

  const q = gsap.utils.selector(root);
  const one = (s: string) => q(s)[0] as HTMLElement;
  const stage = one("[data-stage]");
  const layers = q("[data-step]") as HTMLElement[];
  const [, smash, crosta, queijo, papel] = layers;
  const media = (el: HTMLElement) => el.querySelector("[data-media]");
  const name = (el: HTMLElement) => el.querySelector("[data-name]");
  const caption = (el: HTMLElement) => el.querySelector("[data-caption]");

  const timer = one("[data-timer]");
  const temp = one("[data-temp]");
  const { steps } = hooks;
  // cada passo ocupa 1 unidade da timeline; o valor cheio chega no meio dele
  const at = steps.map((_, i) => i + 0.5);
  const seconds = gsap.utils.pipe(
    gsap.utils.clamp(at[0], at[at.length - 1]),
    (t: number) => {
      const i = Math.min(at.length - 2, Math.floor(t - at[0]));
      const f = t - at[i];
      return {
        s: gsap.utils.interpolate(steps[i].seconds, steps[i + 1].seconds, f),
        c: gsap.utils.interpolate(steps[i].temperature, steps[i + 1].temperature, f),
      };
    },
  );

  const frames = { p: 0 };
  let current = -1;

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: stage,
      start: "top top",
      end: isDesktop ? "+=245%" : "+=110%",
      scrub: 0.5,
      pin: true,
      anticipatePin: 1,
    },
    onUpdate() {
      const t = tl.time();
      const v = seconds(t) as { s: number; c: number };
      timer.textContent = clock(v.s);
      temp.textContent = String(Math.round(v.c));
      stage.style.setProperty("--heat", String(Math.max(0, (v.c - 180) / 55)));
      const step = Math.min(steps.length, Math.floor(t + 0.15));
      if (step !== current) {
        current = step;
        hooks.onStep(step);
      }
    },
  });

  // Bola: a primeira cena já está no ar; o título respira
  tl.fromTo(media(layers[0]), { scale: 1.18 }, { scale: 1, duration: 1 }, 0);
  tl.fromTo(name(layers[0]), { "--wdth": 150 }, { "--wdth": 75, duration: 1 }, 0);

  // Smash: íris + a prensa (a imagem achata e o título se espalha)
  tl.fromTo(smash, { clipPath: "circle(0% at 50% 50%)" }, { clipPath: "circle(100% at 50% 50%)", duration: 0.35, ease: "power2.in" }, 0.8);
  tl.fromTo(media(smash), { scaleX: 0.9, scaleY: 1.35 }, { scaleX: 1, scaleY: 1, duration: 0.45, ease: ease.smash }, 1.05);
  tl.fromTo(name(smash), { "--wdth": 50, scaleY: 1.9 }, { "--wdth": isDesktop ? 130 : 90, scaleY: 1, duration: 0.45, ease: ease.smash }, 1.05);
  tl.to(frames, { p: 1, duration: 1.15, onUpdate: () => hooks.onFrames(frames.p) }, 0.95);

  // Crosta: cortina que abre do meio
  tl.fromTo(crosta, { clipPath: "inset(0% 50% 0% 50%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.35, ease: "power2.inOut" }, 1.85);
  tl.fromTo(media(crosta), { scale: 1.3 }, { scale: 1.02, duration: 1.15 }, 1.85);
  tl.fromTo(name(crosta), { "--wdth": 125 }, { "--wdth": 70, duration: 0.8 }, 1.9);

  // Queijo: o vapor sobe e leva a cena junto
  tl.fromTo(queijo, { clipPath: vapor(112) }, { clipPath: vapor(-2), duration: 0.5, ease: "power1.inOut" }, 2.8);
  tl.fromTo(q("[data-steam]"), { drawSVG: "0% 0%", autoAlpha: 0 }, { drawSVG: "0% 60%", autoAlpha: 0.3, duration: 0.3, stagger: 0.05 }, 2.75);
  tl.to(q("[data-steam]"), { drawSVG: "100% 100%", autoAlpha: 0, duration: 0.4, stagger: 0.05 }, 3.15);
  tl.fromTo(name(queijo), { yPercent: 60, "--wdth": 50 }, { yPercent: 0, "--wdth": 100, duration: 0.5, ease: ease.gota }, 3);

  // Papel: a cena chega girando, como quem fecha o embrulho
  tl.fromTo(papel, { rotation: -100, scale: 0.15, autoAlpha: 0 }, { rotation: 0, scale: 1, autoAlpha: 1, duration: 0.45, ease: "power3.inOut" }, 3.8);
  tl.fromTo(name(papel), { "--wdth": 150 }, { "--wdth": 75, duration: 0.6 }, 4.1);

  layers.slice(1).forEach((layer, i) => {
    tl.fromTo(caption(layer), { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.25 }, i + 1.25);
  });

  // o texto de um passo sai antes de o próximo entrar, para não se sobrepor
  [0.68, 1.72, 2.68, 3.68, 4.8].forEach((t, i) => {
    tl.to(layers[i].querySelector("[data-copy]"), { autoAlpha: 0, yPercent: -18, duration: 0.14, ease: "power2.in" }, t);
  });

  // Fechado: a folha dobra sobre a tela a partir da diagonal
  tl.fromTo(
    one("[data-wrapped]"),
    { clipPath: "polygon(0% 0%, 0% 0%, 100% 100%, 100% 100%)" },
    { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", duration: 0.5, ease: "power2.inOut" },
    4.9,
  );
  tl.fromTo(one("[data-wrapped-title]"), { "--wdth": 150, scale: 1.2 }, { "--wdth": 90, scale: 1, duration: 0.45, ease: ease.empilha }, 5.2);
  tl.to({}, { duration: 0.3 }, 5.7);

  return preload(stage, steps);
}
