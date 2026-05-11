import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mohammed Turkestani — Cloud Engineer & CS Student",
  description:
    "Final-year Computer Science student at IAU, targeting cloud engineering roles. AWS Cloud Practitioner certified. Builder of multi-tenant SaaS and AI-powered mobile apps.",
  keywords: [
    "Mohammed Turkestani",
    "Cloud Engineer",
    "AWS",
    "Next.js",
    "Laravel",
    "Flutter",
    "Saudi Arabia",
    "Software Engineer",
    "Portfolio",
  ],
  authors: [{ name: "Mohammed Turkestani" }],
  openGraph: {
    title: "Mohammed Turkestani — Cloud Engineer & CS Student",
    description:
      "Final-year CS student building production-grade cloud systems. AWS certified.",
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
      className={`${inter.variable} ${jetbrains.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
