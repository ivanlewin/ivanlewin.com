import type { ExpressionSpecification } from "@maplibre/maplibre-gl-style-spec";

import type { Locale } from "@/i18n/config";
import { format } from "@/i18n/format";
import type { Messages } from "@/i18n/messages/en";

// Lo que el mapa sabe pintar, sin React ni MapLibre: las vistas, los cortes de cada escalón, el
// índice de cuadra ideal y el ranking. El componente (colectivos-map.tsx) sólo arma las capas.

export type LayerMode = "on" | "walk" | "index";
export type MetricMode = "lines" | "buses";
export type Grain = "block" | "barrio";
/** El momento de referencia: '' día hábil 08:00, '_n' hábil 22:00, '_d' domingo 12:00. */
export type Moment = "" | "_n" | "_d";

export type ViewState = {
  layerMode: LayerMode;
  metricMode: MetricMode;
  grain: Grain;
  moment: Moment;
  /** Cuánto pesa el ruido frente al acceso en el índice: una preferencia, no un dato. */
  noiseWeight: number;
};

/** Colectivos por hora (bh por la cuadra, bw a pie), con el sufijo del momento. */
type Frequencies = { [key in `b${"h" | "w"}${Moment}`]: number };

/** Una cuadra (o un barrio, con promedios). Las claves son cortas porque son 31.961 cuadras. */
export type Block = Frequencies & {
  /** Calle, y la altura o el tramo. */
  s: string;
  a?: string;
  /** Barrio. */
  b?: string;
  /** Tipo de vía. */
  t?: string;
  /** Líneas que pasan por la cuadra y que se toman a pie. */
  n: number;
  nw: number;
  /** Códigos de las líneas que pasan, de tres dígitos, separados por espacios. */
  l?: string;
  /** Si la cuadra tiene domicilios: sin ellos no entra en el índice. */
  r: boolean;
  /** Ruido del tránsito general, 0..1, por la velocidad máxima de la vía. */
  tf: number;
  /** Cuadras que promedia un barrio. */
  cuadras?: number;
  /** Un punto de la cuadra o el centro del barrio, para volar hasta ahí. */
  c: [number, number];
};

/** Everything the page downloads, once. */
export type MapData = { norm: Norm; lines: Line[]; blocks: Block[]; barrios: Block[] };

export type Line = { linea: string; cuadras: number; src: "gtfs" | "paradas" };

export type Norm = {
  lines: { access: number; noise: number };
  buses: { access: number; noise: number };
  barrio_breaks: Record<string, number[]>;
};

/**
 * Los cinco escalones. "Ninguna" va aparte, en un neutro fuera de la rampa: es un estado, no el
 * valor más bajo de una magnitud. El grosor repite la escala del color a propósito: a escala de
 * ciudad los corredores se tienen que leer sin distinguir tonos.
 */
export const CLASSES = [
  { color: "--n0", width: 0.3, swatch: 1.5 },
  { color: "--n1", width: 0.8, swatch: 2 },
  { color: "--n2", width: 1.3, swatch: 3 },
  { color: "--n3", width: 1.9, swatch: 4 },
  { color: "--n4", width: 2.6, swatch: 5 },
] as const;

/** Los textos de la leyenda, en el idioma de la página. */
export type LegendText = Messages["colectivos"]["legend"];

type ViewKey = keyof LegendText["captions"];

export const viewKey = (state: ViewState): ViewKey =>
  state.layerMode === "index" ? "index" : `${state.layerMode}-${state.metricMode}`;

export const frequency = (base: "bh" | "bw", moment: Moment) => `${base}${moment}` as const;

/** Lo que mide la vista en una cuadra, por ella (`on`) o a pie (`walk`): líneas o colectivos por hora. */
const metric = (layer: "on" | "walk", state: ViewState) =>
  state.metricMode === "lines"
    ? layer === "on"
      ? "n"
      : "nw"
    : frequency(layer === "on" ? "bh" : "bw", state.moment);

/**
 * El índice: acceso menos ruido, recortado en cero y llevado a 0..100. El ruido es el peor de dos:
 * los colectivos que pasan, o el tránsito general (`tf`). Sin el segundo, la 9 de Julio daba 85.
 * Las cuadras sin domicilios dan -1 y caen en la clase neutra.
 */
const normalized = (prop: string, by: number): ExpressionSpecification => [
  "min",
  1,
  ["/", ["get", prop], by],
];

function indexExpression(state: ViewState, norm: Norm): ExpressionSpecification {
  const { access, noise } = norm[state.metricMode];
  return [
    "case",
    ["!", ["get", "r"]],
    -1,
    [
      "*",
      100,
      [
        "max",
        0,
        [
          "-",
          normalized(metric("walk", state), access),
          ["*", state.noiseWeight, ["max", normalized(metric("on", state), noise), ["get", "tf"]]],
        ],
      ],
    ],
  ];
}

/** El valor que pinta la vista, por cuadra o por barrio. */
function valueExpression(state: ViewState, norm: Norm): ExpressionSpecification {
  return state.layerMode === "index"
    ? indexExpression(state, norm)
    : ["get", metric(state.layerMode, state)];
}

