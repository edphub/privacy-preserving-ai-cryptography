import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://cipherpath-privacy-ai.marif964.chatgpt.site"),
  title: "Cipherpath — Cryptography & Privacy-Preserving AI",
  description: "An interactive 12-month learning command center for applied cryptography, privacy-preserving AI, and secure digital infrastructure.",
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
  openGraph: {
    title: "Cipherpath — Privacy-Preserving AI & Applied Cryptography",
    description: "A 12-month interactive learning command center.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Cipherpath learning command center" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cipherpath — Privacy-Preserving AI & Applied Cryptography",
    description: "A 12-month interactive learning command center.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body></html>;
}
