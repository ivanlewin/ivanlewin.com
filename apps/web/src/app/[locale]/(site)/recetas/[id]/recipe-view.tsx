"use client";

import { useEffect, useState } from "react";

import { ToolPage } from "@/components/tool-page";
import { useMessages } from "@/i18n/client";
import { format, formatRich } from "@/i18n/format";
import { textLinkClass } from "@ivanlewin/ui/text-link";

import { formatQuantity, type Units } from "../recipe-utils";
import { RecipeTable } from "../recipe-table";
import type { Recipe } from "../types";
import { RecipeControls, RecipeProgress } from "./recipe-controls";

/** A printed recipe is one landscape A4 page. */
const PRINT_PAGE = "@page { size: A4 landscape; margin: 12mm; }";

export function RecipeView({ recipe }: { recipe: Recipe }) {
  const messages = useMessages();
  const t = messages.recetas;
  const [scale, setScale] = useState(1);
  const [units, setUnits] = useState<Units>("metric");
  const [checked, setChecked] = useState<string[]>([]);
  const [cooking, setCooking] = useState(false);
  const storageKey = `recetas-progress-v1:${recipe.id}`;
  const total = recipe.prep.length + recipe.ingredients.length + recipe.steps.length;

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
      const allowed = new Set([
        ...recipe.prep.map((_, i) => `p${i}`),
        ...recipe.ingredients.map((_, i) => `i${i}`),
        ...recipe.steps.map((_, i) => `s${i}`),
      ]);
      if (Array.isArray(saved)) {
        // Saved progress is in local storage, which exists only after hydration.
        // oxlint-disable-next-line react/set-state-in-effect
        setChecked([
          ...new Set(
            saved.filter((key): key is string => typeof key === "string" && allowed.has(key)),
          ),
        ]);
      }
    } catch {
      // Without storage, progress starts empty.
    }
  }, [storageKey, recipe]);

  useEffect(() => {
    if (!cooking) return;
    const stop = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCooking(false);
    };
    document.addEventListener("keydown", stop);
    return () => document.removeEventListener("keydown", stop);
  }, [cooking]);

  /** Sets the progress and keeps it on this device. */
  function save(update: (previous: string[]) => string[]) {
    setChecked((previous) => {
      const next = update(previous);
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // Progress still works for this visit.
      }
      return next;
    });
  }

  const controls = (
    <RecipeControls
      recipe={recipe}
      scale={scale}
      onScaleChange={setScale}
      units={units}
      onUnitsChange={setUnits}
      cooking={cooking}
      onCookingChange={setCooking}
    />
  );

  const table = (
    <div className="overflow-hidden rounded-xl surface-tile print:rounded-none print:shadow-none">
      <section
        aria-label={t.tableLabel}
        // The region scrolls, so a keyboard must be able to reach it.
        // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        className="overflow-x-auto overscroll-x-contain focus-ring-inset print:overflow-visible"
      >
        <RecipeTable
          recipe={recipe}
          scale={scale}
          units={units}
          size={cooking ? "large" : "default"}
          checked={checked}
          onToggle={(key) =>
            save((previous) =>
              previous.includes(key) ? previous.filter((item) => item !== key) : [...previous, key],
            )
          }
        />
      </section>
    </div>
  );

  const progress = (
    <RecipeProgress done={checked.length} total={total} onReset={() => save(() => [])} />
  );

  if (cooking) {
    return (
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 pt-2 pb-16">
        <style>{PRINT_PAGE}</style>
        <p className="text-sm text-muted-foreground">{t.cooking}</p>
        {controls}
        {table}
        {progress}
      </div>
    );
  }

  const source = (
    <a href={recipe.source} target="_blank" rel="noopener noreferrer" className={textLinkClass}>
      {recipe.author}
    </a>
  );
  return (
    <ToolPage
      wide
      breadcrumbs={[
        { href: "/", label: messages.nav.home },
        { href: "/recetas", label: t.title },
      ]}
      title={recipe.title}
      description={
        <>
          <p className="print:hidden">{recipe.summary}</p>
          <p className="flex flex-wrap gap-x-2 text-sm">
            <span className="tabular-nums">
              {formatQuantity(recipe.servings * scale)} {recipe.yieldUnit}
            </span>
            <span aria-hidden>·</span>
            <span className="tabular-nums">
              {format(t.size, {
                ingredients: recipe.ingredients.length,
                steps: recipe.steps.length,
              })}
            </span>
            <span aria-hidden>·</span>
            <span>{formatRich(t.by, { author: source })}</span>
          </p>
        </>
      }
    >
      <style>{PRINT_PAGE}</style>
      <div className="flex flex-col gap-4">
        {controls}
        {table}
        <p className="text-sm text-muted-foreground print:hidden">{t.readHint}</p>
      </div>
      {progress}
    </ToolPage>
  );
}
