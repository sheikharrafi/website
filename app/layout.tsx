import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Curious Mind - Science & Technology",
  description:
    "Thoughts, discoveries, and deep dives into the science and technology shaping tomorrow.",
  openGraph: {
    title: "Curious Mind - Science & Technology",
    description:
      "Thoughts, discoveries, and deep dives into the science and technology shaping tomorrow.",
    siteName: "Curious Mind",
    url: "https://curiousmind.blog",
    type: "website",
    images: [
      {
        url: "https://curiousmind.blog/images/og-default.jpg",
        width: 1200,
        height: 630,
        alt: "Curious Mind - Science & Technology Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Curious Mind - Science & Technology",
    description:
      "Thoughts, discoveries, and deep dives into the science and technology shaping tomorrow.",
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
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-text-primary font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded-md focus:outline-none"
        >
          Skip to content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
