export const repo = "https://github.com/Mahbub-Hasan2/deen-first";
export const siteRepo = "https://github.com/Mahbub-Hasan2/deen-first-website";

/** A page of the app's repository, always as it is on the main branch. */
export const doc = (path: string) => `${repo}/blob/main/${path}`;

const host = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "http://localhost:3000";
export const siteUrl = host.startsWith("http") ? host : `https://${host}`;

export const title = "Deen First: your Deen before your screen";
export const description =
  "A free, open-source Android app for Muslims. The Quran and Amal you set for the day come first, then the apps that pull you away. No ads, no account.";

export const sections = [
  { href: "#about", label: "About" },
  { href: "#features", label: "Features" },
  { href: "#open-source", label: "Open source" },
];
