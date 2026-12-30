#!/usr/bin/env bash
# Levanta el sitio (apps/web) para ver el mapa en http://localhost:3000/tools/colectivos
#
# Uso: bash scripts/serve.sh
#
# El mapa es una página del sitio: lee los datos de apps/web/public/colectivos/data/,
# que escribe 08_build_web_data.py. El servidor de desarrollo no cachea esos
# archivos, así que al regenerarlos alcanza con recargar.

set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
WEB="$ROOT/../web"

if [[ ! -f "$WEB/public/colectivos/data/blocks.geojson" ]]; then
  echo "Faltan los datos de la página. Corré primero:"
  echo "  python3 scripts/07_attribute_lines.py"
  echo "  python3 scripts/08_build_web_data.py"
  exit 1
fi

echo "Abriendo http://localhost:3000/tools/colectivos"
cd "$WEB"
exec pnpm dev
