"use client";

import { Combobox } from "@base-ui/react/combobox";
import { useId, type ReactNode } from "react";

import { Button, buttonVariants } from "@ivanlewin/ui/button";
import { Check, ChevronDown } from "@ivanlewin/ui/icons";
import { inputVariants } from "@ivanlewin/ui/input";
import { cn } from "@ivanlewin/ui/utils";

import type { Line } from "./views";

// Elegir líneas: un botón que abre una lista con búsqueda por número. Se eligen varias; la lista
// queda abierta y con la búsqueda puesta, para marcar varias seguidas.

/** El número tal como se lee: sin ceros a la izquierda ("065" → "65"). */
const label = (code: string) => String(Number(code));

export function summary(codes: string[]): string {
  if (codes.length === 0) return "Ninguna línea";
  if (codes.length === 1) return `Línea ${label(codes[0]!)}`;
  return `${codes.length} líneas`;
}

/** "Recorridos": the picker, a button that picks all or none, and what the choice covers. */
export function LinesField({
  lines,
  selected,
  onSelectedChange,
}: {
  /** Null until the data loads. */
  lines: Line[] | null;
  selected: string[];
  onSelectedChange: (codes: string[]) => void;
}) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-sm font-medium">
          Recorridos
        </label>
        <Button
          variant="link"
          size="sm"
          disabled={!lines}
          onClick={() =>
            onSelectedChange(selected.length > 0 ? [] : (lines?.map((line) => line.linea) ?? []))
          }
          className="text-muted-foreground hover:text-foreground"
        >
          {selected.length > 0 ? "Limpiar selección" : "Seleccionar todas"}
        </Button>
      </div>
      <LinePicker id={id} lines={lines ?? []} value={selected} onValueChange={onSelectedChange} />
      <PickInfo selected={selected} lines={lines ?? []} />
    </div>
  );
}

function PickInfo({ selected, lines }: { selected: string[]; lines: Line[] }): ReactNode {
  if (selected.length === 0) return null;
  if (selected.length === 1) {
    const line = lines.find((l) => l.linea === selected[0]);
    return (
      <p className="text-sm text-muted-foreground">
        Recorre <b className="font-medium text-foreground">{line?.cuadras ?? "?"}</b> cuadras de la
        Ciudad.
        {/* Para ocho líneas el GTFS de 2019 no tiene traza: el recorrido sale de sus paradas. */}
        {line?.src === "paradas" ? " Recorrido reconstruido a partir de sus paradas." : null}
      </p>
    );
  }
  const shown = selected.toSorted().map(Number);
  const list =
    shown.length > 8
      ? `${shown.slice(0, 8).join(", ")}… y ${shown.length - 8} más`
      : shown.join(", ");
  return <p className="text-sm text-muted-foreground tabular-nums">Líneas {list}.</p>;
}

function LinePicker({
  id,
  lines,
  value,
  onValueChange,
}: {
  id: string;
  lines: Line[];
  value: string[];
  onValueChange: (value: string[]) => void;
}) {
  const blocks = new Map(lines.map((line) => [line.linea, line.cuadras]));
  return (
    <Combobox.Root
      multiple
      items={lines.map((line) => line.linea)}
      value={value}
      onValueChange={onValueChange}
      itemToStringLabel={label}
      // Sin ceros a la izquierda: tipear "65" encuentra la 065.
      filter={(code: string, query) => label(code).startsWith(query.trim())}
      onInputValueChange={(_, details) => {
        if (details.isItemPress) details.cancel();
      }}
    >
      <Combobox.Trigger
        id={id}
        className={cn(
          buttonVariants({ variant: "secondary" }),
          "w-full justify-between font-normal tabular-nums",
        )}
      >
        {summary(value)}
        <ChevronDown className="text-muted-foreground" />
      </Combobox.Trigger>
      <Combobox.Portal>
        <Combobox.Positioner sideOffset={4} align="start" className="z-50">
          <Combobox.Popup className="flex w-(--anchor-width) flex-col gap-1 rounded-xl p-1.5 surface-popup transition-opacity duration-base data-ending-style:opacity-0 data-starting-style:opacity-0">
            <Combobox.Input
              inputMode="numeric"
              placeholder="Escribí un número: 145"
              aria-label="Buscar línea"
              className={inputVariants()}
            />
            <Combobox.Empty className="px-2 py-3 text-sm text-muted-foreground empty:hidden">
              No hay ninguna línea con ese número.
            </Combobox.Empty>
            <Combobox.List className="max-h-[min(18rem,40dvh)] overflow-y-auto overscroll-y-contain">
              {(code: string) => (
                <Combobox.Item
                  key={code}
                  value={code}
                  className="flex cursor-default items-center gap-2 rounded-md px-2 py-1.5 text-sm outline-none select-none data-highlighted:bg-muted"
                >
                  <span className="flex size-4 items-center justify-center">
                    <Combobox.ItemIndicator>
                      <Check className="size-4" />
                    </Combobox.ItemIndicator>
                  </span>
                  <span className="w-10 font-medium tabular-nums">{label(code)}</span>
                  <span className="text-muted-foreground tabular-nums">
                    {blocks.get(code)} cuadras
                  </span>
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  );
}
