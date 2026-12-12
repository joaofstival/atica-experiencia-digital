/** Máscaras no formato de cada ingrediente (coordenadas 0–1, usadas com clip-path: url()). */
import type { MaskShape } from "@/content/sections/ingredients";

/** borda rendada do disco prensado (determinística, sem aleatoriedade no render) */
const disco = `M${Array.from({ length: 120 }, (_, i) => {
  const a = (i / 120) * Math.PI * 2;
  const r = 0.468 + 0.019 * Math.sin(a * 13) + 0.011 * Math.sin(a * 29 + 1.3);
  return `${(0.5 + r * Math.cos(a)).toFixed(4)} ${(0.5 + r * Math.sin(a)).toFixed(4)}`;
}).join(" L")} Z`;

export const MASKS: Record<MaskShape, string> = {
  cupula:
    "M0.02 0.76 C0.02 0.3 0.22 0.02 0.5 0.02 C0.78 0.02 0.98 0.3 0.98 0.76 C0.98 0.9 0.9 0.97 0.79 0.97 L0.21 0.97 C0.1 0.97 0.02 0.9 0.02 0.76 Z",
  disco,
  fatia:
    "M0.05 0.07 C0.35 0.02 0.66 0.04 0.95 0.05 C0.98 0.3 0.97 0.52 0.96 0.72 C0.87 0.75 0.82 0.72 0.79 0.79 C0.77 0.88 0.78 0.99 0.69 0.99 C0.6 0.99 0.63 0.85 0.58 0.79 C0.5 0.71 0.41 0.82 0.36 0.76 C0.31 0.71 0.35 0.92 0.26 0.92 C0.18 0.92 0.21 0.78 0.14 0.73 C0.1 0.7 0.07 0.73 0.04 0.71 C0.02 0.5 0.03 0.28 0.05 0.07 Z",
  gota: "M0.5 0.005 C0.63 0.21 0.95 0.41 0.95 0.66 C0.95 0.86 0.75 0.995 0.5 0.995 C0.25 0.995 0.05 0.86 0.05 0.66 C0.05 0.41 0.37 0.21 0.5 0.005 Z",
  folha:
    "M0.99 0.01 C1 0.46 0.92 0.8 0.61 0.93 C0.45 0.99 0.28 0.98 0.17 0.89 L0.03 1 L0 0.97 L0.12 0.84 C0.01 0.66 0.05 0.4 0.24 0.24 C0.45 0.06 0.72 0.12 0.99 0.01 Z",
};

export function MaskDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: "absolute" }}>
      <defs>
        {Object.entries(MASKS).map(([id, d]) => (
          <clipPath key={id} id={`ing-${id}`} clipPathUnits="objectBoundingBox">
            <path d={d} />
          </clipPath>
        ))}
      </defs>
    </svg>
  );
}
