import { CATEGORIES } from "./nominees";
import { WINNERS, isWinner } from "./winners";

/** A pick per category id: the nominee's name. */
export type Picks = Record<string, string>;

/**
 * A share link's `votes`: one character per category, in order: the nominee's position in base
 * 36, or "-" for no pick. The same format as the old oscars.ivanlewin.com, so its links still work.
 */
export function encodePicks(picks: Picks): string {
  return CATEGORIES.map((category) => {
    const index = category.nominees.indexOf(picks[category.id] ?? "");
    return index === -1 ? "-" : index.toString(36);
  }).join("");
}

export function decodePicks(encoded: string): Picks | null {
  if (encoded.length !== CATEGORIES.length) return null;
  const picks: Picks = {};
  CATEGORIES.forEach((category, position) => {
    const nominee = category.nominees[Number.parseInt(encoded[position] ?? "-", 36)];
    if (nominee !== undefined) picks[category.id] = nominee;
  });
  return picks;
}

/** Only known categories and nominees: stored data may come from an older ballot. */
export function cleanPicks(value: unknown): Picks {
  if (typeof value !== "object" || value === null) return {};
  const picks: Picks = {};
  for (const category of CATEGORIES) {
    const nominee = (value as Record<string, unknown>)[category.id];
    if (typeof nominee === "string" && category.nominees.includes(nominee)) {
      picks[category.id] = nominee;
    }
  }
  return picks;
}

/** Right and wrong picks among the categories with a winner. */
export function score(picks: Picks) {
  let correct = 0;
  let wrong = 0;
  for (const category of CATEGORIES) {
    const pick = picks[category.id];
    if (pick === undefined || WINNERS[category.id] === undefined) continue;
    if (isWinner(category.id, pick)) correct += 1;
    else wrong += 1;
  }
  return { correct, wrong, picked: correct + wrong };
}
