/**
 * Costura visual entre duas seções da home. API final da Fase 0; dono: S4.
 *
 * O app/page.tsx insere <Seam> depois de cada seção que declara `seam` em
 * content/sections.ts, informando o tema de saída (`from`) e o de chegada (`to`).
 * Variações: gota (queijo escorre), disco (disco prensado abre a cena), fumaca,
 * rasgo (papel de embrulho rasga), corte (corte seco).
 *
 * Fase 0: marcador sem altura. S4 implementa as 5 variações (podem usar pin,
 * clip-path, SVG e as cores de `from`/`to` via [data-theme]).
 */
import type { SeamVariant, ThemeName } from "@/content/types";

export interface SeamProps {
  variant: SeamVariant;
  from: ThemeName;
  to: ThemeName;
}

export function Seam({ variant, from, to }: SeamProps) {
  return <div aria-hidden="true" data-seam={variant} data-from={from} data-to={to} />;
}
