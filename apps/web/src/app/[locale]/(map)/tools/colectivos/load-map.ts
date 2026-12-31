import type { Map as MapLibreMap } from "maplibre-gl";

import type { Locale } from "@/i18n/config";
import { format } from "@/i18n/format";
import type { Messages } from "@/i18n/messages/en";

import {
  blockScore,
  decimal,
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

const plural = (n: number) => (n === 1 ? "one" : "other");

/** The text of the popups, in the page's language. */
export type MapText = { locale: Locale; popup: Messages["colectivos"]["popup"] };

/** Un mensaje como HTML: el texto se escapa y los valores (números) van en negrita. */
const html = (message: string, values: Record<string, string | number>) =>
  format(
    escape(message),
    Object.fromEntries(Object.entries(values).map(([key, value]) => [key, `<b>${value}</b>`])),
  );

/** El detalle de una cuadra, o de un barrio (sus cifras son promedios: conviene decirlo). */
function popupHtml(p: Block, view: ViewState, norm: Norm, barrio: boolean, text: MapText): string {
  const { locale, popup: t } = text;
  const count = (n: number) => n.toLocaleString(locale);
  const bh = count(Math.round(p[frequency("bh", view.moment)]));
  const bw = count(Math.round(p[frequency("bw", view.moment)]));
  const score =
    view.layerMode === "index"
      ? `<p class="mt-1">${html(t.score, { score: Math.round(blockScore(p, view, norm)) })}</p>`
      : "";
  if (barrio) {
    return (
      `<p class="font-medium">${escape(p.s)}</p>` +
      `<p class="text-muted-foreground">${escape(format(t.averages, { count: count(p.cuadras ?? 0) }))}</p>` +
      `<p class="mt-1">${html(t.onBlock, { lines: decimal(p.n, locale), buses: bh })}</p>` +
      `<p class="mt-1">${html(t.onFoot, { lines: decimal(p.nw, locale), buses: bw })}</p>` +
      score
    );
  }
  const road = p.t ? (t.roads[p.t] ?? p.t.toLowerCase()) : "";
  const codes = p.l ? p.l.split(" ").map(Number).join(" · ") : "";
  const street = p.a
    ? `${escape(p.s)} <span class="text-muted-foreground">${escape(p.a)}</span>`
    : escape(p.s);
  return (
    `<p class="font-medium">${street}</p>` +
    `<p class="text-muted-foreground">${escape(p.b || t.noBarrio)} · ${escape(road)}</p>` +
    (codes
      ? `<p class="mt-1">${html(t.pass[plural(p.n)], { count: p.n, buses: bh })}<br><span class="text-muted-foreground tabular-nums">${codes}</span></p>`
      : `<p class="mt-1 text-muted-foreground">${escape(t.noBus)}</p>`) +
    `<p class="mt-1">${html(t.walk[plural(p.nw)], { count: p.nw, buses: bw })}</p>` +
    score
  );
}

/**
 * Crea el mapa en `container`. `onMap` recibe el mapa en cuanto existe, para que se pueda quitar
 * aunque los datos no terminen de llegar. `view` da la vista de este momento, para los popups, y
 * `text` sus textos.
 */
export async function loadMap(
  container: HTMLElement,
  onMap: (map: MapLibreMap) => void,
  view: () => ViewState,
  text: MapText,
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
  const [norm, barrios, blocks, lines] = await Promise.all([
    json<Norm>("norm.json"),
    json<Collection>("barrios.geojson"),
    json<Collection>("blocks.geojson"),
    json<Line[]>("lines.json"),
    map.loaded() ? null : map.once("load"),
  ]);
  if (!norm || !barrios || !blocks || !lines) throw new Error("The map data didn't load.");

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

  const popup = new maplibre.Popup({ closeButton: false, maxWidth: "260px" });
  for (const layer of ["blocks-hit", "barrios"]) {
    map.on("click", layer, (event) => {
      const properties = event.features?.[0]?.properties as Block | undefined;
      if (!properties) return;
      popup
        .setLngLat(event.lngLat)
        .setHTML(popupHtml(properties, view(), norm, layer === "barrios", text))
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
    barrios: barrios.features.map((feature) => feature.properties),
  };
}
