// The winners, announced on March 15, 2026. A category can have two winners in a tie.
export const WINNERS: Record<string, string | string[]> = {
  "best-picture": "One Battle After Another",
  "best-actress": "Jessie Buckley - Hamnet",
  "best-actor": "Michael B Jordan - Sinners",
  "best-supporting-actress": "Amy Madigan - Weapons",
  "best-supporting-actor": "Sean Penn - One Battle After Another",
  "best-director": "Paul Thomas Anderson - One Battle After Another",
  "best-animated-feature": "KPop Demon Hunters",
  "best-international-feature": "Sentimental Value",
  "best-documentary-feature": "Mr. Nobody Against Putin",
  "best-original-screenplay": "Sinners",
  "best-adapted-screenplay": "One Battle After Another",
  "best-original-song": "Golden - KPop Demon Hunters",
  "best-original-score": "Sinners",
  "best-cinematography": "Sinners",
  "best-film-editing": "One Battle After Another",
  "best-sound": "F1",
  "best-visual-effects": "Avatar: Fire and Ash",
  "best-production-design": "Frankenstein",
  "best-casting": "One Battle After Another",
  "best-makeup-hairstyling": "Frankenstein",
  "best-costume-design": "Frankenstein",
  "best-animated-short": "The Girl Who Cried Pearls",
  "best-live-action-short": ["The Singers", "Two People Exchanging Saliva"],
  "best-documentary-short": "All the Empty Rooms",
};

export function isWinner(categoryId: string, nominee: string | undefined): boolean {
  if (nominee === undefined) return false;
  const winner = WINNERS[categoryId];
  return Array.isArray(winner) ? winner.includes(nominee) : winner === nominee;
}
