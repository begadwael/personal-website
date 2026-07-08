import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Wix_Madefor_Text,
  Shantell_Sans,
  IBM_Plex_Mono,
} from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-display",
});

const body = Wix_Madefor_Text({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-body",
});

const hand = Shantell_Sans({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-hand",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "begad moussa · software engineer",
  description:
    "co-founder & lead engineer at m64 technologies in dubai. i build software for restaurants, construction firms, and whoever has a process worth automating.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${display.variable} ${body.variable} ${hand.variable} ${mono.variable}`}
      >
        {children}
      </body>
    </html>
  );
}
