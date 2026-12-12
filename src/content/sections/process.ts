/**
 * Preparo — dono: S2.
 */
import type { FrameSequenceAsset, ImageAsset, VideoAsset } from "../types";

export interface ProcessStep {
  id: string;
  title: string;
  caption: string;
  /** cronômetro e temperatura exibidos no passo (ilustrativos) */
  time: string;
  temperature?: number;
  media: { video?: VideoAsset; frames?: FrameSequenceAsset; image?: ImageAsset };
  /** transição para o próximo passo */
  transition: string;
}

export interface ProcessContent {
  title: string;
  steps: ProcessStep[];
}

export const processContent: ProcessContent = {
  title: "O ritual",
  steps: [], // TODO(S2)
};
