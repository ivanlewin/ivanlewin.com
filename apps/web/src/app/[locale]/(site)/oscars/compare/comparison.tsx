"use client";

import { useSearchParams } from "next/navigation";

import { useLocale, useMessages } from "@/i18n/client";
import { format } from "@/i18n/format";
import { Trophy } from "@ivanlewin/ui/icons";

import { CATEGORIES } from "../nominees";
import { decodePicks, score } from "../picks";
import { isWinner } from "../winners";
import { NoBallot, OpenLink } from "./open-link";
import { useMyPicks } from "./use-my-picks";

const TAG = "rounded-md border border-border px-1.5 py-0.5 text-xs";

/**
 * Your picks next to a friend's, from their share link (?name=…&votes=…). "You" are the last
 * ballot opened in this browser; its picks come from the database.
 */
export function Comparison() {
  const text = useMessages().oscars;
  const locale = useLocale();
  const params = useSearchParams();
  const myPicks = useMyPicks();
  const theirs = decodePicks(params.get("votes") ?? "");
  const friend = (params.get("name") ?? "").trim().slice(0, 40) || text.friend;

  if (!theirs) return <OpenLink />;
  if (myPicks === "none") return <NoBallot />;
  // Until your picks load.
  if (myPicks === null) return null;
  const picks = myPicks;

  const mine = score(picks);
  const their = score(theirs);
  const same = CATEGORIES.filter(
    (category) => picks[category.id] !== undefined && picks[category.id] === theirs[category.id],
  ).length;

  return (
    <div className="flex flex-col gap-6">
      <dl className="grid grid-cols-2 gap-3 text-center">
        {[
          { label: text.compare.you, result: mine },
          { label: friend, result: their },
        ].map(({ label, result }) => (
          <div key={label} className="flex flex-col items-center gap-1 rounded-xl p-4 surface-tile">
            <dt className="text-sm font-medium">{label}</dt>
            <dd className="text-3xl font-semibold tabular-nums">{result.correct}</dd>
            <dd className="text-sm text-muted-foreground">
              {format(text.compare.right, { total: result.picked })}
            </dd>
          </div>
        ))}
      </dl>
      <p className="text-sm text-muted-foreground">
        {format(text.compare.same, { count: same, name: friend, total: CATEGORIES.length })}
      </p>

      <div className="flex flex-col gap-4">
        {CATEGORIES.map((category) => (
          <article key={category.id} className="flex flex-col gap-3 rounded-xl p-5 surface-tile">
            <h2 className="font-medium text-balance">{category.name[locale]}</h2>
            <ul className="flex flex-col gap-0.5">
              {category.nominees.map((nominee) => {
                const winner = isWinner(category.id, nominee);
                const yours = picks[category.id] === nominee;
                const theirPick = theirs[category.id] === nominee;
                return (
                  <li
                    key={nominee}
                    className={`flex min-h-10 items-center gap-2 rounded-lg px-3 py-2 text-sm ${yours || theirPick ? "bg-muted" : "text-muted-foreground"}`}
                  >
                    <span className="flex-1 text-pretty">{nominee}</span>
                    {yours ? <span className={TAG}>{text.compare.you}</span> : null}
                    {theirPick ? <span className={TAG}>{friend}</span> : null}
                    {winner ? (
                      <Trophy className="size-4 text-success" aria-label={text.winner} />
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
