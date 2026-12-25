import localFont from "next/font/local";

export const anek = localFont({
  src: "../app/fonts/anek-latin.woff2",
  weight: "400 700",
  variable: "--font-anek",
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
});
