import localFont from "next/font/local";

/* Hanken Grotesk (SIL Open Font License 1.1), latin subset, bundled so the build never
   waits on Google Fonts. Heading and body both read this one family. */
export const hanken = localFont({
  src: "./HankenGrotesk-latin.woff2",
  weight: "400 600",
  variable: "--font-desk",
  display: "swap",
});
