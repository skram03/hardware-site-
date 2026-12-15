import type { Metadata } from "next";
import { Space_Grotesk, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { QuoteProvider } from "@/components/providers/QuoteProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { QuoteDrawer } from "@/components/sections/QuoteDrawer";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Forge & Volt | Industrial Hardware & Trade Supply",
    template: "%s | Forge & Volt Hardware",
  },
  description:
    "Industrial power tools, SS304 structural anchors, switchgear, valves, and PPE with same-day site dispatch and GST trade billing.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${ibmPlexSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        <SmoothScrollProvider>
          <QuoteProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <QuoteDrawer />
          </QuoteProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
