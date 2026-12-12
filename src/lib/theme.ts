/**
 * Gera as variáveis CSS da marca a partir do config (Fase 0 — não editar nas sessões).
 *
 * - :root recebe a paleta (--c-<nome>) e os tokens do tema padrão.
 * - [data-theme="<nome>"] recebe os tokens daquele tema:
 *   --bg --fg --muted --accent --accent2 --surface --line (e color: var(--fg)).
 * - --page-bg / --page-fg / --page-accent são animadas pelo ThemeScroller.
 */
import type { Brand, ThemeTokens } from "@/content/types";

const tokenVars = (t: ThemeTokens) =>
  `--bg:${t.bg};--fg:${t.fg};--muted:${t.muted};--accent:${t.accent};--accent2:${t.accent2};--surface:${t.surface};--line:${t.line};`;

export function brandCss(brand: Brand): string {
  const def = brand.themes[brand.defaultTheme];
  const palette = Object.entries(brand.palette)
    .map(([name, value]) => `--c-${name}:${value};`)
    .join("");
  const root = `:root{${palette}${tokenVars(def)}--page-bg:${def.bg};--page-fg:${def.fg};--page-accent:${def.accent};}`;
  const themes = Object.entries(brand.themes)
    .map(([name, tokens]) => `[data-theme="${name}"]{${tokenVars(tokens)}color:var(--fg);}`)
    .join("");
  return root + themes;
}
