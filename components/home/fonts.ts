import localFont from "next/font/local";

/* Shared by every page in the (home) group, so each font is declared once.
   Both are variable fonts (SIL Open Font License 1.1), latin subset, bundled so a
   deploy never depends on reaching Google Fonts. */
export const jakarta = localFont({
  src: "./PlusJakartaSans-latin.woff2",
  weight: "600 800",
  variable: "--font-ops-jakarta",
  display: "swap",
});

export const inter = localFont({
  src: "./Inter-latin.woff2",
  weight: "400 600",
  variable: "--font-ops-inter",
  display: "swap",
});
