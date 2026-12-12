/**
 * GSAP com todos os plugins registrados uma única vez (Fase 0 — não editar nas sessões).
 *
 * Importe SEMPRE daqui:  import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/lib/gsap";
 * Todos os plugins são gratuitos (inclusive para uso comercial) desde o GSAP 3.13.
 */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MorphSVGPlugin } from "gsap/MorphSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { CustomEase } from "gsap/CustomEase";
import { Observer } from "gsap/Observer";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { useGSAP } from "@gsap/react";

let registered = false;

function register() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(
    useGSAP,
    ScrollTrigger,
    SplitText,
    Flip,
    DrawSVGPlugin,
    MorphSVGPlugin,
    MotionPathPlugin,
    CustomEase,
    Observer,
    InertiaPlugin,
    ScrollToPlugin,
  );

  // Curvas da marca (nomes usados em lib/motion.ts → ease.*)
  // smash: passa do ponto e assenta, como a carne prensada
  CustomEase.create("smash", "M0,0 C0.18,0 0.22,1.18 0.42,1.06 0.58,0.96 0.72,1 1,1");
  // gota: começa lenta e acelera, como molho escorrendo
  CustomEase.create("gota", "M0,0 C0.42,0 0.58,0.08 0.72,0.42 0.84,0.74 0.92,1 1,1");
  // empilha: cai com peso e quica pouco
  CustomEase.create("empilha", "M0,0 C0.26,0 0.4,1.14 0.56,1 0.7,0.93 0.84,1 1,1");
  // brasa: acende devagar e estoura no fim
  CustomEase.create("brasa", "M0,0 C0.6,0 0.72,0.2 0.8,0.55 0.88,0.9 0.94,1 1,1");

  // evita recalcular tudo quando a barra de endereço do celular aparece/some
  ScrollTrigger.config({ ignoreMobileResize: true });
  registered = true;
}

register();

export {
  gsap,
  ScrollTrigger,
  SplitText,
  Flip,
  DrawSVGPlugin,
  MorphSVGPlugin,
  MotionPathPlugin,
  CustomEase,
  Observer,
  InertiaPlugin,
  ScrollToPlugin,
  useGSAP,
};
