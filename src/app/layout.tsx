import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "APEX AI — The Next Generation Investment Research Agent",
  description:
    "Don't just analyze companies. Understand them like the world's smartest investor. AI-powered investment research with deep financial analysis, risk assessment, and intelligent recommendations.",
  keywords: [
    "AI",
    "investment",
    "research",
    "analysis",
    "stocks",
    "finance",
    "machine learning",
  ],
  authors: [{ name: "APEX AI" }],
  openGraph: {
    title: "APEX AI — The Next Generation Investment Research Agent",
    description:
      "AI-powered investment research with deep financial analysis, risk assessment, and intelligent recommendations.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#030014] text-white font-[family-name:var(--font-inter)]">
        {children}
      </body>
    </html>
  );
}
