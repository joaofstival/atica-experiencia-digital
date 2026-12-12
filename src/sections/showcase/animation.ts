/**
 * Movimento da vitrine.
 *
 * Desktop: "modo filme" — um palco fixo; a miniatura do próximo lanche cresce (clip-path +
 * a foto viajando do quadro pequeno ao lugar dela, técnica Flip) até virar a cena seguinte.
 * Mobile: cenas empilhadas, cada uma com o próprio gesto ligado ao scroll, sem pin.
 * Movimento reduzido: nada aqui; o CSS já é a composição final.
 */
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { ease, type MotionConditions } from "@/lib/motion";
import { scrollToTarget } from "@/lib/smooth-scroll";

export interface ShowcaseControls {
  jump: (index: number) => void;
  next: () => void;
}

type Q = <T extends Element = HTMLElement>(selector: string) => T[];
const within = (el: Element): Q => (<T extends Element>(selector: string) => Array.from(el.querySelectorAll<T>(selector))) as Q;

/** Posição sem contar transforms, relativa a um ancestral. */
function box(el: HTMLElement, ancestor: HTMLElement) {
  let left = 0;
  let top = 0;
  for (let node: HTMLElement | null = el; node && node !== ancestor; node = node.offsetParent as HTMLElement | null) {
    left += node.offsetLeft;
    top += node.offsetTop;
  }
  return { left, top, width: el.offsetWidth, height: el.offsetHeight };
}

/* ------------------------------------------------------------ efeitos vivos */

/** Lanterna da cena escura: segue o cursor; sem cursor, o scroll varre. */
function createLantern(scene: HTMLElement, canHover: boolean) {
  const art = scene.querySelector<HTMLElement>("[data-art]")!;
  const state = { x: 0.62, y: 0.5 };
  let pointer = false;
  const paint = () => {
    scene.style.setProperty("--lx", `${state.x * 100}%`);
    scene.style.setProperty("--ly", `${state.y * 100}%`);
  };
  const toX = gsap.quickTo(state, "x", { duration: 0.5, ease: "power3.out", onUpdate: paint });
  const toY = gsap.quickTo(state, "y", { duration: 0.5, ease: "power3.out" });
  const move = (event: PointerEvent) => {
    const r = art.getBoundingClientRect();
    pointer = true;
    toX((event.clientX - r.left) / r.width);
    toY((event.clientY - r.top) / r.height);
  };
  const leave = () => {
    pointer = false;
  };
  if (canHover) {
    scene.addEventListener("pointermove", move);
    scene.addEventListener("pointerleave", leave);
  }
  paint();
  return {
    /** p: 0 → 1 */
    sweep(p: number) {
      if (pointer) return;
      state.x = 0.5 + Math.sin(p * Math.PI * 2.2 - 0.9) * 0.26 + p * 0.08;
      state.y = 0.52 + Math.cos(p * Math.PI * 3) * 0.14;
      paint();
    },
    destroy() {
      scene.removeEventListener("pointermove", move);
      scene.removeEventListener("pointerleave", leave);
    },
  };
}

/** Ar tremendo sobre o Fogo Alto: só roda enquanto a cena está na tela. */
function createHeat(scene: HTMLElement) {
  const turbulence = scene.querySelector("[data-turbulence]");
  const hero = scene.querySelector<HTMLElement>("[data-hero]");
  if (!turbulence || !hero) return { toggle: () => {}, destroy: () => {} };
  const state = { f: 0.045 };
  const tween = gsap.to(state, {
    f: 0.075,
    duration: 0.9,
    ease: "sine.inOut",
    repeat: -1,
    yoyo: true,
    paused: true,
    onUpdate: () => turbulence.setAttribute("baseFrequency", `0.008 ${state.f.toFixed(4)}`),
  });
  return {
    toggle(on: boolean) {
      hero.toggleAttribute("data-hot", on);
      if (on) tween.play();
      else tween.pause();
    },
    destroy() {
      tween.kill();
      hero.removeAttribute("data-hot");
    },
  };
}