/** El mismo cálculo que `indexExpression`, en JS, para ordenar. Si cambia uno, cambia el otro. */
export function blockScore(block: Block, state: ViewState, norm: Norm): number {
  if (!block.r) return -1;
  const { access, noise } = norm[state.metricMode];
  const accessValue = block[metric("walk", state)];
  const noiseValue = block[metric("on", state)];
  return (
    Math.max(
      0,
      Math.min(1, accessValue / access) -
        state.noiseWeight * Math.max(Math.min(1, noiseValue / noise), block.tf),
    ) * 100
  );
}

/** Cortes por cuartiles de cada distribución, redondeados a números legibles. */
const BREAKS: Record<ViewKey, number[]> = {
  "on-lines": [1, 3, 6, 11],
  "on-buses": [1, 25, 75, 150],
  "walk-lines": [1, 5, 10, 20],
  "walk-buses": [1, 100, 200, 400],
  index: [1, 25, 50, 75],
};

const viewBreaks = (state: ViewState) => BREAKS[viewKey(state)];

/**
 * Los promedios por barrio viven en un rango mucho más chico (2,4 líneas contra 29), así que usan
 * sus propios cortes, de norm.json. El índice da 0..100 en las dos capas: usa los mismos.
 */
export function activeBreaks(state: ViewState, norm: Norm): number[] {
  const breaks = viewBreaks(state);
  if (state.grain !== "barrio" || state.layerMode === "index") return breaks;
  return [0.0001, ...(norm.barrio_breaks[metric(state.layerMode, state)] ?? [])];
}

/** Un número con un decimal, como lo escribe el idioma (2.4 o 2,4); de 100 para arriba, sin. */
export const decimal = (x: number, locale: Locale) =>
  x >= 100
    ? String(Math.round(x))
    : x.toLocaleString(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/** La etiqueta de "ninguna": un estado, no el valor más bajo (ver CLASSES). */
export function noneLabel(state: ViewState, text: LegendText): string {
  return state.layerMode === "index" ? text.none.index : text.none[state.metricMode];
}

/**
 * Las etiquetas de la leyenda, una por escalón. Con los cortes del barrio (que llegan con `norm`), las
 * etiquetas se recalculan: "1 a 2" no dice nada de un promedio.
 */
export function activeLabels(
  state: ViewState,
  norm: Norm | null,
  text: LegendText,
  locale: Locale,
): string[] {
  if (state.layerMode === "index") {
    return [text.index.low, text.index.medium, text.index.high, text.index.veryHigh];
  }
  if (state.grain === "barrio" && norm) {
    const [a = 0, b = 0, c = 0] = activeBreaks(state, norm)
      .slice(1)
      .map((x) => decimal(x, locale));
    return [
      format(text.upTo, { to: a }),
      format(text.range, { from: a, to: b }),
      format(text.range, { from: b, to: c }),
      format(text.moreThan, { from: c }),
    ];
  }
  const breaks = viewBreaks(state);
  return breaks.map((from, i) => {
    const next = breaks[i + 1];
    return next === undefined
      ? format(text.orMore, { from })
      : format(text.range, { from, to: next - 1 });
  });
}

export function caption(state: ViewState, text: LegendText): string {
  const label = text.captions[viewKey(state)];
  return state.grain === "barrio" ? format(text.barrio, { caption: label }) : label;
}

/** El color de cada cuadra: un escalón por corte. `color` lee un token del tema. */
export function colorExpression(
  state: ViewState,
  norm: Norm,
  color: (token: string) => string,
): ExpressionSpecification {
  const steps = activeBreaks(state, norm).flatMap((min, i) => [min, color(CLASSES[i + 1]!.color)]);
  return ["step", valueExpression(state, norm), color(CLASSES[0].color), ...steps] as never;
}

export function widthExpression(state: ViewState, norm: Norm): ExpressionSpecification {
  const atZoom = (factor: number) =>
    [
      "step",
      valueExpression(state, norm),
      CLASSES[0].width * factor,
      ...viewBreaks(state).flatMap((min, i) => [min, CLASSES[i + 1]!.width * factor]),
    ] as never;
  return ["interpolate", ["linear"], ["zoom"], 11, atZoom(1), 14, atZoom(2.2), 17, atZoom(6)];
}

/**
 * Las doce mejores. Muchas empatan en el máximo, así que se desempata por acceso crudo y se
 * muestra una sola cuadra por calle y barrio: doce veces la misma calle no ayuda a elegir.
 */
export function ranking(source: Block[], state: ViewState, norm: Norm) {
  const access = (b: Block) => b[metric("walk", state)];
  const seen = new Set<string>();
  const best: { block: Block; score: number }[] = [];
  const ordered = source
    .map((block) => ({ block, score: blockScore(block, state, norm) }))
    .filter((entry) => entry.score > 0)
    .toSorted((x, y) => y.score - x.score || access(y.block) - access(x.block));
  for (const entry of ordered) {
    const key = `${entry.block.s}|${entry.block.b}`;
    if (seen.has(key)) continue;
    seen.add(key);
    best.push(entry);
    if (best.length === 12) break;
  }
  return best;
}
