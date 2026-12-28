import type { ExpressionSpecification } from "@maplibre/maplibre-gl-style-spec";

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

type View = {
  none: string;
  /** Cortes por cuartiles de cada distribución, redondeados a números legibles. */
  breaks: number[];
  labels: string[];
  caption: string;
};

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

const INDEX_VIEW: View = {
  none: "no califica",
  breaks: [1, 25, 50, 75],
  labels: ["baja", "media", "alta", "muy alta"],
  caption: "Cuadra ideal: tranquila y bien conectada",
};

const VIEWS: Record<`${LayerMode}-${MetricMode}`, View> = {
  "on-lines": {
    none: "ninguna",
    breaks: [1, 3, 6, 11],
    labels: ["1 a 2", "3 a 5", "6 a 10", "11 o más"],
    caption: "Líneas que pasan por la cuadra",
  },
  "on-buses": {
    none: "ninguno",
    breaks: [1, 25, 75, 150],
    labels: ["1 a 24", "25 a 74", "75 a 149", "150 o más"],
    caption: "Colectivos por hora que pasan por la cuadra",
  },
  "walk-lines": {
    none: "ninguna",
    breaks: [1, 5, 10, 20],
    labels: ["1 a 4", "5 a 9", "10 a 19", "20 o más"],
    caption: "Líneas que se toman caminando 400 m",
  },
  "walk-buses": {
    none: "ninguno",
    breaks: [1, 100, 200, 400],
    labels: ["1 a 99", "100 a 199", "200 a 399", "400 o más"],
    caption: "Colectivos por hora a 400 m caminando",
  },
  "index-lines": INDEX_VIEW,
  "index-buses": INDEX_VIEW,
};

export const viewOf = (state: ViewState) => VIEWS[`${state.layerMode}-${state.metricMode}`];

/**
 * Los promedios por barrio viven en un rango mucho más chico (2,4 líneas contra 29), así que usan
 * sus propios cortes, de norm.json. El índice da 0..100 en las dos capas: usa los mismos.
 */
export function activeBreaks(state: ViewState, norm: Norm): number[] {
  const view = viewOf(state);
  if (state.grain !== "barrio" || state.layerMode === "index") return view.breaks;
  return [0.0001, ...(norm.barrio_breaks[metric(state.layerMode, state)] ?? [])];
}

export const decimal = (x: number) =>
  x >= 100 ? String(Math.round(x)) : x.toFixed(1).replace(".", ",");

/** Con los cortes del barrio, las etiquetas se recalculan: "1 a 2" no dice nada de un promedio. */
export function activeLabels(state: ViewState, norm: Norm): string[] {
  const view = viewOf(state);
  if (state.grain !== "barrio" || state.layerMode === "index") return view.labels;
  const [a = 0, b = 0, c = 0] = activeBreaks(state, norm).slice(1);
  return [
    `hasta ${decimal(a)}`,
    `${decimal(a)} a ${decimal(b)}`,
    `${decimal(b)} a ${decimal(c)}`,
    `más de ${decimal(c)}`,
  ];
}

export function caption(state: ViewState): string {
  const view = viewOf(state);
  return state.grain === "barrio" ? `${view.caption}: promedio del barrio` : view.caption;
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
  const view = viewOf(state);
  const atZoom = (factor: number) =>
    [
      "step",
      valueExpression(state, norm),
      CLASSES[0].width * factor,
      ...view.breaks.flatMap((min, i) => [min, CLASSES[i + 1]!.width * factor]),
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