/* ------------------------------------------------------------ gestos por cena */

type Timeline = gsap.core.Timeline;

/** 01: o nome estreito é prensado até ficar largo; a foto cai no disco rendado. */
function smashIn(tl: Timeline, scene: HTMLElement) {
  const q = within(scene);
  tl.fromTo(
    q("[data-giant]"),
    { "--wdth": 50, scaleY: 1.9, transformOrigin: "50% 0%" },
    { "--wdth": 150, scaleY: 1, duration: 1, ease: ease.smash },
    0,
  )
    .fromTo(q("[data-hero]"), { yPercent: -125, rotate: -14 }, { yPercent: 0, rotate: 0, duration: 0.85, ease: ease.empilha }, 0)
    .fromTo(q("[data-disc]"), { clipPath: "circle(16% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)", duration: 0.45 }, 0.55)
    .fromTo(q("[data-hero]"), { scaleX: 1, scaleY: 1 }, { scaleX: 1.09, scaleY: 0.9, duration: 0.12, yoyo: true, repeat: 1, immediateRender: false }, 0.72);
}

/** Os blocos do destaque são "carimbados" um a um. */
function press(tl: Timeline, el: HTMLElement, at: number, duration: number) {
  tl.fromTo(
    el,
    { autoAlpha: 0, scaleY: 0.15, scaleX: 1.25, transformOrigin: "50% 0%" },
    { autoAlpha: 1, scaleY: 1, scaleX: 1, duration, ease: ease.smash },
    at,
  );
}

function waveRise(tl: Timeline, scene: HTMLElement, at: number) {
  const q = within(scene);
  const dip = q("[data-dip]");
  tl.fromTo(q("[data-wave]"), { yPercent: 108 }, { yPercent: 0, duration: 0.75, ease: "power1.inOut" }, at)
    .to(dip, { yPercent: 118, rotate: 9, duration: 0.55, ease: ease.gota }, at + 0.05)
    .set(q("[data-hero]"), { zIndex: 3 }, at + 0.78)
    .to(dip, { yPercent: 0, rotate: 0, duration: 0.55, ease: "back.out(1.5)" }, at + 0.8)
    .fromTo(q("[data-drip]"), { scaleY: 0 }, { scaleY: 1, duration: 0.6, stagger: 0.06, ease: ease.gota }, at + 1.05)
    .fromTo(
      q("[data-letter]"),
      { scaleY: 1, transformOrigin: "50% 0%" },
      { scaleY: (i: number) => 1.1 + ((i * 3) % 4) * 0.07, duration: 0.7, stagger: 0.04, ease: ease.gota },
      at + 0.95,
    )
    .fromTo(q("[data-letter-drip]"), { scaleY: 0 }, { scaleY: 1, duration: 0.8, stagger: 0.05, ease: ease.gota }, at + 1);
}

/** Distância do lugar final de cada espécime até o centro do arco. */
function toCenter(item: HTMLElement, scene: HTMLElement, axis: "x" | "y") {
  const arch = box(scene.querySelector<HTMLElement>("[data-hero]")!, scene);
  const own = box(item, scene);
  return axis === "x"
    ? arch.left + arch.width / 2 - (own.left + own.width / 2)
    : arch.top + arch.height / 2 - (own.top + own.height / 2);
}

