import { useId } from "react";

import { useLocale, useMessages } from "@/i18n/client";
import { format } from "@/i18n/format";
import { Button } from "@ivanlewin/ui/button";
import { Check, Trophy, X } from "@ivanlewin/ui/icons";
import { RadioGroup, RadioGroupItem } from "@ivanlewin/ui/radio-group";

import type { Category } from "./nominees";
import { WINNERS, isWinner } from "./winners";

/** One category: its nominees as radios, the winner marked, and whether your pick was right. */
export function CategoryCard({
  category,
  pick,
  onPick,
  onClear,
}: {
  category: Category;
  pick: string | undefined;
  onPick: (nominee: string) => void;
  onClear: () => void;
}) {
  const text = useMessages().oscars;
  const name = category.name[useLocale()];
  const titleId = useId();
  const announced = WINNERS[category.id] !== undefined;

  return (
    <article className="flex flex-col gap-3 rounded-xl p-5 surface-tile">
      <header className="flex min-h-8 items-center justify-between gap-3">
        <h2 id={titleId} className="font-medium text-balance">
          {name}
        </h2>
        <div className="flex items-center gap-1">
          {pick !== undefined && announced ? <Verdict right={isWinner(category.id, pick)} /> : null}
          {pick === undefined ? null : (
            <Button
              variant="muted"
              size="icon-sm"
              aria-label={format(text.clear, { category: name })}
              title={format(text.clear, { category: name })}
              onClick={onClear}
            >
              <X />
            </Button>
          )}
        </div>
      </header>
      <RadioGroup<string | null>
        aria-labelledby={titleId}
        value={pick ?? null}
        onValueChange={(value) => {
          if (value !== null) onPick(value);
        }}
        className="flex-col items-stretch gap-0.5"
      >
        {category.nominees.map((nominee) => (
          <label
            key={nominee}
            className="flex min-h-10 cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors duration-hover select-none hover:bg-muted has-data-checked:bg-muted"
          >
            <RadioGroupItem value={nominee} />
            <span className="flex-1 text-pretty">{nominee}</span>
            {isWinner(category.id, nominee) ? (
              <span className="flex items-center gap-1 text-xs font-medium text-success">
                <Trophy className="size-4" />
                {text.winner}
              </span>
            ) : null}
          </label>
        ))}
      </RadioGroup>
    </article>
  );
}

function Verdict({ right }: { right: boolean }) {
  const text = useMessages().oscars;
  return (
    <span
      className={`flex items-center gap-1 text-xs font-medium ${right ? "text-success" : "text-destructive"}`}
    >
      {right ? <Check className="size-3.5" /> : <X className="size-3.5" />}
      {right ? text.correct : text.wrong}
    </span>
  );
}
