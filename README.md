# For You — a little love page

A single, mobile-first love page inspired by YourLovePage: an envelope intro,
a live "together since" counter, a timeline, a photo gallery, a love letter,
reasons, a countdown, a playlist, a scratch card and a prize wheel.

Built with **React + Vite + TypeScript + Tailwind CSS v4 + Framer Motion**.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # preview the production build
```

## Make it yours

Everything personal lives in **`src/data/love.ts`**. Nothing else needs editing.

- `couple` — names, `togetherSince` date, little place line
- `hero` — headline, subtitle, hero photo
- `timeline` — dates, titles, captions and photos
- `gallery` — photos + captions (click opens a lightbox; arrows/keys work)
- `letter` — salutation, paragraphs, sign-off, P.S.
- `reasons` — the "things I love about you" cards (pick an icon from `ReasonIcon`)
- `countdown` — target date, label, note
- `playlist` — song title, artist and link (Spotify/YouTube/etc.)
- `extras` — scratch-card message and prize-wheel options
- `privacy` — optional passphrase gate (`enabled: false` by default)
- `footer` — closing line

### Photos

The page currently uses Unsplash placeholders (free to use under the Unsplash
license). To use your own photos:

1. Drop them into `public/images/`.
2. Reference them as local paths, e.g. `"/images/us-at-the-beach.jpg"`.

Or point any `photo()` call at a different Unsplash image id.

### AI couple illustration

The hero accepts any image, including a generated illustrated portrait. Drop the
file into `public/images/` and set `hero.image` to its path. (Image generation
was not available in this environment, so the hero ships with a romantic
Unsplash placeholder.)

### Custom URL

Deploy to **Vercel** (or Netlify) — import the repo, build command
`npm run build`, output `dist`. `vercel.json` rewrites unknown paths back to the
SPA so a link like `your-domain.com/her-name` also opens the page. Connect a
custom domain in the host dashboard if you want one.

## Privacy note

The passphrase screen in `src/components/PasswordGate.tsx` is **client-side
only** — it stops a casual visitor, not someone determined. For real privacy,
use your host's password protection or a serverless gate.

## Structure

```
src/
├── App.tsx                 # envelope → page (or passphrase gate)
├── data/love.ts            # ← all content
├── lib/time.ts             # live clock + date helpers
└── components/
    ├── EnvelopeIntro.tsx
    ├── Hero.tsx
    ├── Timeline.tsx
    ├── Gallery.tsx
    ├── LoveLetter.tsx
    ├── Reasons.tsx
    ├── Countdown.tsx
    ├── Playlist.tsx
    ├── ScratchCard.tsx
    ├── PrizeWheel.tsx
    ├── Extras.tsx
    ├── HeartBurst.tsx
    ├── Footer.tsx
    └── PasswordGate.tsx
```