function burst(tl: Timeline, scene: HTMLElement, at: number, andBack: boolean) {
  const q = within(scene);
  const specimens = q("[data-specimen]");
  const labels = q("[data-label]");
  const center = { x: (_: number, el: HTMLElement) => toCenter(el, scene, "x"), y: (_: number, el: HTMLElement) => toCenter(el, scene, "y") };
  tl.fromTo(
    specimens,
    { x: center.x, y: center.y, scale: 0.35, rotate: 0 },
    { x: 0, y: 0, scale: 1, rotate: (i: number) => (i % 2 ? 4 : -4), duration: 0.55, stagger: 0.03, ease: "expo.out" },
    at,
  )
    .fromTo(q("[data-hero]"), { scale: 1 }, { scale: 0.9, duration: 0.3, ease: "power2.out", immediateRender: false }, at)
    .fromTo(labels, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.3, stagger: 0.07 }, at + 0.35);
  if (!andBack) return;
  tl.to(labels, { clipPath: "inset(0% 100% 0% 0%)", duration: 0.2 }, at + 1.15)
    .to(specimens, { x: center.x, y: center.y, scale: 0.35, rotate: 0, duration: 0.4, stagger: 0.03, ease: "power3.in" }, at + 1.25)
    .to(q("[data-hero]"), { scale: 1.06, duration: 0.16, ease: "power2.out" }, at + 1.66)
    .to(q("[data-hero]"), { scale: 1, duration: 0.2, ease: ease.empilha }, at + 1.82);
}

function fly(tl: Timeline, scene: HTMLElement, at: number, duration: number) {
  within(scene)("[data-flight]").forEach((pepper, i) => {
    const spin = Number(pepper.dataset.flight);
    const fromLeft = i % 2 === 0;
    tl.fromTo(
      pepper,
      { x: () => (fromLeft ? -pepper.offsetWidth * 1.5 : scene.offsetWidth * 1.1), rotate: spin },
      { x: () => (fromLeft ? scene.offsetWidth * 1.1 : -pepper.offsetWidth * 1.5), rotate: spin + (fromLeft ? 260 : -220), duration: duration * (0.6 + (i % 3) * 0.18), ease: "none" },
      at + i * duration * 0.07,
    );
  });
}

/* ------------------------------------------------------------ desktop: filme */

const LENGTH: Record<string, number> = { smash: 2, smoke: 1.4, drip: 1.9, garden: 2, heat: 2 };
const GROW = 0.7;

