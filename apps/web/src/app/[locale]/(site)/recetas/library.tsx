"use client";

import { useState } from "react";

import { useMessages } from "@/i18n/client";
import { format } from "@/i18n/format";
import { LocaleLink } from "@/i18n/link";
import { Button } from "@ivanlewin/ui/button";
import { ArrowRight, Search, X } from "@ivanlewin/ui/icons";
import { Input } from "@ivanlewin/ui/input";
import { SegmentedControl } from "@ivanlewin/ui/segmented-control";

import { RecipeTable } from "./recipe-table";
import type { Recipe } from "./types";

type Category = "all" | Recipe["category"];

export function Library({ recipes }: { recipes: Recipe[] }) {
  const t = useMessages().recetas;
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("all");
  const words = query.toLowerCase().trim();
  const shown = recipes.filter(
    (recipe) =>
      (category === "all" || recipe.category === category) &&
      [recipe.title, recipe.summary, ...recipe.tags, ...recipe.ingredients.map((i) => i.name)]
        .join(" ")
        .toLowerCase()
        .includes(words),
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SegmentedControl
          aria-label={t.filter}
          value={category}
          onValueChange={setCategory}
          options={(["all", "Sweet", "Savory"] as const).map((value) => ({
            value,
            label: t.categories[value],
          }))}
        />
        <div className="relative sm:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t.search}
            aria-label={t.search}
            className="ps-9 pe-9 [&::-webkit-search-cancel-button]:hidden"
          />
          {query ? (
            <Button
              variant="muted"
              size="icon-sm"
              aria-label={t.clearSearch}
              onClick={() => setQuery("")}
              className="absolute top-1/2 right-0.5 size-8 -translate-y-1/2"
            >
              <X />
            </Button>
          ) : null}
        </div>
      </div>

      <p aria-live="polite" className="text-sm text-muted-foreground tabular-nums">
        {format(shown.length === 1 ? t.count.one : t.count.other, { count: shown.length })}
      </p>

      {shown.length > 0 ? (
        <ul className="grid gap-4 sm:grid-cols-2">
          {shown.map((recipe) => (
            <li key={recipe.id}>
              {/* The whole card is the link: the hit area is as large as possible. */}
              <LocaleLink
                href={`/recetas/${recipe.id}`}
                className="group flex h-full flex-col overflow-hidden rounded-xl surface-tile transition-colors duration-hover hover:bg-muted focus-ring"
              >
                <div
                  aria-hidden
                  inert
                  className="h-44 overflow-hidden border-b border-border bg-background px-5 pt-5"
                >
                  <div className="flex flex-col gap-2 rounded-t-md bg-card p-3 shadow-[0_0_0_1px_var(--hairline)]">
                    <span className="truncate text-[8px] font-semibold">{recipe.title}</span>
                    <div className="border-t border-l border-border">
                      <RecipeTable recipe={recipe} size="mini" />
                    </div>
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-1.5 p-5">
                  <p className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>{t.categories[recipe.category]}</span>
                    <span aria-hidden>·</span>
                    <span>{recipe.yieldNote ?? `${recipe.servings} ${recipe.yieldUnit}`}</span>
                  </p>
                  <h2 className="font-medium">{recipe.title}</h2>
                  <p className="text-sm text-pretty text-muted-foreground">{recipe.summary}</p>
                  <p className="mt-auto flex items-center justify-between gap-2 pt-3 text-sm text-muted-foreground tabular-nums">
                    {format(t.size, {
                      ingredients: recipe.ingredients.length,
                      steps: recipe.steps.length,
                    })}
                    <ArrowRight className="size-4 shrink-0 transition-colors duration-hover group-hover:text-foreground" />
                  </p>
                </div>
              </LocaleLink>
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-border px-6 py-14 text-center">
          <Search className="size-6 text-muted-foreground" />
          <h2 className="font-medium">{t.empty.title}</h2>
          <p className="text-sm text-muted-foreground">{t.empty.body}</p>
          <Button
            variant="secondary"
            className="mt-2"
            onClick={() => {
              setQuery("");
              setCategory("all");
            }}
          >
            {t.empty.reset}
          </Button>
        </div>
      )}
    </div>
  );
}
