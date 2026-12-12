/**
 * Trilho de comandas: no desktop o trilho corre com o scroll (pin curto); no celular
 * é arrastado com o dedo, sem pin. Cada ticket é um pêndulo que reage à velocidade
 * e volta como mola.
 */
import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { MotionConditions } from "@/lib/motion";

export function railMotion(root: HTMLElement, { isDesktop, reduce }: MotionConditions) {
  if (reduce) return;
  const q = gsap.utils.selector(root);
  const stage = q("[data-stage]")[0] as HTMLElement;
  const rail = q("[data-rail]")[0] as HTMLElement;
  const track = q("[data-track]")[0] as HTMLElement;
  const tickets = q("[data-ticket]") as HTMLElement[];
  root.dataset.animated = "true";
  if (!isDesktop) root.dataset.swipe = "true";

  const print = () => {
    const limit = window.innerWidth * (isDesktop ? 0.92 : 0.85);
    for (const ticket of tickets) {
      if (ticket.dataset.printed) continue;
      const rect = ticket.getBoundingClientRect();
      if (rect.left + rect.width / 2 < limit) ticket.dataset.printed = "true";
    }
  };

  const bodies = tickets.map((element, i) => ({
    angle: 0,
    speed: 0,
    stiffness: 46 + (i % 3) * 9,
    set: gsap.quickSetter(element, "rotation", "deg"),
  }));
  let lastX: number | null = null;
  let velocity = 0;

  const swing = (_time: number, delta: number) => {
    const dt = Math.min(delta, 40) / 1000;
    const x = isDesktop ? Number(gsap.getProperty(track, "x")) : -rail.scrollLeft;
    const vx = lastX === null || !dt ? 0 : (x - lastX) / dt;
    lastX = x;
    velocity += (vx - velocity) * 0.2;
    // o papel fica para trás em relação ao trilho
    const target = gsap.utils.clamp(-8, 8, -velocity / 160);
    for (const body of bodies) {
      body.speed += ((target - body.angle) * body.stiffness - body.speed * 4) * dt;
      body.angle = gsap.utils.clamp(-11, 11, body.angle + body.speed * dt);
      body.set(body.angle);
    }
  };

  let ticking = false;
  const run = (on: boolean) => {
    if (on === ticking) return;
    ticking = on;
    lastX = null;
    if (on) gsap.ticker.add(swing);
    else gsap.ticker.remove(swing);
  };

  const cleanup: (() => void)[] = [];

  if (isDesktop) {
    /* começa na margem e termina com o último ticket encostado na outra */
    const gutter = () => (tickets[0].parentElement as HTMLElement).offsetWidth * 0.15;
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: root,
        start: "top top",
        end: "+=70%",
        scrub: 0.5,
        pin: stage,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
      onUpdate: print,
    });
    tl.fromTo(track, { x: gutter }, { x: () => window.innerWidth - track.offsetWidth - gutter(), ease: "none" });

    /* teclado: traz o fim do trilho para a tela */
    const onFocus = (event: FocusEvent) => {
      if (!(event.target as HTMLElement).matches(":focus-visible")) return;
      window.scrollTo({ top: tl.scrollTrigger!.end });
    };
    root.addEventListener("focusin", onFocus);
    cleanup.push(() => root.removeEventListener("focusin", onFocus));
  } else {
    rail.addEventListener("scroll", print, { passive: true });
    cleanup.push(() => rail.removeEventListener("scroll", print));
  }

  ScrollTrigger.create({
    trigger: root,
    start: "top bottom",
    end: "bottom top",
    onToggle: (self) => run(self.isActive),
    refreshPriority: -1,
  });
  /* imprime os primeiros quando a seção chega */
  ScrollTrigger.create({ trigger: root, start: "top 60%", once: true, onEnter: print, refreshPriority: -1 });

  return () => {
    run(false);
    cleanup.forEach((off) => off());
    delete root.dataset.animated;
    delete root.dataset.swipe;
    for (const ticket of tickets) delete ticket.dataset.printed;
  };
}