function film(root: HTMLElement, canHover: boolean) {
  const q = within(root);
  root.dataset.mode = "film";

  const stage = q("[data-stage]")[0];
  const scenes = q("[data-scene]");
  const hud = q("[data-hud]")[0];
  const probe = q("[data-probe]")[0];
  const next = q<HTMLButtonElement>("[data-next]")[0];
  const nextLabels = q("[data-next-label]");
  const ticks = q("[data-tick]");
  const current = q("[data-current]")[0];

  const lanternScene = scenes.find((s) => s.dataset.kind === "smoke");
  const lantern = lanternScene ? createLantern(lanternScene, canHover) : null;
  const heatScene = scenes.find((s) => s.dataset.kind === "heat");
  const heat = heatScene ? createHeat(heatScene) : null;

  // entrada: acontece enquanto a seção chega, antes do palco fixar
  const entry = gsap.timeline({ scrollTrigger: { trigger: stage, start: "top 85%", end: "top top", scrub: 0.4 } });
  if (scenes[0]?.dataset.kind === "smash") smashIn(entry, scenes[0]);

  const thumbClip = () => {
    const t = box(next, stage);
    const bottom = stage.offsetHeight - t.top - t.height;
    const right = stage.offsetWidth - t.left - t.width;
    return `inset(${t.top}px ${right}px ${bottom}px ${t.left}px round 18px)`;
  };
  const inThumb = (hero: HTMLElement) => {
    const t = () => box(next, stage);
    const h = () => box(hero, stage);
    return {
      x: () => t().left + t().width / 2 - (h().left + h().width / 2),
      y: () => t().top + t().height / 2 - 8 - (h().top + h().height / 2),
      scale: () => Math.min((t().width * 0.92) / h().width, (t().height * 0.92) / h().height),
    };
  };

  const starts: number[] = [];
  const swaps: number[] = [];
  const tl = gsap.timeline({ defaults: { ease: "none" } });
  let time = 0;

  scenes.forEach((scene, i) => {
    const kind = scene.dataset.kind!;
    const length = LENGTH[kind] ?? 1.6;
    const sq = within(scene);
    const hero = sq("[data-hero]")[0];
    const late = sq("[data-late]");
    starts.push(time);

    if (i > 0) {
      // miniatura durante a cena anterior
      const previous = starts[i - 1];
      tl.set(scene, { autoAlpha: 1, clipPath: thumbClip }, previous + 0.001);
      tl.set(late, { autoAlpha: 0 }, previous + 0.001);
      tl.fromTo(hero, inThumb(hero), { ...inThumb(hero), duration: 0.001, immediateRender: false }, previous + 0.001);
      // cresce até ser a tela
      const grow = time - GROW;
      tl.fromTo(
        scene,
        { clipPath: thumbClip },
        { clipPath: "inset(0px 0px 0px 0px round 0px)", duration: GROW, ease: "power2.inOut", immediateRender: false },
        grow,
      )
        .fromTo(hero, inThumb(hero), { x: 0, y: 0, scale: 1, duration: GROW, ease: "power2.inOut", immediateRender: false }, grow)
        .to(late, { autoAlpha: 1, duration: 0.25, stagger: 0.02 }, grow + GROW * 0.7)
        .set(scenes[i - 1], { autoAlpha: 0 }, time + 0.001);
      swaps.push(grow + GROW * 0.85);
    }

    if (kind === "smash") {
      sq("[data-feature]")
        .sort((a, b) => Number(a.dataset.feature) - Number(b.dataset.feature))
        .forEach((feature, n) => press(tl, feature, time + 0.08 + n * 0.3, 0.3));
    }
    if (kind === "smoke") {
      const darkness = sq("[data-darkness]")[0];
      tl.fromTo(darkness, { "--lr": "120vw" }, { "--lr": "13vw", duration: 0.35, ease: "power3.out", immediateRender: false }, time - 0.05);
      const proxy = { p: 0 };
      tl.fromTo(proxy, { p: 0 }, { p: 1, duration: length - 0.2, onUpdate: () => lantern?.sweep(proxy.p) }, time)
        .to(darkness, { "--lr": "26vw", duration: 0.3 }, time + length - 0.3);
    }
    if (kind === "drip") waveRise(tl, scene, time + 0.05);
    if (kind === "garden") burst(tl, scene, time + 0.02, true);
    if (kind === "heat") {
      const track = sq("[data-track]")[0];
      tl.fromTo(track, { x: 0 }, { x: () => -(track.scrollWidth - (track.parentElement ?? stage).offsetWidth), duration: length * 0.6, ease: "power1.inOut" }, time + length * 0.22);
      tl.fromTo(sq("[data-fill]"), { scaleX: 0 }, { scaleX: 1, duration: 0.18, stagger: 0.14 }, time + length * 0.5);
      fly(tl, scene, time - 0.2, length + 0.2);
    }

    time += length;
    if (i < scenes.length - 1) time += GROW;
  });
  tl.set({}, {}, time);

  // estado inicial: só a primeira cena
  gsap.set(scenes.slice(1), { autoAlpha: 0 });

  // a foto do próximo é carregada antes de a miniatura aparecer (senão ela chega vazia)
  let near = false;
  const prime = (index: number) => {
    if (!near) return;
    scenes.slice(index, index + 2).forEach((scene) => scene.querySelectorAll("img").forEach((img) => (img.loading = "eager")));
  };
  ScrollTrigger.create({
    trigger: stage,
    start: "top bottom+=100%",
    onEnter: () => {
      near = true;
      prime(Math.max(0, active));
    },
  });

  let active = -1;
  const show = (index: number) => {
    if (index === active) return;
    active = index;
    const theme = scenes[index].dataset.theme ?? "carvao";
    hud.dataset.theme = theme;
    probe.dataset.theme = theme;
    current.textContent = String(index + 1).padStart(2, "0");
    ticks.forEach((tick, i) => (i === index ? tick.setAttribute("aria-current", "step") : tick.removeAttribute("aria-current")));
    nextLabels.forEach((label, i) => (label.hidden = i !== index + 1));
    next.toggleAttribute("data-off", index >= scenes.length - 1);
    next.disabled = index >= scenes.length - 1;
    scenes.forEach((scene, i) => (scene.inert = i !== index));
    heat?.toggle(scenes[index] === heatScene);
    prime(index);
  };

  const trigger = ScrollTrigger.create({
    trigger: stage,
    start: "top top",
    end: "+=460%",
    pin: true,
    anticipatePin: 1,
    scrub: 0.5,
    animation: tl,
    invalidateOnRefresh: true,
    onToggle: (self) => heat?.toggle(self.isActive && scenes[active] === heatScene),
  });
  const sync = () => show(swaps.filter((s) => tl.time() >= s).length);
  tl.eventCallback("onUpdate", sync);
  show(0);
  heat?.toggle(false);

  const jump = (index: number) => {
    const i = Math.min(scenes.length - 1, Math.max(0, index));
    // um pouco depois do começo da cena, já com o conteúdo à vista
    const at = i === 0 ? 0 : starts[i] + (scenes[i].dataset.kind === "garden" ? 0.9 : 0.55);
    scrollToTarget(trigger.start + (at / tl.duration()) * (trigger.end - trigger.start), { duration: 1.2 });
  };

  return {
    controls: { jump, next: () => jump(active + 1) },
    cleanup: () => {
      delete root.dataset.mode;
      lantern?.destroy();
      heat?.destroy();
      scenes.forEach((scene) => (scene.inert = false));
    },
  };
}

