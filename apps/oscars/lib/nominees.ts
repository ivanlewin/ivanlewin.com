export interface Category {
  id: string
  name: string
  nominees: string[]
}

export const categories: Category[] = [
  {
    id: "best-picture",
    name: "Best Picture",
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
      "Train Dreams"
    ]
  },
  {
    id: "best-actor",
    name: "Best Actor",
    nominees: [
      "Timothée Chalamet - Marty Supreme",
      "Leonardo DiCaprio - One Battle After Another",
      "Ethan Hawke - Blue Moon",
      "Michael B Jordan - Sinners",
      "Wagner Moura - The Secret Agent"
    ]
  },
  {
    id: "best-actress",
    name: "Best Actress",
    nominees: [
      "Jessie Buckley - Hamnet",
      "Rose Byrne - If I Had Legs I'd Kick You",
      "Kate Hudson - Song Sung Blue",
      "Renate Reinsve - Sentimental Value",
      "Emma Stone - Bugonia"
    ]
  },
  {
    id: "best-supporting-actress",
    name: "Best Supporting Actress",
    nominees: [
      "Elle Fanning - Sentimental Value",
      "Inga Ibsdotter Lilleaas - Sentimental Value",
      "Amy Madigan - Weapons",
      "Wunmi Mosaku - Sinners",
      "Teyana Taylor - One Battle After Another"
    ]
  },
  {
    id: "best-supporting-actor",
    name: "Best Supporting Actor",
    nominees: [
      "Benicio del Toro - One Battle After Another",
      "Jacob Elordi - Frankenstein",
      "Delroy Lindo - Sinners",
      "Sean Penn - One Battle After Another",
      "Stellan Skarsgård - Sentimental Value"
    ]
  },
  {
    id: "best-director",
    name: "Best Director",
    nominees: [
      "Paul Thomas Anderson - One Battle After Another",
      "Ryan Coogler - Sinners",
      "Josh Safdie - Marty Supreme",
      "Joachim Trier - Sentimental Value",
      "Chloé Zhao - Hamnet"
    ]
  },
  {
    id: "best-adapted-screenplay",
    name: "Best Adapted Screenplay",
    nominees: [
      "Bugonia",
      "Frankenstein",
      "Hamnet",
      "One Battle After Another",
      "Train Dreams"
    ]
  },
  {
    id: "best-original-screenplay",
    name: "Best Original Screenplay",
    nominees: [
      "Blue Moon",
      "It Was Just an Accident",
      "Marty Supreme",
      "Sentimental Value",
      "Sinners"
    ]
  },
  {
    id: "best-original-song",
    name: "Best Original Song",
    nominees: [
      "Dear Me - Diane Warren: Relentless",
      "Golden - KPop Demon Hunters",
      "I Lied to You - Sinners",
      "Sweet Dreams of Joy - Viva Verdi!",
      "Train Dreams - Train Dreams"
    ]
  },
  {
    id: "best-original-score",
    name: "Best Original Score",
    nominees: [
      "Bugonia",
      "Frankenstein",
      "Hamnet",
      "One Battle After Another",
      "Sinners"
    ]
  },
  {
    id: "best-international-feature",
    name: "Best International Feature",
    nominees: [
      "It Was Just an Accident",
      "Sentimental Value",
      "Sirât",
      "The Secret Agent",
      "The Voice of Hind Rajab"
    ]
  },
  {
    id: "best-animated-feature",
    name: "Best Animated Feature",
    nominees: [
      "Arco",
      "Elio",
      "KPop Demon Hunters",
      "Little Amélie or the Character of Rain",
      "Zootopia 2"
    ]
  },
  {
    id: "best-documentary-feature",
    name: "Best Documentary Feature",
    nominees: [
      "Come See Me in the Good Light",
      "Cutting Through the Rocks",
      "Mr. Nobody Against Putin",
      "The Alabama Solution",
      "The Perfect Neighbor"
    ]
  },
  {
    id: "best-costume-design",
    name: "Best Costume Design",
    nominees: [
      "Avatar: Fire and Ash",
      "Frankenstein",
      "Hamnet",
      "Marty Supreme",
      "Sinners"
    ]
  },
  {
    id: "best-makeup-hairstyling",
    name: "Best Make-up and Hairstyling",
    nominees: [
      "Frankenstein",
      "Kokuho",
      "Sinners",
      "The Smashing Machine",
      "The Ugly Stepsister"
    ]
  },
  {
    id: "best-production-design",
    name: "Best Production Design",
    nominees: [
      "Frankenstein",
      "Hamnet",
      "Marty Supreme",
      "One Battle After Another",
      "Sinners"
    ]
  },
  {
    id: "best-sound",
    name: "Best Sound",
    nominees: [
      "Frankenstein",
      "F1",
      "One Battle After Another",
      "Sinners",
      "Sirât"
    ]
  },
  {
    id: "best-film-editing",
    name: "Best Film Editing",
    nominees: [
      "F1",
      "Marty Supreme",
      "One Battle After Another",
      "Sentimental Value",
      "Sinners"
    ]
  },
  {
    id: "best-cinematography",
    name: "Best Cinematography",
    nominees: [
      "Frankenstein",
      "Marty Supreme",
      "One Battle After Another",
      "Sinners",
      "Train Dreams"
    ]
  },
  {
    id: "best-visual-effects",
    name: "Best Visual Effects",
    nominees: [
      "Avatar: Fire and Ash",
      "F1",
      "Jurassic World Rebirth",
      "Sinners",
      "The Lost Bus"
    ]
  },
  {
    id: "best-live-action-short",
    name: "Best Live Action Short",
    nominees: [
      "A Friend of Dorothy",
      "Butcher's Stain",
      "Jane Austen's Period Drama",
      "The Singers",
      "Two People Exchanging Saliva"
    ]
  },
  {
    id: "best-animated-short",
    name: "Best Animated Short",
    nominees: [
      "Butterfly",
      "Forevergreen",
      "Retirement Plan",
      "The Girl Who Cried Pearls",
      "The Three Sisters"
    ]
  },
  {
    id: "best-documentary-short",
    name: "Best Documentary Short",
    nominees: [
      "All the Empty Rooms",
      "Armed Only with a Camera: The Life and Death of Brent Renaud",
      "Children No More: Were and Are Gone",
      "The Devil Is Busy",
      "Perfectly a Strangeness"
    ]
  },
  {
    id: "best-casting",
    name: "Best Casting",
    nominees: [
      "Hamnet",
      "Marty Supreme",
      "One Battle After Another",
      "Sinners",
      "The Secret Agent"
    ]
  }
]
