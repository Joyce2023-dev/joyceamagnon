import type { Metadata } from "next";
import { Jost, Playfair_Display } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";

const display = Playfair_Display({ subsets: ["latin", "cyrillic"], variable: "--font-display", weight: ["500", "700", "900"] });
const body = Jost({ subsets: ["latin", "cyrillic"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Joyce Clay Amagnon, développeur fullstack",
  description: "Portfolio de Joyce Clay Amagnon : développeur fullstack, Laravel, Vue.js, Flutter, bientôt ingénieur LLM.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning className={`${display.variable} ${body.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
