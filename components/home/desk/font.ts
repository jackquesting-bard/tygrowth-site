import { Hanken_Grotesk } from "next/font/google";

/* One family for the whole page. Heading and body both read these two variables. */
export const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-desk",
  display: "swap",
});
