"""Utilidades compartidas por los scripts de análisis.

Centraliza lo que varios scripts necesitan:
  - dónde están los datos y cómo cargarlos (EPOK, GTFS, callejero, paradas),
  - la definición del sistema de coordenadas en el que vienen las geometrías,
  - el padrón de líneas y las frecuencias del GTFS,
  - cómo enganchar una parada a su cuadra.
"""

import collections
import csv
import json
import re
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATASET = ROOT / "data" / "routes.json"

# El archivo NO declara un bloque `crs`, y las coordenadas no son lat/lon:
# son metros en el sistema plano local de CABA (Transversa Mercator con el
# origen desplazado a 100000/100000). La verificación empírica de esta
# definición está en scripts/03_crs.py.
CABA_CRS = (
    "+proj=tmerc +lat_0=-34.6297166 +lon_0=-58.4627 +k=0.999998 "
    "+x_0=100000 +y_0=100000 +ellps=intl +units=m +no_defs"
)

# Bounding box aproximado del ejido de la Ciudad, en lat/lon. Se usa sólo para
# estimar qué porción de cada recorrido cae dentro de CABA; es una caja, no el
# polígono real, así que los porcentajes son aproximados.
CABA_BBOX = {"lat_min": -34.706, "lat_max": -34.526,
             "lon_min": -58.532, "lon_max": -58.335}


def load():
    """Devuelve el FeatureCollection completo."""
    if not DATASET.exists():
        raise SystemExit(
            f"No se encontró {DATASET}.\n"
            f"Descargalo con: bash scripts/00_download.sh"
        )
    with DATASET.open(encoding="utf-8") as fh:
        return json.load(fh)


def features():
    """Devuelve la lista de features del GeoJSON."""
    return load()["features"]


def properties():
    """Devuelve sólo los diccionarios de `properties` de cada feature."""
    return [f["properties"] for f in features()]


def transformer():
    """Transformer de coordenadas planas CABA -> lat/lon (EPSG:4326).

    Se construye con always_xy=True, así que `transform(x, y)` devuelve
    (lon, lat) en ese orden.
    """
    from pyproj import Transformer

    return Transformer.from_crs(CABA_CRS, "EPSG:4326", always_xy=True)


def to_metric():
    """Transformer lat/lon (EPSG:4326) -> coordenadas planas CABA, en metros.

    Es el inverso de transformer(), también con always_xy=True: recibe y
    devuelve (x, y), o sea (lon, lat) a la entrada.
    """
    from pyproj import Transformer

    return Transformer.from_crs("EPSG:4326", CABA_CRS, always_xy=True)


def heading(text):
    print(f"\n{'=' * 70}\n{text}\n{'=' * 70}")


# --------------------------------------------------------------------- GTFS

GTFS = ROOT / "data" / "gtfs_frequency"

# Momentos de referencia para medir el servicio.
#
# El GTFS modela el servicio por franjas horarias con una frecuencia cada una,
# así que "cuántos colectivos pasan" sólo tiene sentido parado en un instante
# concreto. Un solo instante, además, esconde lo más interesante: cuánta red se
# apaga de noche y los domingos.
#
# El sufijo es el que llevan las columnas de los CSV y las propiedades de los
# GeoJSON. El momento por defecto va sin sufijo, así nada de lo anterior se
# rompe al agregar los otros.
#
#   HI = hábil, SI = sábado, DI = domingo, FI = feriado
MOMENTS = {
    "habil-08":   {"service": "HI", "seconds": 8 * 3600,  "suffix": "",
                   "label": "día hábil, 08:00"},
    "habil-22":   {"service": "HI", "seconds": 22 * 3600, "suffix": "_n",
                   "label": "día hábil, 22:00"},
    "domingo-12": {"service": "DI", "seconds": 12 * 3600, "suffix": "_d",
                   "label": "domingo, 12:00"},
}
DEFAULT_MOMENT = "habil-08"


