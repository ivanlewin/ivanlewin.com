"use client";

import type { ReactNode } from "react";

import { format } from "@/i18n/format";
import { useMessages } from "@/i18n/client";
import { Check } from "@ivanlewin/ui/icons";
import { cx } from "@ivanlewin/ui/utils";

import { ingredientAmount, type Units } from "./recipe-utils";
import type { Recipe } from "./types";

// A recipe as one table: an ingredient per row, and each step a cell that spans the rows it uses.
// Columns go left to right in the order of work. A step cell gets a deeper grey per column, so the
// eye follows the work across. `mini` is the read-only preview on a library card; `large` is the
// cooking mode.

type Size = "mini" | "default" | "large";

/** No cell checked off: one array, so a default prop stays the same between renders. */
const NONE: string[] = [];

const CELL = "relative border-r border-b border-border p-0";

const PADDING: Record<Size, { prep: string; ingredient: string; step: string }> = {
  mini: { prep: "gap-1.5 px-1.5 py-1", ingredient: "px-1.5 py-1", step: "p-1.5" },
  default: {
    prep: "gap-4 px-4 py-2.5 print:px-2 print:py-1.5",
    ingredient: "min-h-11 py-3 ps-4 pe-7 print:min-h-0 print:px-2 print:py-1.5",
    step: "px-3 py-4 print:p-2",
  },
  large: { prep: "gap-4 px-4 py-3", ingredient: "min-h-13 py-3.5 ps-4 pe-7", step: "px-3 py-4" },
};

export function RecipeTable({
  recipe,
  scale = 1,
  units = "metric",
  size = "default",
  checked = NONE,
  onToggle,
}: {
  recipe: Recipe;
  scale?: number;
  units?: Units;
  size?: Size;
  checked?: string[];
  onToggle?: (key: string) => void;
}) {
  const t = useMessages().recipes;
  const columns = Math.max(...recipe.steps.map((step) => step.column)) + 1;
  const padding = PADDING[size];

  const hasStep = (column: number, row: number) =>
    recipe.steps.some((step) => step.column === column && row >= step.start && row <= step.end);

  /** A cell's content: a toggle that checks it off, or plain text on a preview. */
  function content(key: string, label: string, className: string, children: ReactNode) {
    if (!onToggle) return <div className={className}>{children}</div>;
    const done = checked.includes(key);
    return (
      <button
        type="button"
        aria-pressed={done}
        aria-label={`${label}: ${done ? t.done : t.checkOff}`}
        onClick={() => onToggle(key)}
        className={cx(
          "group/cell w-full cursor-pointer transition-colors duration-hover hover:bg-foreground/4 focus-ring-inset",
          "aria-pressed:text-muted-foreground aria-pressed:line-through print:aria-pressed:text-foreground print:aria-pressed:no-underline",
          className,
        )}
      >
        {children}
        <Check
          className={cx(
            "absolute top-1.5 right-1.5 size-3.5 text-muted-foreground opacity-0 transition-opacity duration-hover group-hover/cell:opacity-100 group-focus-visible/cell:opacity-100 print:hidden",
            done && "text-foreground opacity-100",
          )}
        />
      </button>
    );
  }

  return (
    <table
      className={cx(
        "w-full table-fixed border-separate border-spacing-0 [&_tr:last-child>*]:border-b-0 [&_tr>td:last-child]:border-r-0",
        size === "mini" && "pointer-events-none text-[6px] leading-normal",
        size === "default" && "min-w-[44rem] text-sm lg:min-w-[56rem]",
        size === "large" && "min-w-[52rem] text-base",
        "print:min-w-0 print:text-[10px] print:[print-color-adjust:exact]",
      )}
    >
      {size === "mini" ? null : (
        <caption className="sr-only">{format(t.tableCaption, { title: recipe.title })}</caption>
      )}
      <colgroup>
        <col className={size === "mini" ? "w-[35%]" : "w-44 sm:w-60 print:w-[26%]"} />
        {Array.from({ length: columns }, (_, column) => (
          <col key={column} />
        ))}
      </colgroup>
      <tbody>
        {recipe.prep.map((prep, index) => (
          <tr key={prep}>
            <td colSpan={columns + 1} className={cx(CELL, "bg-card text-left")}>
              {content(
                `p${index}`,
                prep,
                cx("flex items-center text-left", padding.prep),
                <>
                  <span
                    className={cx(
                      "shrink-0 font-mono text-muted-foreground",
                      size === "mini" ? "text-[4px]" : "text-xs",
                    )}
                  >
                    {t.prep}
                  </span>
                  <span>{prep}</span>
                </>,
              )}
            </td>
          </tr>
        ))}
        {recipe.ingredients.map((ingredient, row) => (
          <tr key={ingredient.name}>
            <th
              scope="row"
              className={cx(
                CELL,
                "bg-card text-left font-mono font-normal wrap-anywhere",
                size === "mini"
                  ? "text-[5px]"
                  : "sticky left-0 z-1 text-xs print:static print:text-[8px]",
                size === "large" && "text-sm",
              )}
            >
              {content(
                `i${row}`,
                ingredient.name,
                cx("block text-left", padding.ingredient),
                <>
                  <strong className="font-semibold">
                    {ingredientAmount(ingredient, scale, units)}
                  </strong>{" "}
                  {ingredient.name}
                </>,
              )}
            </th>
            {Array.from({ length: columns }, (_, column) => {
              const stepIndex = recipe.steps.findIndex(
                (step) => step.column === column && step.start === row,
              );
              const step = recipe.steps[stepIndex];
              if (step) {
                return (
                  <td
                    key={column}
                    rowSpan={step.end - step.start + 1}
                    className={cx(CELL, "text-center font-medium wrap-break-word")}
                    style={{
                      background: `color-mix(in oklab, var(--foreground) ${3 + column * 3}%, var(--card))`,
                    }}
                  >
                    {content(
                      `s${stepIndex}`,
                      step.label,
                      cx(
                        "flex items-center justify-center",
                        onToggle && "absolute inset-0",
                        padding.step,
                      ),
                      <span>{step.label}</span>,
                    )}
                  </td>
                );
              }
              // Inside a step that starts on an earlier row: that cell covers this one.
              if (hasStep(column, row)) return null;
              // A run of rows with no step here is one blank cell, drawn on its first row.
              if (row > 0 && !hasStep(column, row - 1)) return null;
              let blankEnd = row;
              while (blankEnd + 1 < recipe.ingredients.length && !hasStep(column, blankEnd + 1)) {
                blankEnd++;
              }
              return (
                <td
                  key={column}
                  rowSpan={blankEnd - row + 1}
                  aria-hidden
                  className={cx(CELL, "bg-card")}
                />
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
