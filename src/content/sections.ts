/**
 * Ordem e metadados das seções da home (Fase 0 — não editar nas sessões).
 *
 * `app/page.tsx` percorre esta lista: envolve cada seção em <SectionShell>
 * (id, data-theme, rótulo) e coloca a <Seam> indicada entre ela e a próxima.
 * Para um cliente sem pizzaria, basta remover a entrada "forno".
 */
import type { SectionMeta } from "./types";

export const sections: SectionMeta[] = [
  { id: "hero", label: "Abertura", chapter: "01", theme: "carvao", inRail: true },
  { id: "a-casa", label: "A Casa", chapter: "02", theme: "carvao", seam: "gota", inRail: true },
  { id: "montagem", label: "Montagem", chapter: "03", theme: "papel", seam: "disco", inRail: true },
  { id: "assinaturas", label: "Assinaturas", chapter: "04", theme: "cheddar", seam: "fumaca", inRail: true },
  // a saída de "ingredientes" para "preparo" (corte de faca) é feita dentro da própria seção (S2)
  { id: "ingredientes", label: "Ingredientes", chapter: "05", theme: "carvao", inRail: true },
  { id: "preparo", label: "Preparo", chapter: "06", theme: "carvao", seam: "rasgo", inRail: true },
  { id: "campanha", label: "Campanha", chapter: "07", theme: "brasa", seam: "corte", inRail: true },
  // a entrada da pizzaria (brilho do forno trocando a paleta) é feita pela seção "forno" (S5)
  { id: "acompanha", label: "Acompanha", chapter: "08", theme: "papel", inRail: true },
  { id: "forno", label: "Forno", chapter: "09", theme: "forno", seam: "corte", inRail: true },
  { id: "depoimentos", label: "Depoimentos", chapter: "10", theme: "carvao", inRail: true },
  { id: "pedir", label: "Pedir", chapter: "11", theme: "cheddar", inRail: true },
];

export const getSection = (id: string) => sections.find((s) => s.id === id);
