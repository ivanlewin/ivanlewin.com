"use client";

import { useEffect, useId, useState } from "react";

import { useMessages } from "@/i18n/client";
import { LocaleLink } from "@/i18n/link";
import { Breadcrumbs } from "@ivanlewin/ui/breadcrumbs";
import { Button } from "@ivanlewin/ui/button";
import { ArrowRight, ChevronDown, TriangleWarning } from "@ivanlewin/ui/icons";
import { textLinkClass } from "@ivanlewin/ui/text-link";

import { LinesField } from "./line-picker";
import { ViewControls } from "./view-controls";
import type { Block, MapData, ViewState } from "./views";

// El panel sobre el mapa: qué se mira, la leyenda y el ranking. En pantallas angostas tapa el
// mapa, así que ahí arranca cerrado.

export function MapPanel({
  view,
  onViewChange,
  selected,
  onSelectedChange,
  data,
  failed,
  onFly,
}: {
  view: ViewState;
  onViewChange: (view: ViewState) => void;
  selected: string[];
  onSelectedChange: (codes: string[]) => void;
  data: MapData | null;
  failed: boolean;
  onFly: (block: Block) => void;
}) {
  const messages = useMessages();
  const [chosen, setChosen] = useState<boolean | null>(null);
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    // The server can't know the screen: it renders the panel open, then a phone closes it.
    // oxlint-disable-next-line react/set-state-in-effect
    setNarrow(matchMedia("(max-width: 640px)").matches);
  }, []);
  const open = chosen ?? !narrow;
  const bodyId = useId();
  const toggleLabel = open ? "Ocultar los controles" : "Mostrar los controles";

  return (
    <section
      aria-label="Controles del mapa"
      className="absolute top-3 left-3 z-10 flex max-h-[calc(100%-1.5rem)] w-[min(22rem,calc(100%-4.5rem))] flex-col overflow-hidden rounded-xl surface-popup"
    >
      <div className="flex items-start gap-2 p-4 pb-3">
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <Breadcrumbs
            items={[{ href: "/", label: messages.nav.home }]}
            current={messages.colectivos.title}
            renderLink={({ href, label, className }) => (
              <LocaleLink href={href} className={className}>
                {label}
              </LocaleLink>
            )}
          />
          <h1 className="text-lg font-semibold text-balance">Colectivos, cuadra por cuadra</h1>
        </div>
        <Button
          variant="muted"
          size="icon-sm"
          aria-controls={bodyId}
          aria-expanded={open}
          aria-label={toggleLabel}
          title={toggleLabel}
          onClick={() => setChosen(!open)}
        >
          <ChevronDown
            className={`transition-transform duration-base ease-snappy ${open ? "" : "-rotate-90"}`}
          />
        </Button>
      </div>

      <div
        id={bodyId}
        hidden={!open}
        className="flex min-h-0 flex-col gap-5 overflow-y-auto overscroll-contain px-4 pb-4"
      >
        <p className="text-sm text-pretty text-muted-foreground">
          31.961 cuadras de la Ciudad: qué colectivos pasan por cada una y a cuáles se llega
          caminando.
        </p>

        {failed ? (
          <p className="flex items-start gap-2 text-sm">
            <TriangleWarning className="mt-0.5 size-4 shrink-0 text-destructive" />
            No se pudieron cargar los datos del mapa. Probá recargar la página.
          </p>
        ) : null}

        <LinesField
          lines={data?.lines ?? null}
          selected={selected}
          onSelectedChange={onSelectedChange}
        />

        <ViewControls view={view} onViewChange={onViewChange} data={data} onFly={onFly} />

        <p className="border-t border-border pt-4 text-sm text-pretty text-muted-foreground">
          Hacé clic en cualquier cuadra para ver el detalle.{" "}
          <LocaleLink href="/colectivos/acerca" className={`${textLinkClass} text-foreground`}>
            Cómo leer el mapa, de dónde salen los datos y qué tan confiables son
          </LocaleLink>
          <ArrowRight className="ms-1 inline size-3.5 align-[-0.125em] text-foreground" />
        </p>
      </div>
    </section>
  );
}
