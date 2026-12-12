import { gsap } from "@/lib/gsap";
import { ease, type MotionConditions } from "@/lib/motion";

/**
 * Um palco fixo com três atos numa timeline só (1 unidade = 1/200 do trecho no desktop):
 * voo em arco → galeria horizontal → corte de faca.
 */
export function ingredientsTimeline(root: HTMLElement, { isDesktop, reduce }: MotionConditions) {
  if (reduce) {
    root.dataset.static = "true";
    return () => {
      delete root.dataset.static;
    };
  }

  const q = gsap.utils.selector(root);
  const one = (s: string) => q(s)[0] as HTMLElement;
  const stage = one("[data-stage]");
  const flight = one("[data-flight]");
  const gallery = one("[data-gallery]");
  const track = one("[data-track]");
  const slice = one("[data-slice]");

  // imagens dos atos ainda fora da tela: baixar antes de entrarem
  const io = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      stage.querySelectorAll("img").forEach((img) => (img.loading = "eager"));
      io.disconnect();
    },
    { rootMargin: "150% 0px" },
  );
  io.observe(stage);

  /* efeitos por capítulo, conforme a posição de cada um na tela */
  const panels = (q("[data-panel]") as HTMLElement[]).map((panel) => ({
    panel,
    zoom: panel.querySelectorAll("[data-zoom]"),
    side: panel.querySelector('[data-shape="side"]'),
    name: panel.querySelector<HTMLElement>("[data-name]")!,
    outline: panel.querySelectorAll("[data-outline]"),
  }));
  const unit = gsap.utils.clamp(-1, 1);
  const parallax = () => {
    const width = gallery.clientWidth;
    const x = Number(gsap.getProperty(track, "x"));
    for (const p of panels) {
      // -1 (saindo pela esquerda) … 0 (no centro) … 1 (entrando pela direita)
      const d = unit((p.panel.offsetLeft + x + p.panel.offsetWidth / 2 - width / 2) / (width * 0.6));
      gsap.set(p.zoom, { scale: 1.06 + Math.abs(d) * 0.34, xPercent: d * 7 });
      if (p.side) gsap.set(p.side, { xPercent: d * 45, rotation: d * 14 });
      p.name.style.setProperty("--wdth", String(Math.round(62 + Math.abs(d) * 38)));
      gsap.set(p.outline, { drawSVG: `${Math.round(Math.min(1, (1 - d) * 1.4) * 100)}%` });
    }
  };

  const distance = () => Math.max(0, track.scrollWidth - gallery.clientWidth);
  const slide = isDesktop ? 90 : 115;
  const gate = 65;
  const cutAt = gate + slide - 4;

  const tl = gsap.timeline({
    defaults: { ease: "none" },
    scrollTrigger: {
      trigger: stage,
      start: "top top",
      end: isDesktop ? "+=200%" : "+=100%",
      scrub: 0.5,
      pin: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onRefresh: parallax,
    },
  });

  /* 1. voo em arco: os ingredientes saem da foto, que cresce */
  tl.fromTo(one("[data-hero]"), { scale: 0.7, rotation: -4 }, { scale: 1.04, rotation: 2, duration: 55, ease: "power1.out" }, 0);
  tl.fromTo(one("[data-title]"), { "--wdth": 50 }, { "--wdth": isDesktop ? 112 : 90, duration: 55 }, 0);

  // o bloco de fora posiciona (CSS); o de dentro voa (GSAP)
  (q("[data-flyer]") as HTMLElement[]).forEach((flyer, i) => {
    const piece = flyer.firstElementChild as HTMLElement;
    const bend = Number(flyer.dataset.bend);
    const x = () => flight.clientWidth / 2 - flyer.offsetLeft;
    const y = () => flight.clientHeight / 2 - flyer.offsetTop;
    const at = 1 + i * 3;
    // curva: sai do lanche, abre para o lado e pousa no lugar
    tl.fromTo(
      piece,
      { scale: 0.3, rotation: Number(flyer.dataset.spin) },
      {
        scale: 1,
        rotation: 0,
        duration: 34,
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
    tl.fromTo(piece, { autoAlpha: 0 }, { autoAlpha: 1, duration: 6 }, at);
    // continuam flutuando até a galeria chegar
    tl.to(piece, { yPercent: bend * -9, rotation: bend * 8, duration: 24 }, 46);
  });

  tl.fromTo(q("[data-swoosh]"), { drawSVG: "0% 0%" }, { drawSVG: "0% 100%", duration: 32, stagger: 5, ease: ease.gota }, 3);
  tl.fromTo(one("[data-intro]"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 14 }, 26);

  /* 2. a galeria entra pela direita e corre o que sobra da trilha */
  tl.fromTo(gallery, { xPercent: 100 }, { xPercent: 0, duration: 18, ease: "power2.inOut" }, gate - 14);
  tl.to(flight, { xPercent: -28, duration: 18, ease: "power2.inOut" }, gate - 14);
  tl.fromTo(track, { x: 0 }, { x: () => -distance(), duration: slide, onUpdate: parallax }, gate);

  /* 3. corte de faca: sobe, risca, separa e revela o que vem */
  tl.fromTo(slice, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 13, ease: "power2.inOut" }, cutAt);
  tl.fromTo(one("[data-blade]"), { drawSVG: "0% 0%" }, { drawSVG: "0% 100%", duration: 8, ease: "power3.in" }, cutAt + 13);
  tl.to(one("[data-blade]"), { drawSVG: "100% 100%", duration: 5 }, cutAt + 22);
  tl.to(one('[data-half="upper"]'), { yPercent: -64, xPercent: -5, rotation: -3, duration: 18, ease: "power2.in" }, cutAt + 23);
  tl.to(one('[data-half="lower"]'), { yPercent: 66, xPercent: 5, rotation: 2, duration: 18, ease: "power2.in" }, cutAt + 23);
  tl.fromTo(one("[data-cut-title]"), { "--wdth": 150, scale: 1.12 }, { "--wdth": 70, scale: 1, duration: 20, ease: ease.smash }, cutAt + 25);
  tl.to({}, { duration: 4 }, cutAt + 45);

  return () => io.disconnect();
}
