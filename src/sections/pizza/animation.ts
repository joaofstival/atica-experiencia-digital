/**
 * ATIÇA Forno: um palco fixo com quatro atos (brasa → fatia → toca-discos → macro).
 * Só transform, opacity, clip-path e variáveis CSS.
 */
import type { RefObject } from "react";
import type { FrameSequenceHandle } from "@/components/media/FrameSequence";
import { gsap } from "@/lib/gsap";
import { ease, type MotionConditions } from "@/lib/motion";
import { scrollToTarget } from "@/lib/smooth-scroll";

/* marcos da linha do tempo (unidades arbitrárias; o total vira 100% do pin) */
const T = {
  flood: 9,
  slice: 28,
  frames: 34,
  deck: 53,
  firstSwap: 64,
  swapEvery: 9,
  textures: 93,
  end: 108,
};

export function pizzaTimeline(
  root: HTMLElement,
  { isDesktop, reduce }: MotionConditions,
  seq: RefObject<FrameSequenceHandle | null>,
) {
  if (reduce) return;
  const q = gsap.utils.selector(root);
  const stage = q("[data-stage]")[0] as HTMLElement;
  const flavors = q("[data-flavor]") as HTMLElement[];
  const records = q("[data-record]") as HTMLElement[];
  const cards = q("[data-card]") as HTMLElement[];
  const dots = q("[data-goto]") as HTMLElement[];
  const arm = q("[data-arm]");
  const from = isDesktop ? "72% 52%" : "50% 70%";

  root.dataset.animated = "true";

  const setTheme = (name: "forno" | "lenha") => {
    if (stage.dataset.theme !== name) stage.dataset.theme = name;
  };
  setTheme("lenha");

  let current = -1;
  const setFlavor = (index: number) => {
    if (index === current) return;
    current = index;
    dots.forEach((dot, i) => dot.setAttribute("aria-current", i === index ? "true" : "false"));
  };
  setFlavor(0);

  gsap.set(q("[data-flood]"), { clipPath: `circle(0% at ${from})` });
  gsap.set(q('[data-act="slice"]'), { clipPath: `circle(0% at ${from})` });
  gsap.set(q('[data-act="deck"]'), { clipPath: "inset(0% 0% 0% 100%)" });
  gsap.set(q('[data-act="textures"]'), { clipPath: "circle(0% at 50% 100%)" });

  /* antes do pin: o brilho do forno cresce enquanto a seção entra */
  gsap.fromTo(
    q("[data-glow]"),
    { scale: 0.12, opacity: 0.4 },
    { scale: 0.75, opacity: 1, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "top top", scrub: true } },
  );

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: root,
      start: "top top",
      end: isDesktop ? "+=220%" : "+=110%",
      scrub: 0.6,
      pin: stage,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
    onUpdate: () => {
      const t = tl.time();
      setTheme(t < T.flood + 4.5 || t >= T.textures + 3 ? "lenha" : "forno");
      setFlavor(Math.max(0, Math.min(flavors.length - 1, Math.floor((t - T.firstSwap + T.swapEvery / 2) / T.swapEvery))));
    },
  });

  /* ato 1 */
  tl.fromTo(
    q("[data-hearth]"),
    { scale: 0.46, yPercent: isDesktop ? 24 : 12 },
    { scale: 1, yPercent: 0, duration: 16, ease: ease.inOut },
    0,
  )
    .fromTo(q("[data-hero-disc]"), { rotation: -140 }, { rotation: 190, duration: T.slice + 4 }, 0)
    .fromTo(q("[data-glow]"), { scale: 0.75 }, { scale: 2.6, duration: 12, ease: "power2.in", immediateRender: false }, 2)
    .to(q("[data-flood]"), { clipPath: `circle(150% at ${from})`, duration: 9, ease: "power2.in" }, T.flood - 2)
    .fromTo(q("[data-ring]"), { scale: 0.2, opacity: 0, rotation: -110 }, { scale: 1, opacity: 1, rotation: 0, duration: 12, ease: ease.out }, T.flood)
    .to(q("[data-ring]"), { rotation: 74, duration: T.slice + 4 - (T.flood + 12) }, T.flood + 12)
    .fromTo(q("[data-satellite]"), { rotation: 130 }, { rotation: -100, duration: T.slice - 5 }, T.flood)
    .fromTo(q("[data-stamp]"), { rotation: -90, scale: 0 }, { rotation: 0, scale: 1, duration: 6, ease: ease.out }, T.flood + 5)
    .to(q("[data-stamp]"), { rotation: 160, duration: 14 }, T.flood + 11);

  /* ato 2: a boca do forno abre sobre a pizza */
  const frames = { p: 0 };
  tl.to(q('[data-act="slice"]'), { clipPath: `circle(150% at ${from})`, duration: 6, ease: "power2.inOut" }, T.slice)
    .fromTo(q("[data-mouth]"), { rotation: -12, scale: 0.7 }, { rotation: 0, scale: 1, duration: 8, ease: ease.out }, T.slice)
    .to(frames, { p: 1, duration: T.deck - T.frames, onUpdate: () => seq.current?.setProgress(frames.p) }, T.frames);

  /* ato 3: o toca-discos entra pela direita */
  tl.to(q('[data-act="deck"]'), { clipPath: "inset(0% 0% 0% 0%)", duration: 6, ease: "power2.inOut" }, T.deck)
    .fromTo(q("[data-platter]"), { rotation: -200, xPercent: 40 }, { rotation: 0, xPercent: 0, duration: 8, ease: ease.out }, T.deck)
    .fromTo(q("[data-spin]"), { rotation: -90 }, { rotation: 0, duration: 8, ease: ease.out }, T.deck)
    .fromTo(arm, { rotation: -34 }, { rotation: 0, duration: 4, ease: ease.inOut }, T.deck + 4);

  for (let i = 1; i < flavors.length; i++) {
    const at = T.firstSwap + (i - 1) * T.swapEvery;
    tl.to(arm, { rotation: -26, duration: 1.5, ease: "power1.out" }, at)
      .to(q("[data-platter]"), { rotation: i * 360, duration: 5, ease: "power2.inOut" }, at)
      .to(q("[data-spin]"), { rotation: i * 360, duration: 5, ease: "power2.inOut" }, at)
      .fromTo(records[i], { "--sweep": "0deg" }, { "--sweep": "360deg", duration: 4.4, ease: "power1.inOut" }, at + 0.4)
      .fromTo(
        cards[i - 1],
        { clipPath: "inset(0% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 100% 0%)", duration: 1.8, ease: "power2.in", immediateRender: false },
        at + 0.6,
      )
      .fromTo(cards[i], { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 2.2, ease: ease.out }, at + 2.4)
      .to(arm, { rotation: 0, duration: 1.6, ease: ease.smash }, at + 4.4);
  }

  /* ato 4: macro */
  tl.to(q('[data-act="textures"]'), { clipPath: "circle(150% at 50% 100%)", duration: 6, ease: "power2.inOut" }, T.textures)
    .fromTo(q("[data-lens]"), { scale: 0.3, rotation: -120 }, { scale: 1, rotation: 0, duration: 9, stagger: 1.4, ease: ease.out }, T.textures + 2)
    .fromTo(q("[data-lens-image]"), { rotation: -40, scale: 1.55 }, { rotation: 14, scale: 1.12, duration: T.end - T.textures - 2 }, T.textures + 2)
    .to({}, { duration: 1 }, T.end - 1);

  /* teclado e botões: levam o scroll até o ato certo */
  const goTo = (time: number) => {
    const st = tl.scrollTrigger!;
    scrollToTarget(st.start + (time / tl.duration()) * (st.end - st.start));
  };
  const flavorTime = (index: number) => (index === 0 ? T.firstSwap - 2 : T.firstSwap + (index - 1) * T.swapEvery + 6.5);
  const actTime: Record<string, number> = { fire: T.slice - 4, slice: T.deck - 1, textures: T.end };

  const onClick = (event: Event) => {
    const dot = (event.target as HTMLElement).closest<HTMLElement>("[data-goto]");
    if (dot) goTo(flavorTime(Number(dot.dataset.goto)));
  };
  const onFocus = (event: FocusEvent) => {
    const target = event.target as HTMLElement;
    // só foco vindo do teclado
    if (!target.matches(":focus-visible")) return;
    const flavor = target.closest<HTMLElement>("[data-flavor]");
    if (flavor) return goTo(flavorTime(Number(flavor.dataset.flavor)));
    const act = target.closest<HTMLElement>("[data-act]")?.dataset.act;
    if (act && act in actTime) goTo(actTime[act]);
  };
  root.addEventListener("click", onClick);
  root.addEventListener("focusin", onFocus);

  return () => {
    root.removeEventListener("click", onClick);
    root.removeEventListener("focusin", onFocus);
    delete root.dataset.animated;
    stage.dataset.theme = "forno";
  };
}
