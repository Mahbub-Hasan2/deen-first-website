# Duljah website

The official website of [Duljah](https://github.com/Mahbub-Hasan2/duljah), a free, open-source Android app that puts your own Quran and Amal goals for the day before the apps you chose.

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
| `content/en.ts`, `content/bn.ts` | All the text, one file per language |
| `content/topics.ts` | A page for each thing people search for, such as `/quran` and `/bn/quran`: texts in both languages, titles and descriptions for search results |
| `content/creators.ts` | The page for people who make videos and posts, `/share` and `/bn/share`: scripts, captions, and the permission to use the pictures |
| `content/download.ts`, `content/privacy.ts` | The pages `/download` and `/privacy`, and the same below `/bn` |
| `app/(en)/`, `app/(bn)/bn/` | The two addresses, `/` and `/bn`, each with its own language, font and share image |
| `components/home.tsx` | The page both languages share |
| `components/day.tsx` | What the app does, beside its living door: choosing a moment moves the day in the door |
| `components/topic.tsx` | The page all topics share, and the list of links to them |
| `components/footer.tsx` | The night at the end of every page |
| `components/hero.tsx` | The header and the first screen with its sky |
| `components/gate-demo.tsx` | The door that fills with light as goals are ticked |
| `components/screens.tsx` | The app's screens in a row to swipe, under its round tabs |
| `components/marks.tsx` | Door, hills, stars and logo, with the shapes of the app's `design/SPEC.md` |
| `lib/site.ts` | The name in each language, the address of the site, links and metadata |
| `app/sitemap.ts` | All pages in both languages, for search engines |
| `public/kit/` | Posters, logo and ZIP files for creators. Draw them again when a heading or a screen changes |
| `public/share/` | The share pictures of the topic pages. Draw them again when a heading or a screen changes |
| `app/globals.css` | Colours and type, taken from the app |
| `components/screens/` | Screens drawn from the app's own code with example data |

## Motion

- The page scrolls as any page does: nothing is tied to the scroll, held in place or faded in on the way.
- The app and the sun rise once behind the hills when the page opens. Everything else moves only as an answer to a tap: the day in the door, the goals, the tabs. Nothing loops.
- With `prefers-reduced-motion` all of it changes at once. Without JavaScript every text can still be read.
- The colours of the hours, the hills and the way of the sun are the app's. No prayer is shown as marked because its time has passed: only the user marks a prayer.

## Rules for the content

- Say only what the app does today. The app's repository is the source of truth, above all its `PRIVACY.md`.
- The download button follows the app's releases by itself: `lib/release.ts` asks GitHub for the newest `release.json`. Before the first release the pages say that the app is not ready yet. It also asks once an hour whether the app has a page in Google Play; from then on the button leads there.
- `content/privacy.ts` is the app's `PRIVACY.md`, word for word. Google Play links to this page, so change both together.
- No analytics, cookies, trackers or files from other servers.
- Speak as a friend would: a moment people know first, then what the app does in it, in everyday words. The day section follows the hours from Fajr to night.
- A topic page also says what the app does not have yet, such as Quran audio or the adhkar from the hadith. Nobody should come for something that is not there.
- No religious teaching, reward or hadith without a source and a scholar's review.
- No Quran text as decoration, and no guilt, scores or urgency in the wording.
- Change both languages together; the types make sure that no text is missing. The Bengali follows the words of the app's own `values-bn/strings.xml`.
- Replace the screens when the app changes, in both languages (`-bn.png`).

## Deployment

Made for Vercel without any settings. When the address of the site changes, change `siteUrl` in `lib/site.ts`; everything follows it but the address drawn on the posters in `public/kit/` and the link under Licences below. `NEXT_PUBLIC_SITE_URL`, when set, takes its place.

## Licences

- Code: GPL-3.0-or-later, see [LICENSE](LICENSE).
- Logo, artwork and screens: CC BY-NC-SA 4.0. In content about Duljah they may also be used where that content earns money; the exact permission is on the [page for creators](https://duljah.vercel.app/share). The name and the logo identify the official project, see the app's [TRADEMARK.md](https://github.com/Mahbub-Hasan2/duljah/blob/main/TRADEMARK.md).
- Anek Latin and Anek Bangla: SIL Open Font License 1.1, see [licenses/Anek-OFL.txt](licenses/Anek-OFL.txt). The files are reduced: the Bengali page has all Bengali letters, the English page only those it needs, such as its language link.
- Quran text in the screens: [Tanzil Project](https://tanzil.net).
