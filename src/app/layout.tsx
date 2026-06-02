// src/app/layout.tsx

import type { Metadata } from "next";
import { Sora, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Indira Nafa Aurah Huda | Portfolio",
  description:
    "Portfolio of Indira Nafa Aurah Huda, Informatics Engineering Student passionate about Web Development, Artificial Intelligence, and Internet of Things.",
  keywords: [
    "Indira Nafa",
    "Portfolio",
    "Web Developer",
    "Full Stack Developer",
    "Laravel",
    "Flutter",
    "Next.js",
    "IoT",
  ],
  authors: [
    {
      name: "Indira Nafa Aurah Huda",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sora.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sora bg-[#0a0a0f] text-gray-200">
        {children}
      </body>
    </html>
  );
}