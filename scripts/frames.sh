#!/usr/bin/env bash
# Extrai uma sequência de frames WebP de um vídeo, para animações controladas pelo scroll
# (componente FrameSequence).
#
# Uso:
#   bash scripts/frames.sh <video> <pasta-saida> [inicio_s=0] [duracao_s=4] [fps=20] [largura=1280] [qualidade=70]
#
# Gera <pasta-saida>/f-001.webp, f-002.webp, ... e imprime os dados do FrameSequenceAsset.
# Mantenha no máximo ~90 frames e ~60 KB por frame. Use a pasta public/media/frames/<nome>/.
# O ffmpeg extrai JPEG em alta qualidade e o sharp converte para WebP (o ffmpeg local
# não tem o codificador libwebp).
set -euo pipefail

if [ "$#" -lt 2 ]; then
  echo "uso: bash scripts/frames.sh <video> <pasta-saida> [inicio_s] [duracao_s] [fps] [largura] [qualidade]" >&2
  exit 1
fi

VIDEO="$1"
OUT="$2"
START="${3:-0}"
DURATION="${4:-4}"
FPS="${5:-20}"
WIDTH="${6:-1280}"
QUALITY="${7:-70}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

ffmpeg -loglevel error -y -ss "$START" -t "$DURATION" -i "$VIDEO" \
  -vf "fps=${FPS},scale=${WIDTH}:-2:flags=lanczos" \
  -q:v 2 "$TMP/f-%03d.jpg"

mkdir -p "$OUT"
rm -f "$OUT"/f-*.webp
node "$SCRIPT_DIR/optimize-media.mjs" "$TMP" "$OUT" --ext webp --q "$QUALITY" --max 4000 > /dev/null

COUNT=$(ls "$OUT"/f-*.webp | wc -l | tr -d ' ')
SIZE=$(du -sh "$OUT" | cut -f1)
DIMS=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=s=x:p=0 "$TMP/f-001.jpg")
echo "ok → $COUNT frames ($DIMS) em $OUT, total $SIZE"
echo "FrameSequenceAsset: { pattern: '/<caminho público>/f-{i}.webp', count: $COUNT, pad: 3, width: ${DIMS%x*}, height: ${DIMS#*x} }"
if [ "$COUNT" -gt 90 ]; then
  echo "atenção: mais de 90 frames; reduza a duração ou o fps" >&2
fi