def line_number(short_name):
    """'065A' -> 65. None si no arranca con dígitos."""
    match = re.match(r"(\d+)", short_name or "")
    return int(match.group(1)) if match else None


def _seconds(clock):
    hours, minutes, seconds = (int(p) for p in clock.split(":"))
    return hours * 3600 + minutes * 60 + seconds


def buses_per_hour_by_trip(moment=DEFAULT_MOMENT):
    """{trip_id: colectivos por hora} en el momento pedido.

    Un trip cuyo servicio no corre ese día, o que no tiene franja activa a esa
    hora, queda afuera: no está circulando.
    """
    spec = MOMENTS[moment]

    windows = collections.defaultdict(list)
    for row in gtfs_rows("frequencies.txt"):
        windows[row["trip_id"]].append((
            _seconds(row["start_time"]),
            _seconds(row["end_time"]),
            int(row["headway_secs"]),
        ))

    per_trip = {}
    for row in gtfs_rows("trips.txt"):
        if row["service_id"] != spec["service"]:
            continue
        for start, end, headway in windows.get(row["trip_id"], ()):
            if start <= spec["seconds"] < end and headway:
                per_trip[row["trip_id"]] = 3600 / headway
                break
    return per_trip


def gtfs_rows(name, folder=GTFS):
    """Filas de un archivo del GTFS como diccionarios."""
    with (folder / name).open(encoding="utf-8") as fh:
        yield from csv.DictReader(fh)


def route_lines():
    """{route_id: número de línea}. Quedan afuera las rutas sin número."""
    lines = {}
    for row in gtfs_rows("routes.txt"):
        number = line_number(row["route_short_name"])
        if number is not None:
            lines[row["route_id"]] = number
    return lines


def shape_trips(route_line):
    """Los trips con traza de las rutas de `route_line`: (fila, número de línea)."""
    for row in gtfs_rows("trips.txt"):
        number = route_line.get(row["route_id"])
        if number is not None and row.get("shape_id"):
            yield row, number


def gtfs_shapes(ids=None, folder=GTFS):
    """{shape_id: [(lon, lat), ...]} en el orden de shape_pt_sequence.

    Con `ids`, sólo esas trazas. Las trazas quedan en el orden en que aparecen
    en shapes.txt.
    """
    points = collections.defaultdict(list)
    for row in gtfs_rows("shapes.txt", folder):
        if ids is None or row["shape_id"] in ids:
            points[row["shape_id"]].append((
                int(row["shape_pt_sequence"]),
                float(row["shape_pt_lon"]),
                float(row["shape_pt_lat"]),
            ))
    return {shape_id: [(lon, lat) for _, lon, lat in sorted(pts)]
            for shape_id, pts in points.items()}


# ------------------------------------------------------------ padrón de líneas

def caba_line_roster():
    """Números de línea que sirven a la Ciudad.

    Se toma la unión de dos padrones porque ninguno es completo por sí solo.

    Durante un tiempo se usó sólo el de EPOK, y eso escondía un error: EPOK no
    lista las líneas 5, 6, 99, 112 y 175, así que el filtro las descartaba del
    GTFS **aunque el GTFS sí las tiene**. Cinco líneas con traza propia
    quedaban afuera del mapa por un padrón incompleto.

    Las paradas vigentes traen 137 líneas y son la fuente más actual, pero se
    unen con las de EPOK igual: es gratis y protege del caso simétrico.
    """
    from_epok = {int(p["linea"]) for p in properties()}
    from_stops = {line for *_rest, services in current_stops()
                  for line, _direction in services}
    return from_epok | from_stops


# ------------------------------------------------------------------ callejero

STREETS = ROOT / "data" / "streets.geojson"


def projected_blocks(to_metric):
    """Cuadras del callejero proyectadas a metros: [(properties, LineString)].

    Van en el orden del archivo; `properties` trae `id` y `nomoficial`.
    """
    from shapely.geometry import LineString

    blocks = []
    for feature in json.loads(STREETS.read_text(encoding="utf-8"))["features"]:
        coords = feature["geometry"]["coordinates"]
        xs, ys = to_metric.transform([c[0] for c in coords], [c[1] for c in coords])
        blocks.append((feature["properties"], LineString(list(zip(xs, ys)))))
    return blocks


