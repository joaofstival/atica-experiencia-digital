/** Desenhos das cinco costuras. O estado inicial de cada um é animado em seam-animation.ts. */
import { brand } from "@/content/brand";
import type { SeamVariant } from "@/content/types";
import styles from "./Seam.module.css";

/** comprimentos (0–1) das gotas, da esquerda para a direita */
const DRIPS = [0.55, 0.9, 0.35, 0.75, 1, 0.45, 0.8, 0.3, 0.65];

/**
 * Cortina líquida: borda em y=`base` e gotas que descem até `length` abaixo dela.
 * Mesma estrutura de comandos para qualquer valor, então pode ser redesenhada a cada quadro.
 */
export function dripPath(base: number, progress: number, offset = 0): string {
  const width = 1000 / DRIPS.length;
  let d = `M0 0H1000V${base}`;
  for (let i = DRIPS.length - 1; i >= 0; i--) {
    const length = DRIPS[(i + offset) % DRIPS.length] * progress;
    const right = (i + 1) * width;
    const mid = right - width / 2;
    const neck = width * 0.22;
    const tip = base + length;
    // arredondamento da ponta: cresce com a gota, até um limite
    const round = Math.max(0, Math.min(46, length * 0.45));
    d +=
      `C${right - width * 0.18} ${base} ${mid + neck} ${base} ${mid + neck} ${base + length * 0.45}` +
      `C${mid + neck} ${tip + round} ${mid - neck} ${tip + round} ${mid - neck} ${base + length * 0.45}` +
      `C${mid - neck} ${base} ${right - width * 0.82} ${base} ${right - width} ${base}`;
  }
  return `${d}Z`;
}

export function DripScene() {
  return (
    <svg className={styles.fill} viewBox="0 0 1000 600" preserveAspectRatio="none">
      <path data-drip="queijo" d={dripPath(120, 260)} fill={brand.palette.cheddar} />
      <path data-drip="frio" d={dripPath(20, 150, 4)} fill="var(--to)" />
    </svg>
  );
}

/** disco de borda rendada (raio 100) */
function lace(bumps: number, r: number) {
  let d = "";
  for (let i = 0; i <= bumps; i++) {
    const a = (i / bumps) * Math.PI * 2;
    const radius = r + [0, 2.4, -1.2, 1.4][i % 4];
    const x = (Math.cos(a) * radius).toFixed(2);
    const y = (Math.sin(a) * radius).toFixed(2);
    const bulge = (Math.PI * r) / bumps + 1;
    d += i === 0 ? `M${x} ${y}` : `A${bulge} ${bulge} 0 0 1 ${x} ${y}`;
  }
  return `${d}Z`;
}

export function PressScene() {
  return (
    <>
      <div className={styles.press} data-disc="">
        <svg viewBox="-112 -112 224 224">
          <path d={lace(30, 100)} fill="var(--to)" />
          {/* crosta tostada na beira, que some quando o disco toma a tela */}
          <path data-crust="" d={lace(30, 93)} fill="none" stroke={brand.palette.brasa} strokeWidth="3.5" />
        </svg>
      </div>
      <div className={styles.flood} data-flood="" />
      <div className={styles.spatula} data-spatula="" />
    </>
  );
}

/** posições fixas das baforadas: x%, y%, tamanho (vmax) */
const PUFFS = [
  [8, 96, 46],
  [30, 108, 56],
  [55, 92, 44],
  [78, 104, 58],
  [96, 94, 42],
  [18, 70, 40],
  [44, 66, 52],
  [70, 72, 46],
  [90, 60, 40],
  [4, 48, 38],
  [32, 36, 46],
  [62, 40, 50],
] as const;

export function SmokeScene() {
  return (
    <>
      {PUFFS.map(([x, y, size], i) => (
        <span
          key={i}
          data-puff=""
          className={styles.puff}
          style={{ left: `${x}%`, top: `${y}%`, width: `${size}vmax`, height: `${size}vmax` }}
        />
      ))}
      <div className={styles.haze} data-haze="" />
    </>
  );
}

/** borda do rasgo, em % (a mesma linha nas duas metades) */
const TEAR = [50, 46, 53, 49, 57, 51, 55, 44, 48, 42, 52, 47, 56, 50, 54, 45, 49, 43, 51, 48, 55];
const tearPoints = (shift: number) => TEAR.map((y, i) => `${(i / (TEAR.length - 1)) * 100}% ${y + shift}%`);
const topPaper = (shift: number) => `polygon(0 0, 100% 0, ${tearPoints(shift).reverse().join(", ")})`;
const bottomPaper = (shift: number) => `polygon(${tearPoints(shift).join(", ")}, 100% 100%, 0 100%)`;

export function PaperScene() {
  const stamp = Array.from({ length: 220 }, () => `${brand.logo.wordmark} ·`).join(" ");
  return (
    <>
      {(["top", "bottom"] as const).map((side) => (
        <div key={side} className={styles.sheet} data-sheet={side}>
          {/* fibra branca do papel rasgado, um fio além da impressão */}
          <div className={styles.fiber} style={{ clipPath: side === "top" ? topPaper(1.6) : bottomPaper(-1.6) }} />
          <div className={styles.paper} style={{ clipPath: side === "top" ? topPaper(0) : bottomPaper(0) }}>
            <p>{stamp}</p>
          </div>
        </div>
      ))}
    </>
  );
}

export function SliceScene() {
  return (
    <>
      <div className={styles.under} data-under="" />
      <div className={styles.over} data-over="" />
      <div className={styles.blade} data-blade="" />
    </>
  );
}

/** Divisor parado (movimento reduzido): a borda de cada gesto, já terminada. */
export function StillEdge({ variant }: { variant: SeamVariant }) {
  const paths: Record<SeamVariant, string> = {
    gota: dripPath(30, 46),
    disco: `M0 0H1000V50${Array.from({ length: 20 }, (_, i) => `A27 27 0 0 1 ${950 - i * 50} 50`).join("")}Z`,
    fumaca: "M0 0H1000V40C880 90 780 20 640 55S420 95 300 50S90 80 0 45Z",
    rasgo: `M0 0H1000V${TEAR[TEAR.length - 1]}${TEAR.map((y, i) => [i, y] as const)
      .reverse()
      .map(([i, y]) => `L${(i / (TEAR.length - 1)) * 1000} ${y}`)
      .join("")}Z`,
    corte: "M0 0H1000V25L0 85Z",
  };
  return (
    <svg className={styles.still} viewBox="0 0 1000 100" preserveAspectRatio="none">
      <rect width="1000" height="100" fill="var(--to)" />
      {variant === "gota" && <path d={dripPath(34, 56, 3)} fill={brand.palette.cheddar} />}
      <path d={paths[variant]} fill="var(--from)" />
    </svg>
  );
}
