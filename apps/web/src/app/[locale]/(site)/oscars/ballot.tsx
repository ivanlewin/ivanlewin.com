"use client";

import { useMessages } from "@/i18n/client";
import { format } from "@/i18n/format";
import { Button } from "@ivanlewin/ui/button";
import { RotateCcw } from "@ivanlewin/ui/icons";

import { BallotHeader } from "./ballot-header";
import { CategoryCard } from "./category-card";
import { CATEGORIES } from "./nominees";
import { score, type Picks } from "./picks";
import { SharePanel } from "./share-panel";
import { usePicks } from "./use-picks";

/** One person's ballot: the score, the progress, the share link, then one card per category. */
export function Ballot({ name, initial }: { name: string; initial: Picks }) {
  const text = useMessages().oscars;
  const { picks, failed, pick, clear, clearAll } = usePicks(name, initial);
  const filled = Object.keys(picks).length;
  const result = score(picks);

  return (
    <div className="flex flex-col gap-6">
      <BallotHeader name={name} />
      {failed ? (
        <p role="alert" className="text-sm text-destructive">
          {text.saveFailed}
        </p>
      ) : null}
      {result.picked > 0 ? (
        <dl className="grid grid-cols-3 gap-3 text-center">
          <Stat label={text.correct} value={result.correct} className="text-success" />
          <Stat label={text.wrong} value={result.wrong} className="text-destructive" />
          <Stat
            label={text.score}
            value={`${Math.round((result.correct / result.picked) * 100)}%`}
          />
        </dl>
      ) : (
        <p className="text-sm text-muted-foreground">{text.noPicks}</p>
      )}

      <div className="flex items-center gap-4">
        <label className="flex flex-1 flex-col gap-2 text-sm text-muted-foreground">
          {format(text.picked, { count: filled, total: CATEGORIES.length })}
          <progress
            value={filled}
            max={CATEGORIES.length}
            className="h-1.5 w-full appearance-none overflow-hidden rounded-full bg-muted [&::-moz-progress-bar]:bg-foreground [&::-webkit-progress-bar]:bg-muted [&::-webkit-progress-value]:bg-foreground"
          />
        </label>
        {filled > 0 ? (
          <Button variant="muted" size="sm" onClick={clearAll}>
            <RotateCcw />
            {text.reset}
          </Button>
        ) : null}
      </div>

      {filled > 0 ? <SharePanel name={name} picks={picks} /> : null}

      <div className="flex flex-col gap-4">
        {CATEGORIES.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
            pick={picks[category.id]}
            onPick={(nominee) => pick(category.id, nominee)}
            onClear={() => clear(category.id)}
          />
        ))}
      </div>
    </div>
  );
}

function Stat({
  label,
  value,
  className = "",
}: {
  label: string;
  value: number | string;
  className?: string;
}) {
  return (
    <div className="flex flex-col-reverse gap-1 rounded-xl p-4 surface-tile">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className={`text-3xl font-semibold tabular-nums ${className}`}>{value}</dd>
    </div>
  );
}
