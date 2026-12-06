// ─────────────────────────────────────────────────────────────
//  EDIT THIS FILE — everything personal lives here.
//  Swap names, dates, photos, words and songs. No other file
//  needs to change.
// ─────────────────────────────────────────────────────────────

/** Build an Unsplash URL. You can also pass a local path like "/images/us.jpg". */
export const photo = (id: string, w = 1200, h?: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${
    h ? `&h=${h}` : ""
  }&q=80`;

export type TimelineItem = {
  date: string;
  title: string;
  text: string;
  image?: string;
};

export type ReasonIcon =
  | "heart"
  | "sparkles"
  | "coffee"
  | "music"
  | "sun"
  | "moon"
  | "home"
  | "laugh"
  | "star"
  | "compass";

export type Reason = {
  icon: ReasonIcon;
  title: string;
  text: string;
};

export type Song = {
  title: string;
  artist: string;
  url: string;
};

export const content = {
  // Optional passphrase gate. NOTE: this is client-side only — it keeps a
  // casual visitor out, but it is not real security.
  privacy: {
    enabled: false,
    passphrase: "GargiLuvAtul",
    hint: "the secret word",
  },

  couple: {
    you: "Atul",
    them: "Gargi",
    togetherSince: "2026-03-11T00:00:00.000Z",
    place: "wherever you are tonight",
  },

  hero: {
    eyebrow: "for the love of my life",
    title: "Of all the places I could be, I'd still choose beside you.",
    subtitle: "A little corner of the internet, just for us.",
    image: "https://drive.google.com/u/1/drive-viewer/AKGpihZdM5FBjzWFnuzk0Bzxv0RlLiH-g9zergSTvyM0uHOmmaCSYHjsaXb9OyG2RI0dmizJ7pug2AHrhGjyPuzfuveMvK_bEGudwQ=s1600-rw-v1?auditContext=forDisplay",
    imageAlt: "The two of us",
    imageNote: "us, being us",
  },

  timeline: [
    {
      date: "2022-02-14T19:00:00",
      title: "The day it started",
      text: "A first hello that somehow turned into hours. I remember looking at the time and not believing how quickly it had gone.",
      image: photo("1516589178581-6cd7833ae3b2", 1100, 830),
    },
    {
      date: "2022-06-11T10:00:00",
      title: "Our first little escape",
      text: "A whole day with nowhere to be but together. We came home tired, sunburnt, and happier than we had any right to be.",
      image: photo("1518199266791-5375a83190b7", 1100, 830),
    },
    {
      date: "2023-02-14T19:30:00",
      title: "One year, countless memories",
      text: "Dinner, a long walk, and the same conversation we always have — about how lucky we got, and how neither of us saw it coming.",
      image: photo("1529333166437-7750a6dd5a70", 1100, 830),
    },
    {
      date: "2025-12-31T20:00:00",
      title: "Ringing in the new year",
      text: "City lights, cold hands, one umbrella for two. Everything felt possible at midnight, and it still does.",
      image: photo("1477959858617-67f85cf4f1df", 1100, 830),
    },
    {
      date: "2026-02-14T19:00:00",
      title: "Still choosing you",
      text: "Same hands, same laugh, same home. Loving you only ever got easier — even on the days it took effort.",
      image: photo("1494774157365-9e04c6720e47", 1100, 830),
    },
  ] as TimelineItem[],

  gallery: [
    {
      image: photo("1518199266791-5375a83190b7", 900, 1200),
      caption: "my favourite view",
    },
    {
      image: photo("1494774157365-9e04c6720e47", 900, 1200),
      caption: "somewhere, together",
    },
    {
      image: photo("1529333166437-7750a6dd5a70", 900, 1200),
      caption: "the long way home",
    },
    {
      image: photo("1511285560929-80b456fea0bc", 900, 1200),
      caption: "if forever is a place",
    },
    {
      image: photo("1495474472287-4d71bcdd2085", 900, 1200),
      caption: "coffee, and you",
    },
    {
      image: photo("1477959858617-67f85cf4f1df", 900, 1200),
      caption: "our city at night",
    },
  ],

  letter: {
    salutation: "My dearest,",
    paragraphs: [
      "I am not always good at saying big things out loud, so I wanted to create a little space to say them properly. Maybe we haven't met yet, and we don't have photographs together or memories of days spent side by side, but that doesn't make what I feel any less real.",
      "Thank you for the little things, the random conversations, the unexpected smiles, the messages that make an ordinary day feel special, and the way you somehow make me feel close even from miles away. Thank you for being patient with me, for making me laugh without even trying, and for making me feel cared for in ways you might not even realise.",
      "I don't know exactly what the future holds for us, or when all these little moments will turn into real life memories. But I do know that I look forward to the day when distance becomes just a story we tell. Until then, I want to keep choosing you, keep learning about you, and keep finding little ways to make you feel loved. Because even before we've met, you've become someone truly special to me.",
    ],
    signoff: "Always, yours",
    ps: "P.S. You are still my favourite person on the internet.",
  },

  reasons: [
    {
      icon: "heart",
      title: "Your heart",
      text: "You care about people in a way that makes the whole world softer. Even from miles away, I feel that kindness every day.",
    },
    {
      icon: "laugh",
      title: "Your laugh",
      text: "It is genuinely my favourite sound. Even through a screen, you have a way of making me smile without trying.",
    },
    {
      icon: "coffee",
      title: "Slow mornings",
      text: "Those sleepy good morning messages, little updates, and conversations before the day gets busy. I wish I could share every morning with you.",
    },
    {
      icon: "music",
      title: "Your taste",
      text: "You found songs I did not know I needed, and now whenever they play, you are the first person who comes to mind.",
    },
    {
      icon: "sun",
      title: "Your light",
      text: "You make even the most ordinary days feel special. Somehow, a simple message from you can make everything a little brighter.",
    },
    {
      icon: "home",
      title: "Feeling close",
      text: "Even with all these miles between us, you make me feel closer than people who are right beside me. That's something truly special.",
    },
  ] as Reason[],

  countdown: {
    target: "2027-02-14T00:00:00",
    label: "until our next anniversary",
    note: "and I am counting every single day.",
  },

  playlist: [
    {
      title: "Until I Found You",
      artist: "Stephen Sanchez",
      url: "https://open.spotify.com/search/Until%20I%20Found%20You",
    },
    {
      title: "Perfect",
      artist: "Ed Sheeran",
      url: "https://open.spotify.com/search/Perfect%20Ed%20Sheeran",
    },
    {
      title: "Lover",
      artist: "Taylor Swift",
      url: "https://open.spotify.com/search/Lover%20Taylor%20Swift",
    },
    {
      title: "Kiss Me",
      artist: "Sixpence None The Richer",
      url: "https://open.spotify.com/search/Kiss%20Me%20Sixpence",
    },
  ] as Song[],

  extras: {
    scratch: {
      cover: "scratch here",
      message:
        "If I were given a thousand lifetimes and a million different worlds, I would still find my way to you. No matter the distance, the time, or how many times fate made us start over, my heart would keep searching for yours. And even if I had to fall in love with you all over again in every lifetime, I would choose you, every single time. Because in a universe full of endless possibilities, you will always be my favourite one.",
    },
    wheel: {
      title: "No plans? Let the wheel decide.",
      items: [
        "Virtual movie night",
        "Cuddle session (even from afar)",
        "Ordering food together",
        "Late-night video calls",
        "Watching the sunset together",
        "Surprise food delivery",
      ],
    },
  },

  footer: {
    line: "Whatever we do, wherever we end up — I am glad it is with you.",
    note: "made with ❤️ by Atul Chourasiya",
  },
};