/* ------------------------------------------------------------ mobile: empilhado */

function stacked(root: HTMLElement) {
  const q = within(root);
  const disposers: (() => void)[] = [];

  q("[data-scene]").forEach((scene) => {
    const sq = within(scene);
    const kind = scene.dataset.kind;
    const art = sq("[data-art]")[0];
    const scrubbed = (start: string, end: string, trigger: Element = art) =>
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger, start, end, scrub: 0.4, invalidateOnRefresh: true },
      });

    if (kind === "smash") {
      smashIn(scrubbed("top 95%", "top 25%", sq("[data-giant]")[0]), scene);
      sq("[data-feature]").forEach((feature) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: feature, start: "top 90%", once: true } });
        press(tl, feature, 0, 0.6);
      });
    }
    if (kind === "smoke") {
      const lantern = createLantern(scene, false);
      const proxy = { p: 0 };
      scrubbed("top 80%", "bottom 30%").fromTo(proxy, { p: 0 }, { p: 1, onUpdate: () => lantern.sweep(proxy.p) });
      gsap.set(sq("[data-darkness]"), { "--lr": "34vw" });
      disposers.push(lantern.destroy);
    }
    if (kind === "drip") waveRise(scrubbed("top 75%", "bottom 55%"), scene, 0);
    if (kind === "garden") burst(scrubbed("top 80%", "center 45%"), scene, 0, false);
    if (kind === "heat") {
      const heat = createHeat(scene);
      ScrollTrigger.create({ trigger: art, start: "top 90%", end: "bottom 10%", onToggle: (self) => heat.toggle(self.isActive) });
      disposers.push(heat.destroy);
      fly(scrubbed("top bottom", "bottom top"), scene, 0, 1);
      scrubbed("top 75%", "center 40%", sq("[data-fill]")[0]?.closest("ol") ?? art).fromTo(
        sq("[data-fill]"),
        { scaleX: 0 },
        { scaleX: 1, stagger: 0.3 },
      );
    }
  });

  return {
    controls: { jump: () => {}, next: () => {} },
    cleanup: () => disposers.forEach((dispose) => dispose()),
  };
}

export function showcaseMotion(root: HTMLElement, { isDesktop, reduce, canHover }: MotionConditions) {
  if (reduce) return { controls: { jump: () => {}, next: () => {} }, cleanup: undefined };
  return isDesktop ? film(root, canHover) : stacked(root);
}
