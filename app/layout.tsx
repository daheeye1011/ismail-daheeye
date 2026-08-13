import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { profile } from "@/content/portfolio";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: {
    default: "Ismail Daheeye · Software Developer",
    template: "%s · Ismail Daheeye",
  },
  description:
    "Software developer in Ottawa working across client systems, backend services, and full-stack products. Previously Warner Bros. Discovery and Solacom Technologies.",
  openGraph: {
    title: "Ismail Daheeye · Software Developer",
    description:
      "Performance, reliability, and product craft — from the Max app’s Nanite engine to full-stack systems.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <Header profile={profile} />
        <main id="content" className="flex-1">
          {children}
        </main>
        <Footer profile={profile} />
      </body>
    </html>
  );
}
