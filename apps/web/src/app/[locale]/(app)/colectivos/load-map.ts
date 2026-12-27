import type { Map as MapLibreMap } from "maplibre-gl";

import {
  DEFAULT_NORM,
  blockScore,
  frequency,
  type Block,
  type Line,
  type MapData,
  type Norm,
  type ViewState,
} from "./views";

// Crea el mapa, descarga los datos y arma las capas y los popups. Las capas nacen sin color:
// colectivos-map.tsx las pinta según la vista y el tema.

const DATA = "/colectivos/data";

/** Tiles públicos de OpenStreetMap: sin cuenta ni API key. */
const BASEMAP = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";

export const basemapPaint = (dark: boolean) => ({
  "raster-saturation": -0.85,
  "raster-brightness-max": dark ? 0.28 : 1,
});

type Collection = { features: { properties: Block; geometry: { coordinates: number[][] } }[] };

async function json<T>(file: string): Promise<T | null> {
  const response = await fetch(`${DATA}/${file}`);
  return response.ok ? ((await response.json()) as T) : null;
}

const escape = (text: unknown) =>
  String(text ?? "").replaceAll(/[&<>"']/gu, (c) => `&#${c.codePointAt(0)};`);
export const decimal = (x: number) => x.toFixed(1).replace(".", ",");
const plural = (count: number, one: string, many: string) => (count === 1 ? one : many);

/** El detalle de una cuadra, o de un barrio (sus cifras son promedios: conviene decirlo). */
function popupHtml(p: Block, view: ViewState, norm: Norm, barrio: boolean): string {
  const bh = p[frequency("bh", view.moment)];
  const bw = p[frequency("bw", view.moment)];
  const score =
    view.layerMode === "index"
      ? `<p class="mt-1">Índice de cuadra ideal: <b>${Math.round(blockScore(p, view, norm))}</b> sobre 100</p>`
      : "";
  if (barrio) {
    return (
      `<p class="font-medium">${escape(p.s)}</p>` +
      `<p class="text-muted-foreground">${p.cuadras} cuadras · promedios</p>` +
      `<p class="mt-1">Por la cuadra: <b>${decimal(p.n)}</b> líneas, <b>${Math.round(bh)}</b> col/hora</p>` +
      `<p class="mt-1">A pie: <b>${decimal(p.nw)}</b> líneas, <b>${Math.round(bw)}</b> col/hora</p>` +
      score
    );
  }
  const codes = p.l ? p.l.split(" ").map(Number).join(" · ") : "";
  const street = p.a
    ? `${escape(p.s)} <span class="text-muted-foreground">${escape(p.a)}</span>`
    : escape(p.s);
  return (
    `<p class="font-medium">${street}</p>` +
    `<p class="text-muted-foreground">${escape(p.b || "sin barrio asignado")} · ${escape(p.t?.toLowerCase())}</p>` +
    (codes
      ? `<p class="mt-1">Por acá pasan <b>${p.n}</b> ${plural(p.n, "línea", "líneas")}, <b>${bh}</b> col/hora<br><span class="text-muted-foreground tabular-nums">${codes}</span></p>`
      : `<p class="mt-1 text-muted-foreground">No pasa ningún colectivo</p>`) +
    `<p class="mt-1">A pie: <b>${p.nw}</b> ${plural(p.nw, "línea", "líneas")}, <b>${bw}</b> col/hora</p>` +
    score
  );
}

/**
 * Crea el mapa en `container`. `onMap` recibe el mapa en cuanto existe, para que se pueda quitar
 * aunque los datos no terminen de llegar. `view` da la vista de este momento, para los popups.
 */
export async function loadMap(
  container: HTMLElement,
  onMap: (map: MapLibreMap) => void,
  view: () => ViewState,
): Promise<MapData> {
  const maplibre = await import("maplibre-gl");
  maplibre.setWorkerUrl(
    new URL("maplibre-gl/dist/maplibre-gl-worker.mjs", import.meta.url).toString(),
  );
  const map = new maplibre.Map({
    container,
    center: [-58.442, -34.615],
    // Más lejos en pantallas angostas, para que la Ciudad entre entera.
    zoom: window.innerWidth < 640 ? 10.2 : 11.4,
    minZoom: 9.5,
    maxZoom: 18,
    // La posición va en la URL, así se puede compartir una vista.
    hash: true,
    style: {
      version: 8,
      sources: {
        base: {
          type: "raster",
          tiles: [BASEMAP],
          tileSize: 256,
          maxzoom: 19,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        },
      },
      layers: [
        {
          id: "base",
          type: "raster",
          source: "base",
          paint: basemapPaint(document.documentElement.classList.contains("dark")),
        },
      ],
    },
  });
  onMap(map);
  map.addControl(new maplibre.NavigationControl({ showCompass: false }), "top-right");
  map.addControl(new maplibre.ScaleControl({ maxWidth: 90, unit: "metric" }), "bottom-right");

  // El ranking necesita las 31.961 cuadras, no sólo las visibles: por eso se descargan acá.
  const [loadedNorm, barrios, blocks, lines] = await Promise.all([
    json<Norm>("norm.json").catch(() => null),
    json<Collection>("barrios.geojson").catch(() => null),
    json<Collection>("blocks.geojson"),
    json<Line[]>("lines.json"),
    map.loaded() ? null : map.once("load"),
  ]);
  if (!blocks || !lines) throw new Error("The map data didn't load.");
  const norm = loadedNorm ?? DEFAULT_NORM;

  map.addSource("blocks", { type: "geojson", data: blocks as never });
  map.addSource("routes", { type: "geojson", data: `${DATA}/routes.geojson` });
  map.addLayer({ id: "blocks", type: "line", source: "blocks", paint: { "line-opacity": 0.9 } });
  // Las cuadras de las líneas elegidas, gruesas y debajo del recorrido: si la atribución está
  // bien, la traza cae justo encima de la banda.
  map.addLayer({
    id: "blocks-picked",
    type: "line",
    source: "blocks",
    filter: ["boolean", false],
    paint: {
      "line-width": ["interpolate", ["linear"], ["zoom"], 11, 3, 14, 6, 17, 14],
      "line-opacity": 0.35,
    },
  });
  map.addLayer({
    id: "routes-picked",
    type: "line",
    source: "routes",
    filter: ["boolean", false],
    paint: { "line-width": ["interpolate", ["linear"], ["zoom"], 11, 1.4, 14, 2, 17, 3] },
    layout: { "line-cap": "round", "line-join": "round" },
  });
  // Invisible, sólo para el clic: las cuadras sin colectivo son muy finas para acertarles.
  map.addLayer({
    id: "blocks-hit",
    type: "line",
    source: "blocks",
    paint: { "line-color": "#000", "line-opacity": 0, "line-width": 10 },
  });
  if (barrios) {
    // Áreas, no ejes: van rellenas y debajo, para que el recorrido elegido quede arriba.
    map.addSource("barrios", { type: "geojson", data: barrios as never });
    map.addLayer(
      {
        id: "barrios",
        type: "fill",
        source: "barrios",
        layout: { visibility: "none" },
        paint: { "fill-opacity": 0.62 },
      },
      "blocks",
    );
    map.addLayer(
      {
        id: "barrios-line",
        type: "line",
        source: "barrios",
        layout: { visibility: "none" },
        paint: { "line-width": 1, "line-opacity": 0.5 },
      },
      "blocks",
    );
  }

  const popup = new maplibre.Popup({ closeButton: false, maxWidth: "260px" });
  const clickable = barrios ? ["blocks-hit", "barrios"] : ["blocks-hit"];
  for (const layer of clickable) {
    map.on("click", layer, (event) => {
      const properties = event.features?.[0]?.properties as Block | undefined;
      if (!properties) return;
      popup
        .setLngLat(event.lngLat)
        .setHTML(popupHtml(properties, view(), norm, layer === "barrios"))
        .addTo(map);
    });
    map.on("mouseenter", layer, () => {
      map.getCanvas().style.cursor = "pointer";
    });
    map.on("mouseleave", layer, () => {
      map.getCanvas().style.cursor = "";
    });
  }

  return {
    norm,
    lines,
    blocks: blocks.features.map((feature) => {
      const c = feature.geometry.coordinates;
      // Un punto del medio de la cuadra, para volar hasta ella desde el ranking.
      feature.properties.c = c[Math.floor(c.length / 2)] as [number, number];
      return feature.properties;
    }),
    barrios: barrios?.features.map((feature) => feature.properties) ?? [],
  };
}
