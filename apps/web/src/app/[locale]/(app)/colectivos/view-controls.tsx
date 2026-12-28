"use client";

import type { ReactNode } from "react";

import { SegmentedControl } from "@ivanlewin/ui/segmented-control";

import { decimal } from "./load-map";
import {
  CLASSES,
  DEFAULT_NORM,
  activeLabels,
  caption,
  ranking,
  viewOf,
  type Block,
  type MapData,
  type ViewState,
} from "./views";

// Qué muestra el mapa (vista, unidad, momento, detalle, peso del ruido), su leyenda y, en el
// índice, las mejores cuadras.

export function ViewControls({
  view,
  onViewChange,
  data,
  onFly,
}: {
  view: ViewState;
  onViewChange: (view: ViewState) => void;
  data: MapData | null;
  onFly: (block: Block) => void;
}) {
  const set =
    <K extends keyof ViewState>(key: K) =>
    (value: ViewState[K]) =>
      onViewChange({ ...view, [key]: value });
  const best =
    data && view.layerMode === "index"
      ? ranking(view.grain === "barrio" ? data.barrios : data.blocks, view, data.norm)
      : [];

  return (
    <>
      <Control label="Mostrar">
        <SegmentedControl
          className="w-full"
          value={view.layerMode}
          onValueChange={set("layerMode")}
          options={[
            { value: "on", label: "Por la cuadra" },
            { value: "walk", label: "A pie" },
            { value: "index", label: "Índice" },
          ]}
        />
      </Control>
      <Control label="Medido en">
        <SegmentedControl
          className="w-full"
          value={view.metricMode}
          onValueChange={set("metricMode")}
          options={[
            { value: "lines", label: "Líneas" },
            { value: "buses", label: "Colectivos por hora" },
          ]}
        />
      </Control>
      {/* La cantidad de líneas no cambia con la hora: el momento sólo cuenta en frecuencia. */}
      {view.metricMode === "buses" ? (
        <Control label="Momento">
          <SegmentedControl
            className="w-full"
            value={view.moment}
            onValueChange={set("moment")}
            options={[
              { value: "", label: "Hábil 8 h" },
              { value: "_n", label: "Hábil 22 h" },
              { value: "_d", label: "Domingo 12 h" },
            ]}
          />
        </Control>
      ) : null}
      <Control label="Detalle">
        <SegmentedControl
          className="w-full"
          value={view.grain}
          onValueChange={set("grain")}
          options={[
            { value: "block", label: "Por cuadra" },
            { value: "barrio", label: "Por barrio" },
          ]}
        />
      </Control>
      {view.layerMode === "index" ? (
        <label className="flex flex-col gap-2">
          <span className="flex justify-between text-sm font-medium">
            Cuánto molesta el ruido
            <span className="text-muted-foreground tabular-nums">{decimal(view.noiseWeight)}</span>
          </span>
          <input
            type="range"
            min={0}
            max={2}
            step={0.1}
            value={view.noiseWeight}
            onChange={(event) => set("noiseWeight")(event.target.valueAsNumber)}
            className="w-full accent-(--foreground)"
          />
        </label>
      ) : null}

      <div className="flex flex-col gap-2">
        <h2 className="text-sm font-medium">{caption(view)}</h2>
        {/* En filas, no en columna: así el panel entra entero en una pantalla de laptop. */}
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {/* El margen separa el estado "ninguna" de la escala de magnitud. */}
          <LegendRow index={0} className="me-2">
            {viewOf(view).none}
          </LegendRow>
          {activeLabels(view, data?.norm ?? DEFAULT_NORM).map((label, i) => (
            <LegendRow key={label} index={i + 1}>
              {label}
            </LegendRow>
          ))}
        </ul>
      </div>

      {best.length > 0 ? (
        <div className="flex flex-col gap-2">
          <h2 className="text-sm font-medium">
            {view.grain === "barrio" ? "Los mejores barrios" : "Las mejores cuadras"}
          </h2>
          <ol className="-mx-2 flex flex-col">
            {best.map(({ block, score }) => (
              <li key={`${block.s}|${block.b}|${block.a}`}>
                <button
                  type="button"
                  onClick={() => onFly(block)}
                  className="flex w-full items-baseline gap-3 rounded-md px-2 py-1.5 text-left text-sm transition-colors duration-hover hover:bg-muted focus-ring-inset"
                >
                  <span className="w-6 shrink-0 font-medium tabular-nums">{Math.round(score)}</span>
                  <span className="min-w-0">
                    {block.s}
                    {block.a ? ` ${block.a}` : ""}{" "}
                    <span className="text-muted-foreground">
                      {view.grain === "barrio" ? `${block.cuadras} cuadras` : (block.b ?? "—")}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      ) : null}
    </>
  );
}

/** A labeled group of options: a fieldset, so a screen reader names the group. */
function Control({ label, children }: { label: string; children: ReactNode }) {
  return (
    <fieldset className="flex min-w-0 flex-col gap-2">
      <legend className="mb-2 text-sm font-medium">{label}</legend>
      {children}
    </fieldset>
  );
}

function LegendRow({
  index,
  className = "",
  children,
}: {
  index: number;
  className?: string;
  children: ReactNode;
}) {
  const style = CLASSES[index]!;
  return (
    <li className={`flex items-center gap-2 ${className}`}>
      <span
        aria-hidden
        className="w-5 shrink-0 rounded-xs"
        style={{ background: `var(${style.color})`, height: style.swatch }}
      />
      <span className="tabular-nums">{children}</span>
    </li>
  );
}
