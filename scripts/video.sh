#!/usr/bin/env bash
# Prepara um vídeo curto para a web: corta, tira o áudio, reduz para 720p (H.264) e gera o pôster.
#
# Uso:
#   bash scripts/video.sh <entrada> <saida.mp4> [inicio_s=0] [duracao_s=6] [altura=720] [crf=28]
#
# Gera <saida.mp4> e <saida>-poster.jpg. Meta: 4 a 8 s e até ~3 MB.
# Destino: public/media/video/<área>/
set -euo pipefail

if [ "$#" -lt 2 ]; then
  echo "uso: bash scripts/video.sh <entrada> <saida.mp4> [inicio_s] [duracao_s] [altura] [crf]" >&2
  exit 1
fi

IN="$1"
OUT="$2"
START="${3:-0}"
DURATION="${4:-6}"
HEIGHT="${5:-720}"
CRF="${6:-28}"
POSTER="${OUT%.*}-poster.jpg"

mkdir -p "$(dirname "$OUT")"

ffmpeg -loglevel error -y -ss "$START" -t "$DURATION" -i "$IN" \
  -an -vf "scale=-2:${HEIGHT}:flags=lanczos,format=yuv420p" \
  -c:v libx264 -preset slow -crf "$CRF" -profile:v high -movflags +faststart \
  "$OUT"

ffmpeg -loglevel error -y -i "$OUT" -frames:v 1 -q:v 3 "$POSTER"

SIZE=$(du -h "$OUT" | cut -f1)
echo "ok → $OUT ($SIZE) e pôster $POSTER"
