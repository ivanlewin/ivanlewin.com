// The 98th Academy Awards (March 2026): 24 categories and their nominees. Share links encode each
// pick as the nominee's position in its list (picks.ts), so never reorder or remove anything.

export type Category = { id: string; name: { en: string; es: string }; nominees: string[] };

export const CATEGORIES: Category[] = [
  {
    id: "best-picture",
    name: { en: "Best Picture", es: "Mejor película" },
    nominees: [
      "Bugonia",
      "Frankenstein",
      "F1",
      "Hamnet",
      "Marty Supreme",
      "One Battle After Another",
      "The Secret Agent",
      "Sentimental Value",
      "Sinners",
      "Train Dreams",
    ],
  },
  {
    id: "best-actor",
    name: { en: "Best Actor", es: "Mejor actor" },
    nominees: [
      "Timothée Chalamet - Marty Supreme",
      "Leonardo DiCaprio - One Battle After Another",
      "Ethan Hawke - Blue Moon",
      "Michael B Jordan - Sinners",
      "Wagner Moura - The Secret Agent",
    ],
  },
  {
    id: "best-actress",
    name: { en: "Best Actress", es: "Mejor actriz" },
    nominees: [
      "Jessie Buckley - Hamnet",
      "Rose Byrne - If I Had Legs I'd Kick You",
      "Kate Hudson - Song Sung Blue",
      "Renate Reinsve - Sentimental Value",
      "Emma Stone - Bugonia",
    ],
  },
  {
    id: "best-supporting-actress",
    name: { en: "Best Supporting Actress", es: "Mejor actriz de reparto" },
    nominees: [
      "Elle Fanning - Sentimental Value",
      "Inga Ibsdotter Lilleaas - Sentimental Value",
      "Amy Madigan - Weapons",
      "Wunmi Mosaku - Sinners",
      "Teyana Taylor - One Battle After Another",
    ],
  },
  {
    id: "best-supporting-actor",
    name: { en: "Best Supporting Actor", es: "Mejor actor de reparto" },
    nominees: [
      "Benicio del Toro - One Battle After Another",
      "Jacob Elordi - Frankenstein",
      "Delroy Lindo - Sinners",
      "Sean Penn - One Battle After Another",
      "Stellan Skarsgård - Sentimental Value",
    ],
  },
  {
    id: "best-director",
    name: { en: "Best Director", es: "Mejor dirección" },
    nominees: [
      "Paul Thomas Anderson - One Battle After Another",
      "Ryan Coogler - Sinners",
      "Josh Safdie - Marty Supreme",
      "Joachim Trier - Sentimental Value",
      "Chloé Zhao - Hamnet",
    ],
  },
  {
    id: "best-adapted-screenplay",
    name: { en: "Best Adapted Screenplay", es: "Mejor guion adaptado" },
    nominees: ["Bugonia", "Frankenstein", "Hamnet", "One Battle After Another", "Train Dreams"],
  },
  {
    id: "best-original-screenplay",
    name: { en: "Best Original Screenplay", es: "Mejor guion original" },
    nominees: [
      "Blue Moon",
      "It Was Just an Accident",
      "Marty Supreme",
      "Sentimental Value",
      "Sinners",
    ],
  },
  {
    id: "best-original-song",
    name: { en: "Best Original Song", es: "Mejor canción original" },
    nominees: [
      "Dear Me - Diane Warren: Relentless",
      "Golden - KPop Demon Hunters",
      "I Lied to You - Sinners",
      "Sweet Dreams of Joy - Viva Verdi!",
      "Train Dreams - Train Dreams",
    ],
  },
  {
    id: "best-original-score",
    name: { en: "Best Original Score", es: "Mejor banda sonora original" },
    nominees: ["Bugonia", "Frankenstein", "Hamnet", "One Battle After Another", "Sinners"],
  },
  {
    id: "best-international-feature",
    name: { en: "Best International Feature", es: "Mejor película internacional" },
    nominees: [
      "It Was Just an Accident",
      "Sentimental Value",
      "Sirât",
      "The Secret Agent",
      "The Voice of Hind Rajab",
    ],
  },
  {
    id: "best-animated-feature",
    name: { en: "Best Animated Feature", es: "Mejor película animada" },
    nominees: [
      "Arco",
      "Elio",
      "KPop Demon Hunters",
      "Little Amélie or the Character of Rain",
      "Zootopia 2",
    ],
  },
  {
    id: "best-documentary-feature",
    name: { en: "Best Documentary Feature", es: "Mejor documental" },
    nominees: [
      "Come See Me in the Good Light",
      "Cutting Through the Rocks",
      "Mr. Nobody Against Putin",
      "The Alabama Solution",
      "The Perfect Neighbor",
    ],
  },
  {
    id: "best-costume-design",
    name: { en: "Best Costume Design", es: "Mejor diseño de vestuario" },
    nominees: ["Avatar: Fire and Ash", "Frankenstein", "Hamnet", "Marty Supreme", "Sinners"],
  },
  {
    id: "best-makeup-hairstyling",
    name: { en: "Best Make-up and Hairstyling", es: "Mejor maquillaje y peluquería" },
    nominees: ["Frankenstein", "Kokuho", "Sinners", "The Smashing Machine", "The Ugly Stepsister"],
  },
  {
    id: "best-production-design",
    name: { en: "Best Production Design", es: "Mejor diseño de producción" },
    nominees: ["Frankenstein", "Hamnet", "Marty Supreme", "One Battle After Another", "Sinners"],
  },
  {
    id: "best-sound",
    name: { en: "Best Sound", es: "Mejor sonido" },
    nominees: ["Frankenstein", "F1", "One Battle After Another", "Sinners", "Sirât"],
  },
  {
    id: "best-film-editing",
    name: { en: "Best Film Editing", es: "Mejor montaje" },
    nominees: ["F1", "Marty Supreme", "One Battle After Another", "Sentimental Value", "Sinners"],
  },
  {
    id: "best-cinematography",
    name: { en: "Best Cinematography", es: "Mejor fotografía" },
    nominees: [
      "Frankenstein",
      "Marty Supreme",
      "One Battle After Another",
      "Sinners",
      "Train Dreams",
    ],
  },
  {
    id: "best-visual-effects",
    name: { en: "Best Visual Effects", es: "Mejores efectos visuales" },
    nominees: ["Avatar: Fire and Ash", "F1", "Jurassic World Rebirth", "Sinners", "The Lost Bus"],
  },
  {
    id: "best-live-action-short",
    name: { en: "Best Live Action Short", es: "Mejor cortometraje" },
    nominees: [
      "A Friend of Dorothy",
      "Butcher's Stain",
      "Jane Austen's Period Drama",
      "The Singers",
      "Two People Exchanging Saliva",
    ],
  },
  {
    id: "best-animated-short",
    name: { en: "Best Animated Short", es: "Mejor cortometraje animado" },
    nominees: [
      "Butterfly",
      "Forevergreen",
      "Retirement Plan",
      "The Girl Who Cried Pearls",
      "The Three Sisters",
    ],
  },
  {
    id: "best-documentary-short",
    name: { en: "Best Documentary Short", es: "Mejor cortometraje documental" },
    nominees: [
      "All the Empty Rooms",
      "Armed Only with a Camera: The Life and Death of Brent Renaud",
      "Children No More: Were and Are Gone",
      "The Devil Is Busy",
      "Perfectly a Strangeness",
    ],
  },
  {
    id: "best-casting",
    name: { en: "Best Casting", es: "Mejor casting" },
    nominees: [
      "Hamnet",
      "Marty Supreme",
      "One Battle After Another",
      "Sinners",
      "The Secret Agent",
    ],
  },
];
