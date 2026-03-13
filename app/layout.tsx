import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ivan Ray F. Antonio | Full Stack Web Developer",
  description:
    "Portfolio of Ivan Ray F. Antonio – a passionate Full Stack Web Developer specializing in Laravel, Vue.js, React, and Next.js.",
  keywords: [
    "Ivan Ray Antonio",
    "Full Stack Developer",
    "Laravel",
    "Vue.js",
    "React",
    "Next.js",
    "Philippines",
  ],
  authors: [{ name: "Ivan Ray F. Antonio" }],
  openGraph: {
    title: "Ivan Ray F. Antonio | Full Stack Web Developer",
    description:
      "Passionate Full Stack Web Developer specializing in Laravel, Vue.js, React, and Next.js.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white text-slate-900`}
      >
        {children}
      </body>
    </html>
  );
}
