import type { Metadata } from "next";
import { DM_Sans, Geist_Mono, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers/providers";

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const description =
  "Arm your WhatsApp bot, broadcast in waves, schedule sends, and shape its reply style — all from one operator console.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Wavely — WhatsApp automation console",
    template: "%s — Wavely",
  },
  description,
  applicationName: "Wavely",
  keywords: [
    "WhatsApp automation",
    "WhatsApp bot",
    "WhatsApp broadcast",
    "bulk messaging",
    "scheduled messages",
    "WhatsApp console",
    "chatbot",
    "Wavely",
  ],
  authors: [{ name: "Wavely" }],
  creator: "Wavely",
  openGraph: {
    type: "website",
    siteName: "Wavely",
    title: "Wavely — WhatsApp automation console",
    description,
    url: "/",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wavely — WhatsApp automation console",
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${dmSans.variable} ${geistMono.variable} ${bricolage.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
