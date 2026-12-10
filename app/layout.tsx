import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Analytics } from "@vercel/analytics/next";

const inter = localFont({
  src: "./fonts/Inter.ttf",
  variable: "--font-inter",
  weight: "100 900",
});

const interBold = localFont({
  src: "./fonts/Inter_Bold.ttf",
  variable: "--font-inter-bold",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.itsibad.tech"),
  title: "Ibad Ur Rehman | AI & Full-Stack Engineer",
  description:
    "I build AI Agents, Business Automations & Production Next.js Apps. Helping business owners automate operations safely and founders take AI prototypes to production.",
  keywords: [
    "Ibad Ur Rehman",
    "AI Engineer",
    "Full-Stack Engineer",
    "OpenAI Agents SDK",
    "RAG",
    "Workflow Automation",
    "FastAPI",
    "Next.js",
    "TypeScript",
    "Karachi Pakistan",
  ],
  authors: [{ name: "Ibad Ur Rehman", url: "https://www.itsibad.tech" }],
  creator: "Ibad Ur Rehman",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.itsibad.tech",
    title: "Ibad Ur Rehman | AI & Full-Stack Engineer",
    description:
      "I build AI Agents, Business Automations & Production Next.js Apps.",
    siteName: "Ibad Ur Rehman Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ibad Ur Rehman | AI & Full-Stack Engineer",
    description:
      "I build AI Agents, Business Automations & Production Next.js Apps.",
    creator: "@ibad363",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className={`font-inter ${inter.variable} ${interBold.variable} antialiased`}
      >
        <Analytics />
        <Navbar />
        <div className="w-full">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
