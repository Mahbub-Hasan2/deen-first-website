# Deen First website

The official website of [Deen First](https://github.com/Mahbub-Hasan2/deen-first), a free, open-source Android app that puts your own Quran and Amal goals for the day before the apps you chose.

This repository holds only the website. The app has its own repository.

## Run it

Needs Node.js 20.9 or newer.

```
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # production build, also checks the types
npm start
```

Built with Next.js (App Router), TypeScript and Tailwind CSS. There are no other runtime dependencies.

## Where things are

| Path | What |
| --- | --- |
| `app/page.tsx` | The page and most of its text |
| `components/hero.tsx` | The open door; its light becomes the page below |
| `components/gate-demo.tsx` | The door that fills with light. The only client component |
| `components/features.tsx` | The three features with their screens |
| `lib/site.ts` | Links, title, description |
| `app/globals.css` | Colours and type, taken from the app |
| `components/screens/` | Screens drawn from the app's own code with example data |

## Rules for the content

- Say only what the app does today. The app's repository is the source of truth, above all its `PRIVACY.md`.
- The app is not published yet, so there is no download button or store badge. When it is, add the link in `components/hero.tsx`.
- No analytics, cookies, trackers or files from other servers.
- No Quran text as decoration, and no guilt, scores or urgency in the wording.
- Replace the screens when the app changes.

## Deployment

Made for Vercel without any settings. Set `NEXT_PUBLIC_SITE_URL` (for example `https://example.org`) only when the site gets its own domain; otherwise the Vercel production address is used.

## Licences

- Code: GPL-3.0-or-later, see [LICENSE](LICENSE).
- Logo, artwork and screens: CC BY-NC-SA 4.0. The name and the logo identify the official project, see the app's [TRADEMARK.md](https://github.com/Mahbub-Hasan2/deen-first/blob/main/TRADEMARK.md).
- Anek Latin and Anek Bangla: SIL Open Font License 1.1, see [licenses/Anek-OFL.txt](licenses/Anek-OFL.txt). The files are reduced to the letters used here.
- Quran text in the screens: [Tanzil Project](https://tanzil.net).
