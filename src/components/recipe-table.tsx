import type { CSSProperties } from "react";
import type { Recipe } from "@/lib/types";
import { ingredientAmount } from "@/lib/recipe-utils";

type Props = {
  recipe: Recipe;
  scale?: number;
  units?: "metric" | "cups";
  miniature?: boolean;
  checked?: string[];
  onToggle?: (key: string) => void;
};

export function RecipeTable({
  recipe,
  scale = 1,
  units = "metric",
  miniature = false,
  checked = [],
  onToggle,
}: Props) {
  const columns = Math.max(...recipe.steps.map((step) => step.column)) + 1;
  function cellContent(key: string, content: React.ReactNode, label: string) {
    return onToggle ? (
      <button
        className="table-toggle"
        aria-pressed={checked.includes(key)}
        aria-label={`${label} — ${checked.includes(key) ? "completed" : "mark complete"}`}
        onClick={() => onToggle(key)}
      >
        {content}
        <span className="cell-check" aria-hidden="true">
          {checked.includes(key) ? "✓" : "+"}
        </span>
      </button>
    ) : (
      content
    );
  }
  return (
    <table className={`recipe-table ${miniature ? "miniature" : ""}`}>
      {!miniature ? (
        <caption className="sr-only">
          {recipe.title}: ingredients in rows, preparation steps from left to
          right. Tap an ingredient or step to mark it complete.
        </caption>
      ) : null}
      <colgroup>
        <col className="ingredient-column" />
        {Array.from({ length: columns }, (_, i) => (
          <col key={i} />
        ))}
      </colgroup>
      <tbody>
        {recipe.prep.map((prep, index) => (
          <tr key={`prep-${index}`}>
            <td
              colSpan={columns + 1}
              className={`prep-cell ${checked.includes(`p${index}`) ? "completed" : ""}`}
            >
              {cellContent(
                `p${index}`,
                <>
                  <span className="prep-label">prep</span>
                  <span>{prep}</span>
                </>,
                prep,
              )}
            </td>
          </tr>
        ))}
        {recipe.ingredients.map((ingredient, row) => (
          <tr key={row}>
            <th
              scope="row"
              className={`ingredient-cell ${checked.includes(`i${row}`) ? "completed" : ""}`}
            >
              {cellContent(
                `i${row}`,
                <>
                  <strong>{ingredientAmount(ingredient, scale, units)}</strong>{" "}
                  {ingredient.name}
                </>,
                ingredient.name,
              )}
            </th>
            {Array.from({ length: columns }, (_, column) => {
              const stepIndex = recipe.steps.findIndex(
                (step) => step.column === column && step.start === row,
              );
              if (stepIndex >= 0) {
                const step = recipe.steps[stepIndex];
                return (
                  <td
                    key={column}
                    rowSpan={step.end - step.start + 1}
                    className={`step-cell ${checked.includes(`s${stepIndex}`) ? "completed" : ""}`}
                    style={{ "--tint": `${9 + column * 4}%` } as CSSProperties}
                  >
                    {cellContent(
                      `s${stepIndex}`,
                      <span>{step.label}</span>,
                      step.label,
                    )}
                  </td>
                );
              }
              if (
                recipe.steps.some(
                  (step) =>
                    step.column === column &&
                    row > step.start &&
                    row <= step.end,
                )
              )
                return null;
              const hasStep = (index: number) =>
                recipe.steps.some(
                  (step) =>
                    step.column === column &&
                    index >= step.start &&
                    index <= step.end,
                );
              if (row > 0 && !hasStep(row - 1)) return null;
              let blankEnd = row;
              while (
                blankEnd + 1 < recipe.ingredients.length &&
                !hasStep(blankEnd + 1)
              )
                blankEnd++;
              return (
                <td
                  className="blank-cell"
                  rowSpan={blankEnd - row + 1}
                  key={column}
                  aria-hidden="true"
                />
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
