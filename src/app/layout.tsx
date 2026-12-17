import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { AskGrainLauncher } from "@/components/assistant/AskGrainLauncher";
import { assistantEnabled } from "@/lib/assistant/client";
import { NewsletterBand } from "@/components/layout/NewsletterBand";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { liteModeBootScript } from "@/lib/lite-mode";
import { defaultDescription, homeTitle, siteName, siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  // Not preloaded: the file is fetched only when text uses it, so Lite mode
  // (system fonts) downloads no font files at all.
  preload: false,
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: homeTitle,
    template: "%s — Grain Coast Labs",
  },
  description: defaultDescription,
  applicationName: siteName,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
      // Browser extensions (e.g. Grammarly) add attributes to <html>/<body>;
      // this ignores attribute mismatches on these two tags only.
      suppressHydrationWarning
    >
      <head>
        {/* Applies Lite mode before first paint; see src/lib/lite-mode.ts */}
        <script dangerouslySetInnerHTML={{ __html: liteModeBootScript }} />
      </head>
      <body className="flex min-h-full flex-col" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only rounded-control bg-accent px-4 py-3 font-semibold text-accent-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60]"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <NewsletterBand />
        <SiteFooter />
        <WhatsAppButton />
        <AskGrainLauncher aiEnabled={assistantEnabled()} />
      </body>
    </html>
  );
}
