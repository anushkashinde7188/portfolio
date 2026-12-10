import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  DM_Sans,
  Playfair_Display,
} from "next/font/google";
import "./globals.css";
import { AnimatedGradient } from "@/components/decorative/AnimatedGradient";
import { GrainOverlay } from "@/components/decorative/GrainOverlay";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FAF7F5",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Anushka Shinde — AI Engineer & Full-Stack Developer",
    template: "%s | Anushka Shinde",
  },
  description:
    "Explore Anushka Shinde's portfolio, featuring artificial intelligence, generative AI, multi-agent systems and modern full-stack development projects.",
  openGraph: {
    title: "Anushka Shinde — AI Engineer & Full-Stack Developer",
    description:
      "Explore Anushka Shinde's portfolio, featuring artificial intelligence, generative AI, multi-agent systems and modern full-stack development projects.",
    type: "website",
    locale: "en_US",
    siteName: "Anushka Shinde Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anushka Shinde — AI Engineer & Full-Stack Developer",
    description:
      "Explore Anushka Shinde's portfolio, featuring artificial intelligence, generative AI, multi-agent systems and modern full-stack development projects.",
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
      className={`${playfair.variable} ${cormorant.variable} ${dmSans.variable} antialiased`}
    >
      <body className="relative min-h-screen bg-[#FAF7F5] text-[#242129]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:rounded-full focus:bg-[#302839] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        <AnimatedGradient />
        <GrainOverlay />
        <div className="relative z-10 flex min-h-screen flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
