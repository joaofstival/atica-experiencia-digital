#!/usr/bin/env node
// Otimiza imagens para o projeto (redimensiona, remove metadados, converte formato).
//
// Uso:
//   node scripts/optimize-media.mjs <entrada> <saida> [--max 2400] [--q 82]
//   node scripts/optimize-media.mjs <pasta-entrada> <pasta-saida> [--ext webp] [--max 2400] [--q 82]
//
// O formato de saída vem da extensão do arquivo (.jpg, .webp, .png, .avif).
// Recortes com transparência: use .webp ou .png (o alfa é preservado).
// Opcional: --warm aplica uma leve correção quente (ajuda a unificar fotos de fontes diferentes).

import sharp from "sharp";
import { readdir, mkdir, stat } from "node:fs/promises";
import path from "node:path";

const args = process.argv.slice(2);
const positional = [];
const opts = { max: 2400, q: 82, ext: null, warm: false };
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === "--max") opts.max = Number(args[++i]);
  else if (a === "--q") opts.q = Number(args[++i]);
  else if (a === "--ext") opts.ext = args[++i].replace(/^\./, "");
  else if (a === "--warm") opts.warm = true;
  else positional.push(a);
}
if (positional.length < 2) {
  console.error("uso: node scripts/optimize-media.mjs <entrada> <saida> [--max 2400] [--q 82] [--ext webp] [--warm]");
  process.exit(1);
}
const [input, output] = positional;
const IMAGE_EXT = /\.(jpe?g|png|webp|avif|tiff?)$/i;

async function processFile(src, dest) {
  const ext = path.extname(dest).slice(1).toLowerCase();
  let img = sharp(src, { failOn: "none" }).rotate().resize({
    width: opts.max,
    height: opts.max,
    fit: "inside",
    withoutEnlargement: true,
  });
  if (opts.warm) img = img.modulate({ saturation: 1.04 }).tint({ r: 255, g: 244, b: 232 });
  if (ext === "jpg" || ext === "jpeg") img = img.jpeg({ quality: opts.q, mozjpeg: true });
  else if (ext === "webp") img = img.webp({ quality: opts.q, alphaQuality: 90, effort: 5 });
  else if (ext === "avif") img = img.avif({ quality: Math.round(opts.q * 0.7), effort: 5 });
  else if (ext === "png") img = img.png({ compressionLevel: 9, palette: false });
  else throw new Error(`extensão de saída não suportada: .${ext}`);
  const info = await img.toFile(dest);
  const kb = Math.round(info.size / 1024);
  console.log(`ok  ${path.basename(dest)}  ${info.width}×${info.height}  ${kb} KB`);
}

const s = await stat(input);
if (s.isDirectory()) {
  await mkdir(output, { recursive: true });
  const files = (await readdir(input)).filter((f) => IMAGE_EXT.test(f));
  for (const f of files) {
    const base = f.replace(IMAGE_EXT, "");
    const ext = opts.ext ?? path.extname(f).slice(1).toLowerCase().replace("jpeg", "jpg");
    await processFile(path.join(input, f), path.join(output, `${base}.${ext}`));
  }
} else {
  await mkdir(path.dirname(output), { recursive: true });
  await processFile(input, output);
}
