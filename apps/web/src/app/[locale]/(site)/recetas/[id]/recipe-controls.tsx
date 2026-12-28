"use client";

import { useEffect, useState } from "react";

import { useMessages } from "@/i18n/client";
import { format } from "@/i18n/format";
import { Button } from "@ivanlewin/ui/button";
import { Check, ChefHat, Copy, Printer, TriangleWarning, X } from "@ivanlewin/ui/icons";
import { Input } from "@ivanlewin/ui/input";
import { SegmentedControl } from "@ivanlewin/ui/segmented-control";
import { cx } from "@ivanlewin/ui/utils";

import { formatQuantity, recipeText, type Units } from "../recipe-utils";
import type { Recipe } from "../types";

const BATCHES = ["0.5", "1", "2"] as const;

/** The batch, the units, and the actions: copy, print, cook. */
export function RecipeControls({
  recipe,
  scale,
  onScaleChange,
  units,
  onUnitsChange,
  cooking,
  onCookingChange,
}: {
  recipe: Recipe;
  scale: number;
  onScaleChange: (scale: number) => void;
  units: Units;
  onUnitsChange: (units: Units) => void;
  cooking: boolean;
  onCookingChange: (cooking: boolean) => void;
}) {
  const t = useMessages().recetas;
  const [copy, setCopy] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (copy === "idle") return;
    const timeout = setTimeout(() => setCopy("idle"), 2000);
    return () => clearTimeout(timeout);
  }, [copy]);

  async function copyRecipe() {
    try {
      await navigator.clipboard.writeText(
        recipeText(recipe, scale, units, {
          prep: t.prep,
          ingredients: t.ingredients,
          method: t.method,
          source: t.sourceLabel,
        }),
      );
      setCopy("copied");
    } catch {
      setCopy("failed");
    }
  }

  const CopyIcon = copy === "copied" ? Check : copy === "failed" ? TriangleWarning : Copy;
  return (
    <div
      className={cx(
        "flex flex-wrap items-end justify-between gap-x-6 gap-y-4 print:hidden",
        cooking && "sticky top-0 z-10 -mx-6 bg-background px-6 py-3",
      )}
    >
      <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
        <div className="flex flex-col gap-1.5">
          <span id="recipe-batch" className="text-sm font-medium">
            {t.batch}
          </span>
          <div className="flex items-center gap-2">
            <SegmentedControl
              aria-labelledby="recipe-batch"
              value={BATCHES.find((value) => Number(value) === scale) ?? null}
              onValueChange={(value) => onScaleChange(Number(value))}
              options={BATCHES.map((value) => ({
                value,
                label: `${formatQuantity(Number(value))}×`,
              }))}
            />
            <Input
              type="number"
              aria-label={t.customBatch}
              min={0.25}
              max={20}
              step={0.25}
              value={scale}
              onChange={(event) => {
                const value = event.target.valueAsNumber;
                if (Number.isFinite(value) && value >= 0.25 && value <= 20) onScaleChange(value);
              }}
              className="h-10 w-20"
            />
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <span id="recipe-units" className="text-sm font-medium">
            {t.units}
          </span>
          <SegmentedControl
            aria-labelledby="recipe-units"
            value={units}
            onValueChange={onUnitsChange}
            options={[
              { value: "metric", label: t.metric },
              { value: "cups", label: t.cups },
            ]}
          />
        </div>
      </div>
      <div className="flex items-center gap-1">
        <Button
          variant="muted"
          size="icon"
          title={copy === "failed" ? t.copyFailed : t.copy}
          aria-label={t.copy}
          onClick={copyRecipe}
        >
          <CopyIcon />
        </Button>
        <Button
          variant="muted"
          size="icon"
          title={t.print}
          aria-label={t.print}
          onClick={() => window.print()}
        >
          <Printer />
        </Button>
        <Button
          variant={cooking ? "secondary" : "default"}
          className="ms-2"
          onClick={() => onCookingChange(!cooking)}
        >
          {cooking ? <X /> : <ChefHat />}
          {cooking ? t.stopCooking : t.cook}
        </Button>
      </div>
      <output className="sr-only">
        {copy === "copied" ? t.copied : copy === "failed" ? t.copyFailed : ""}
      </output>
    </div>
  );
}

/** How much is checked off, kept on this device. */
export function RecipeProgress({
  done,
  total,
  onReset,
}: {
  done: number;
  total: number;
  onReset: () => void;
}) {
  const t = useMessages().recetas.progress;
  return (
    <div className="flex flex-col gap-2 print:hidden">
      <div className="flex items-center justify-between gap-4">
        <span className="text-sm font-medium tabular-nums">{format(t.count, { done, total })}</span>
        <Button variant="muted" size="sm" disabled={done === 0} onClick={onReset}>
          {t.reset}
        </Button>
      </div>
      <progress
        aria-label={t.label}
        value={done}
        max={total}
        className="h-1.5 w-full appearance-none overflow-hidden rounded-xs bg-muted [&::-moz-progress-bar]:bg-foreground [&::-webkit-progress-bar]:bg-muted [&::-webkit-progress-value]:bg-foreground [&::-webkit-progress-value]:transition-[width] [&::-webkit-progress-value]:duration-base motion-reduce:[&::-webkit-progress-value]:transition-none"
      />
      <p className="text-sm text-muted-foreground">{done === total ? t.finished : t.saved}</p>
    </div>
  );
}
