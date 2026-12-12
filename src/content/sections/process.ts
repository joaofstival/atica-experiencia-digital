/**
 * Preparo — dono: S2.
 * Cronômetro e temperaturas são ilustrativos (selo obrigatório na seção).
 */
import type { Credit, FrameSequenceAsset, ImageAsset, VideoAsset } from "../types";
import embrulhado from "@/assets/media/process/embrulhado.jpg";

const pexels = (author: string, slug: string): Credit => ({
  author,
  source: "Pexels",
  url: `https://www.pexels.com/video/${slug}/`,
  license: "Licença Pexels",
});

const clip = (name: string, description: string, credit: Credit): VideoAsset => ({
  src: `/media/video/process/${name}.mp4`,
  poster: { src: `/media/video/process/${name}-poster.jpg`, alt: description, credit },
  description,
  credit,
});

const smashCredit = pexels("Mihman Duğanlı", "close-up-of-burgers-cooking-on-a-griddle-37296040");

const smashFrames: FrameSequenceAsset = {
  pattern: "/media/frames/process/smash/f-{i}.webp",
  count: 89,
  pad: 3,
  width: 1280,
  height: 720,
  poster: { src: "/media/frames/process/smash/f-036.webp", alt: "Espátula virando um disco de carne na chapa", credit: smashCredit },
  description: "Espátula soltando e virando discos de carne numa chapa quente",
  credit: smashCredit,
};

/** Como o passo ENTRA em cena. */
export type ProcessTransition = "corte-seco" | "iris" | "cortina" | "vapor" | "giro";

export interface ProcessStep {
  id: string;
  title: string;
  caption: string;
  /** segundos no cronômetro ao chegar neste passo (ilustrativo) */
  seconds: number;
  /** temperatura da chapa em °C (ilustrativa; fica quente o tempo todo) */
  temperature: number;
  media: { video?: VideoAsset; frames?: FrameSequenceAsset };
  transition: ProcessTransition;
}

export interface ProcessContent {
  title: string;
  steps: ProcessStep[];
  /** imagem final: o lanche embrulhado (a costura seguinte rasga o papel) */
  wrapped: { image: ImageAsset; title: string; text: string };
  labels: { timer: string; temperature: string; seal: string };
}

export const processContent: ProcessContent = {
  title: "O ritual",
  steps: [
    {
      id: "bola",
      title: "Bola",
      caption: "Carne moída, porcionada e solta. Sem apertar antes da hora.",
      seconds: 0,
      temperature: 200,
      media: {
        video: clip("bola", "Mãos com luvas soltando carne moída numa bandeja", pexels("rami hassan", "mincing-ground-meat-with-gloved-hands-39519845")),
      },
      transition: "corte-seco",
    },
    {
      id: "smash",
      title: "Smash",
      caption: "Encostou na chapa, prensa. Depois é deixar quieto até soltar.",
      seconds: 25,
      temperature: 230,
      media: { frames: smashFrames },
      transition: "iris",
    },
    {
      id: "crosta",
      title: "Crosta",
      caption: "Crosta é sabor. Escura na beirada, suculenta no meio.",
      seconds: 110,
      temperature: 225,
      media: { video: clip("crosta", "Disco de carne chiando com crosta escura", pexels("CHRISTOPER ESPERANZA", "cooking-a-patty-5081458")) },
      transition: "cortina",
    },
    {
      id: "queijo",
      title: "Queijo",
      caption: "Vai por cima e o vapor termina o serviço.",
      seconds: 165,
      temperature: 210,
      media: {
        video: clip("queijo", "Queijo sendo colocado sobre a carne na chapa", pexels("Ozan Çelik", "sizzling-burgers-with-melted-cheese-on-grill-34803863")),
      },
      transition: "vapor",
    },
    {
      id: "papel",
      title: "Papel",
      caption: "Monta, fecha no papel e entrega enquanto ainda faz barulho.",
      seconds: 230,
      temperature: 200,
      media: {
        video: clip("embrulho", "Mãos embrulhando um hambúrguer em papel pardo", pexels("cottonbro studio", "a-person-is-cutting-a-piece-of-paper-with-scissors-4253724")),
      },
      transition: "giro",
    },
  ],
  wrapped: {
    image: {
      src: embrulhado,
      alt: "Mãos segurando um hambúrguer embrulhado em papel pardo",
      credit: pexels("cottonbro studio", "a-person-is-cutting-a-piece-of-paper-with-scissors-4253724"),
    },
    title: "Fechado.",
    text: "Quente, no papel, do jeito que sai da chapa.",
  },
  labels: { timer: "Cronômetro", temperature: "Chapa", seal: "Dados ilustrativos" },
};
