import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "../globals.css";

const inter = localFont({
  src: "../../components/home/Inter-latin.woff2",
  weight: "400 800",
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "TY Growth | LinkedIn content for founders and CEOs",
  description:
    "Your expertise, published weekly. I turn what CEOs and founders already know into a LinkedIn presence that builds trust and starts real conversations.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
