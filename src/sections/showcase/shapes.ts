/** Formas gráficas da vitrine. Determinísticas (mesmo resultado no servidor e no cliente). */

const round = (n: number) => Math.round(n * 100) / 100;

/** Disco com borda rendada, como a beira de um smash. */
export const LACE_POLYGON = `polygon(${Array.from({ length: 180 }, (_, i) => {
  const a = (i / 180) * Math.PI * 2;
  const bite = Math.abs(Math.sin(a * 17)) * 1.7 + Math.abs(Math.sin(a * 29 + 1.3)) * 1.1 + Math.sin(a * 5) * 0.6;
  const r = 50 - bite;
  return `${round(50 + Math.cos(a) * r)}% ${round(50 + Math.sin(a) * r)}%`;
}).join(",")})`;

/** Brasas: posição, tamanho e ritmo de cada uma. */
export const EMBERS = Array.from({ length: 22 }, (_, i) => ({
  left: `${(i * 41 + 7) % 100}%`,
  size: `${3 + ((i * 13) % 5)}px`,
  delay: `${-((i * 7) % 11) * 0.6}s`,
  duration: `${4 + ((i * 3) % 6) * 0.8}s`,
  drift: `${((i % 5) - 2) * 26}px`,
}));
