"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Recipe } from "@/lib/types";
import { formatQuantity, recipeText } from "@/lib/recipe-utils";
import { RecipeTable } from "./recipe-table";
import { Icon } from "./icons";

export function RecipeView({ recipe }: { recipe: Recipe }) {
  const [scale, setScale] = useState(1);
  const [units, setUnits] = useState<"metric" | "cups">("metric");
  const [checked, setChecked] = useState<string[]>([]);
  const [cooking, setCooking] = useState(false);
  const [message, setMessage] = useState("");
  const storageKey = `recetas-progress-v1:${recipe.id}`;
  const total =
    recipe.prep.length + recipe.ingredients.length + recipe.steps.length;
  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(
        localStorage.getItem(storageKey) || "[]",
      );
      const allowed = new Set([
        ...recipe.prep.map((_, i) => `p${i}`),
        ...recipe.ingredients.map((_, i) => `i${i}`),
        ...recipe.steps.map((_, i) => `s${i}`),
      ]);
      if (Array.isArray(saved))
        setChecked([
          ...new Set(
            saved.filter(
              (key): key is string =>
                typeof key === "string" && allowed.has(key),
            ),
          ),
        ]);
    } catch {
      /* A fresh session is fine when storage is unavailable. */
    }
  }, [storageKey, recipe]);
  useEffect(() => {
    if (!cooking) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setCooking(false);
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [cooking]);
  useEffect(() => {
    if (!message) return;
    const timeout = setTimeout(() => setMessage(""), 3500);
    return () => clearTimeout(timeout);
  }, [message]);
  function updateChecked(next: string[]) {
    setChecked(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      /* Progress still works in memory. */
    }
  }
  function toggle(key: string) {
    updateChecked(
      checked.includes(key)
        ? checked.filter((item) => item !== key)
        : [...checked, key],
    );
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(recipeText(recipe, scale, units));
      setMessage("Recipe copied to clipboard.");
    } catch {
      setMessage("Clipboard unavailable. Use Print to save this recipe.");
    }
  }
  return (
    <article className={`recipe-page ${cooking ? "cooking" : ""}`}>
      <div className="recipe-breadcrumb no-print">
        <Link href="/">← Recipe library</Link>
        <span>
          {recipe.category} / {recipe.tags[0]}
        </span>
      </div>
      <div className="recipe-heading">
        <div className="eyebrow">
          <span className={`category-dot ${recipe.category.toLowerCase()}`} />
          {recipe.category.toUpperCase()}
        </div>
        <h1>
          {recipe.title}
          <span className="accent">.</span>
        </h1>
        <div className="recipe-credit">
          By {recipe.author}
          <span>·</span>
          <a href={recipe.source} target="_blank" rel="noreferrer">
            {new URL(recipe.source).hostname} ↗
          </a>
        </div>
        <p className="recipe-summary">{recipe.summary}</p>
        <div className="recipe-meta">
          <span>
            <strong>{formatQuantity(recipe.servings * scale)}</strong>{" "}
            {recipe.yieldUnit}
            {recipe.yieldNote
              ? ` · ${formatQuantity(scale)} ${scale === 1 ? "loaf" : "loaves"}`
              : ""}
          </span>
          <span>{recipe.ingredients.length} ingredients</span>
          <span>{recipe.steps.length} steps</span>
        </div>
      </div>
      <div className="recipe-controls no-print">
        <div className="adjustments">
          <div className="control-group">
            <span className="control-label">BATCH</span>
            <div className="segmented">
              {[0.5, 1, 2].map((amount) => (
                <button
                  key={amount}
                  aria-pressed={scale === amount}
                  onClick={() => setScale(amount)}
                >
                  {formatQuantity(amount)}×
                </button>
              ))}
            </div>
            <label className="custom-scale">
              <span className="sr-only">Custom batch multiplier</span>
              <input
                aria-label="Custom batch multiplier"
                type="number"
                min="0.25"
                max="20"
                step="0.25"
                value={scale}
                onChange={(event) => {
                  const value = event.target.valueAsNumber;
                  if (Number.isFinite(value) && value >= 0.25 && value <= 20)
                    setScale(value);
                }}
              />
              <span>×</span>
            </label>
          </div>
          <div className="control-group">
            <span className="control-label">UNITS</span>
            <div className="segmented">
              {(["metric", "cups"] as const).map((unit) => (
                <button
                  key={unit}
                  aria-pressed={units === unit}
                  onClick={() => setUnits(unit)}
                >
                  {unit === "metric" ? "Grams" : "Cups"}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="recipe-actions">
          <button
            className="icon-button"
            onClick={copy}
            aria-label="Copy recipe"
            title="Copy recipe"
          >
            <Icon name="copy" />
          </button>
          <button
            className="icon-button"
            onClick={() => window.print()}
            aria-label="Print recipe"
            title="Print recipe"
          >
            <Icon name="print" />
          </button>
          <button
            className={`button ${cooking ? "button-outline" : ""}`}
            onClick={() => setCooking(!cooking)}
          >
            <Icon name={cooking ? "close" : "cook"} />
            {cooking ? "Exit cooking" : "Cook this"}
          </button>
        </div>
      </div>
      {cooking ? (
        <div className="cooking-notice no-print">
          <span>
            <span className="live-dot" />
            Cooking mode is on. Tap each ingredient and step as you go.
          </span>
          <span>Esc to exit</span>
        </div>
      ) : null}
      <div className="table-frame">
        <div
          className="table-scroll"
          role="region"
          aria-label="Recipe preparation table, scroll horizontally to see all steps"
          tabIndex={0}
        >
          <RecipeTable
            recipe={recipe}
            scale={scale}
            units={units}
            checked={checked}
            onToggle={toggle}
          />
        </div>
      </div>
      <div className="table-note no-print">
        <span>
          <Icon name="arrow" width="16" height="16" />
          Read left to right. Each column combines what comes before it.
        </span>
        <span>Tap to check things off.</span>
      </div>
      <div className="progress-section no-print">
        <div className="progress-heading">
          <span>
            {checked.length === total
              ? "All done. Enjoy every bite!"
              : checked.length
                ? "A little closer to something delicious."
                : "Ready to make something good?"}
          </span>
          <button
            className="text-button"
            onClick={() => updateChecked([])}
            disabled={!checked.length}
          >
            Reset progress
          </button>
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-label="Recipe progress"
          aria-valuenow={checked.length}
          aria-valuemin={0}
          aria-valuemax={total}
        >
          <div style={{ width: `${(checked.length / total) * 100}%` }} />
        </div>
        <div className="progress-caption">
          {checked.length} of {total} checked off
          <span>Progress is saved on this device.</span>
        </div>
      </div>
      <div className="recipe-source">
        <span className="eyebrow">FROM THE ORIGINAL KITCHEN</span>
        <p>
          Recipe by{" "}
          <a href={recipe.source} target="_blank" rel="noreferrer">
            {recipe.author} ↗
          </a>
        </p>
      </div>
      <div
        role="status"
        className={`toast no-print ${message ? "visible" : ""}`}
      >
        {message}
      </div>
    </article>
  );
}
