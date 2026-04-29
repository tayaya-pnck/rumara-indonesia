import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rumara Indonesia | Where Great Ideas Brew",
  description:
    "Experience Bone's highest-rated coffee, pure matcha, and the perfect atmosphere for your focus. Visit Rumara Indonesia cafe in Bone, South Sulawesi.",
  keywords: ["coffee", "cafe", "rumara", "bone", "sulawesi", "matcha", "wifi cafe"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${playfair.variable} ${inter.variable}`}>
      <body className="antialiased min-h-screen">{children}</body>
    </html>
  );
}