/**
 * Trilho de comandas: o trilho corre com o scroll; cada ticket é um pêndulo que
 * reage à velocidade e volta como mola.
 */
import { gsap, ScrollTrigger } from "@/lib/gsap";
import type { MotionConditions } from "@/lib/motion";

export function railMotion(root: HTMLElement, { isDesktop, reduce }: MotionConditions) {
  if (reduce) return;
  const q = gsap.utils.selector(root);
  const stage = q("[data-stage]")[0] as HTMLElement;
  const track = q("[data-track]")[0] as HTMLElement;
  const tickets = q("[data-ticket]") as HTMLElement[];
  root.dataset.animated = "true";

  const first = () => tickets[0].offsetWidth;
  /* começa com o primeiro ticket um pouco à direita e termina com o último no centro */
  const startX = () => (isDesktop ? window.innerWidth * 0.3 : (window.innerWidth - first()) / 2);
  const endX = () => {
    const last = tickets[tickets.length - 1].parentElement!;
    return window.innerWidth / 2 - (last.offsetLeft + last.offsetWidth / 2);
  };

  const print = () => {
    const limit = window.innerWidth * (isDesktop ? 0.72 : 0.8);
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
    const x = Number(gsap.getProperty(track, "x"));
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

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: root,
      start: "top top",
      end: isDesktop ? "+=150%" : "+=130%",
      scrub: 0.5,
      pin: stage,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
    onUpdate: print,
  });
  tl.fromTo(track, { x: startX }, { x: endX, ease: "none" });

  let ticking = false;
  const run = (on: boolean) => {
    if (on === ticking) return;
    ticking = on;
    lastX = null;
    if (on) gsap.ticker.add(swing);
    else gsap.ticker.remove(swing);
  };
  ScrollTrigger.create({
    trigger: root,
    start: "top bottom",
    end: () => `+=${window.innerHeight * 3.6}`,
    onToggle: (self) => run(self.isActive),
    onEnter: print,
    refreshPriority: -1,
  });

  /* teclado: traz o ticket focado para o centro */
  const onFocus = (event: FocusEvent) => {
    const target = event.target as HTMLElement;
    if (!target.matches(":focus-visible")) return;
    const st = tl.scrollTrigger!;
    window.scrollTo({ top: st.end });
  };
  root.addEventListener("focusin", onFocus);

  return () => {
    run(false);
    root.removeEventListener("focusin", onFocus);
    delete root.dataset.animated;
    for (const ticket of tickets) delete ticket.dataset.printed;
  };
}