# ------------------------------------------------------- paradas vigentes

STOPS_CSV = ROOT / "data" / "stops.csv"

# Distancia máxima de una parada vigente a la cuadra a la que se la asigna.
# Una parada está sobre la vereda, así que media calzada de margen alcanza.
STOP_SNAP_M = 30


def current_stops():
    """Paradas de colectivo vigentes: [(lon, lat, calle, altura, {(línea, sentido)})].

    Publicado por la Secretaría de Transporte y Obras Públicas, revisión de
    junio de 2026. Es la fuente más actualizada del proyecto y la única que
    dice directamente qué líneas paran dónde.

    Trae hasta seis líneas por parada en columnas L1..L6, cada una con su
    sentido en l1_sen..l6_sen ('I' ida, 'V' vuelta). Las coordenadas vienen
    con coma decimal.
    """
    if not STOPS_CSV.exists():
        raise SystemExit(
            f"Falta {STOPS_CSV}. Descargalo con: bash scripts/00_download.sh stops"
        )

    stops = []
    with STOPS_CSV.open(encoding="utf-8") as fh:
        for row in csv.DictReader(fh):
            try:
                lon = float(row["coord_X"].replace(",", "."))
                lat = float(row["coord_Y"].replace(",", "."))
            except (ValueError, AttributeError):
                continue

            services = set()
            for slot in range(1, 7):
                number = (row.get(f"L{slot}") or "").strip()
                # Una fila del CSV trae 'V' donde debería ir el número.
                if not number.isdigit():
                    continue
                direction = (row.get(f"l{slot}_sen") or "").strip() or "?"
                services.add((int(number), direction))

            if services:
                stops.append((lon, lat, row.get("CALLE", ""),
                              row.get("ALT PLANO", ""), services))
    return stops


def street_tokens(name):
    """Nombre de calle normalizado a conjunto de palabras, sin acentos.

    Las dos fuentes escriben el mismo nombre en distinto orden: las paradas
    dicen "RAUL SCALABRINI ORTIZ AV." y el callejero "SCALABRINI ORTIZ, RAUL
    AV.". Comparar conjuntos de palabras hace que el orden no importe.
    """
    if not name:
        return frozenset()
    plain = unicodedata.normalize("NFKD", name.upper())
    plain = "".join(c for c in plain if not unicodedata.combining(c))
    return frozenset(t for t in re.split(r"[^A-Z0-9]+", plain) if t)


def snap_stop(point, tree, geometries, names, street, max_distance=STOP_SNAP_M):
    """Índice de la cuadra a la que corresponde una parada, o None.

    La cuadra más cercana no siempre es la correcta: una parada cerca de la
    esquina puede quedar más cerca del eje de la transversal que del de su
    propia calle. La parada de Jufré 210, por ejemplo, está a 23 m de Julián
    Álvarez y a 29 m de Jufré.

    Por eso se prefiere, entre las cuadras del entorno, la más cercana que
    además *se llame igual* que la calle declarada por la parada. Si ninguna
    coincide por nombre, se cae a la más cercana a secas.
    """
    candidates = tree.query(point, predicate="dwithin", distance=max_distance)
    if not len(candidates):
        return None
    candidates = sorted(candidates, key=lambda i: point.distance(geometries[i]))
    for index in candidates:
        if same_street(street, names[index]):
            return index
    return candidates[0]


def same_street(a, b, threshold=0.6):
    """Si dos nombres de calle designan la misma calle.

    Jaccard sobre las palabras: tolera "AV.", comas y orden distinto, pero no
    confunde calles diferentes.
    """
    x, y = street_tokens(a), street_tokens(b)
    if not x or not y:
        return False
    return len(x & y) / len(x | y) >= threshold
