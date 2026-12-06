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

## Visit log (Google Sheets + Telegram)

Every open logs one row to a Google Sheet and, optionally, sends you a Telegram
message. There is no backend: the browser calls a free IP lookup, then posts to a
Google Apps Script web app that writes the row and calls Telegram.

**1. Sheet + script**

1. Create a sheet at `sheets.new` and rename the tab to `Visits` (or change
   `SHEET_NAME`).
2. **Extensions → Apps Script** and paste `apps-script/Code.gs`.
3. Set `SHEET_ID` from the sheet URL (`/d/<THIS>/edit`).
4. **Project Settings → Time zone → Asia/Kolkata** (otherwise rows use US time).
5. Run `test()` once, authorize, and confirm a row appears.

**2. Telegram bot**

1. Message **@BotFather** → `/newbot` → copy the **bot token**.
2. Send the bot a message, then open
   `https://api.telegram.org/bot<TOKEN>/getUpdates` and read
   `result[0].message.chat.id` (or message **@userinfobot**). For a group, add the
   bot, post once, and use the negative `chat_id`.
3. **Project Settings → Script Properties** → add `TELEGRAM_BOT_TOKEN` and
   `TELEGRAM_CHAT_ID`. Keep them here, never in `Code.gs`.

**3. Deploy**

1. **Deploy → New deployment → Web app**: execute as **Me**, access **Anyone**
   (not "Anyone with a Google account").
2. Copy the URL ending in `/exec` into `.env.local`:

   ```bash
   cp .env.example .env.local
   # then set VITE_SHEET_ENDPOINT=https://script.google.com/.../exec
   ```

3. `npm run build && npm run deploy` (or your usual Vercel flow) and open the
   page — check the row and your Telegram.

**Troubleshooting:** no rows → access isn't "Anyone", or you edited the script
without redeploying (Manage deployments → edit → **New version** → Deploy). No
Telegram → check **Executions** after running `test()`. Blank location →
`ipwho.is` was blocked or rate-limited; the IP-only fallback still logs.

The IP is looked up via `ipwho.is` and sent to Google and Telegram, so keep the
sheet private and consider a footer disclosure. Logging runs once per browser
session and can be disabled with `VITE_DISABLE_VISITS=true`.

## Privacy note

The passphrase screen in `src/components/PasswordGate.tsx` is **client-side
only** — it stops a casual visitor, not someone determined. For real privacy,
use your host's password protection or a serverless gate.

The optional visit log (see above) stores IP + approximate location. Treat that
as personal data: keep the sheet private and, if this page is shared publicly,
disclose the logging.

## Structure

```
src/
├── App.tsx                 # envelope → page (or passphrase gate)
├── data/love.ts            # ← all content
├── lib/time.ts             # live clock + date helpers
├── lib/visit.ts            # logs a visit to the Apps Script web app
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
