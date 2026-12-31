"use client";

import type { Map as MapLibreMap } from "maplibre-gl";
import { useEffect, useEffectEvent, useRef, useState } from "react";

import { useLocale, useMessages } from "@/i18n/client";
import { useIsDark } from "@ivanlewin/ui/theme";

import { basemapPaint, loadMap } from "./load-map";
import { MapPanel } from "./map-panel";
import { colorExpression, widthExpression, type MapData, type ViewState } from "./views";

import "maplibre-gl/dist/maplibre-gl.css";
import "./colectivos.css";

// El mapa de colectivos: 31.961 cuadras de la Ciudad, qué líneas pasan por cada una y a cuáles se
// llega a pie. MapLibre pinta en un canvas, así que los colores no salen del CSS: cada cambio de
// vista o de tema se reaplica a mano. Los nombres de calles y barrios quedan como en los datos.

export function ColectivosMap() {
  const dark = useIsDark();
  const locale = useLocale();
  const { popup } = useMessages().colectivos;
  const container = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const [data, setData] = useState<MapData | null>(null);
  const [failed, setFailed] = useState(false);
  const [view, setView] = useState<ViewState>({
    layerMode: "on",
    metricMode: "lines",
    grain: "block",
    moment: "",
    noiseWeight: 1,
  });
  const [selected, setSelected] = useState<string[]>([]);
  // Los popups leen la vista de este momento, no la de cuando se creó el mapa.
  const currentView = useEffectEvent(() => view);
  const currentText = useEffectEvent(() => ({ locale, popup }));

  // Crea el mapa una vez y carga los datos.
  useEffect(() => {
    let cancelled = false;
    const element = container.current;
    if (!element) return;
    loadMap(
      element,
      // Si el efecto ya se limpió (StrictMode, o el usuario se fue antes de que cargara MapLibre),
      // el mapa nace tarde: se quita en el acto.
      (map) => {
        if (cancelled) map.remove();
        else mapRef.current = map;
      },
      () => currentView(),
      // A language change makes a new page, and so a new map.
      currentText(),
    ).then(
      (loaded) => {
        if (!cancelled) setData(loaded);
      },
      () => {
        if (!cancelled) setFailed(true);
      },
    );
    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  // Colores, grosores y capas visibles: cambian con la vista y con el tema.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !data || !container.current) return;
    const style = getComputedStyle(container.current);
    const color = (token: string) => style.getPropertyValue(token).trim();
    const barrios = view.grain === "barrio";
    const base = basemapPaint(dark);
    map.setPaintProperty("base", "raster-saturation", base["raster-saturation"]);
    map.setPaintProperty("base", "raster-brightness-max", base["raster-brightness-max"]);
    map.setPaintProperty("blocks", "line-color", colorExpression(view, data.norm, color));
    map.setPaintProperty("blocks", "line-width", widthExpression(view, data.norm));
    map.setPaintProperty("blocks-picked", "line-color", color("--pick"));
    map.setPaintProperty("routes-picked", "line-color", color("--pick"));
    const visibility = barrios ? "visible" : "none";
    map.setLayoutProperty("barrios", "visibility", visibility);
    map.setLayoutProperty("barrios-line", "visibility", visibility);
    map.setPaintProperty("barrios", "fill-color", colorExpression(view, data.norm, color));
    map.setPaintProperty("barrios-line", "line-color", color("--edge"));
    // Con los barrios pintados, las cuadras estorban: quedan apenas como referencia.
    map.setPaintProperty("blocks", "line-opacity", barrios ? 0.18 : 0.9);
  }, [view, data, dark]);

  // Las líneas elegidas: su recorrido y las cuadras que se le atribuyen.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !data) return;
    const any = selected.length > 0;
    map.setFilter(
      "routes-picked",
      any ? ["in", ["get", "linea"], ["literal", selected]] : ["boolean", false],
    );
    // `l` lista los códigos de la cuadra; son de tres dígitos, así que el substring es exacto.
    map.setFilter(
      "blocks-picked",
      any
        ? ["any", ...selected.map((code) => ["in", code, ["get", "l"]] as never)]
        : ["boolean", false],
    );
  }, [selected, data]);

  return (
    <div className="colectivos absolute inset-0">
      {/* MapLibre makes its container `position: relative`, so the container fills a wrapper. */}
      <div className="absolute inset-0">
        <div ref={container} className="size-full" />
      </div>
      <MapPanel
        view={view}
        onViewChange={setView}
        selected={selected}
        onSelectedChange={setSelected}
        data={data}
        failed={failed}
        onFly={(block) =>
          mapRef.current?.flyTo({ center: block.c, zoom: view.grain === "barrio" ? 13.2 : 16 })
        }
      />
    </div>
  );
}
