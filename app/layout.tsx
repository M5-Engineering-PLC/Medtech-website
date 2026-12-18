import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";

import { PluckScript } from "@/components/ui/PluckScript";
import { design } from "@/content/design";
import { sharePhotos } from "@/content/seo";
import { defaultDescription, pageMetadata, siteName, siteTitle, siteUrl } from "@/lib/seo";

import "./globals.css";

// Revamp config `font: "jakarta"`: Plus Jakarta Sans, variable, for display and reading alike.
const display = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-display-face", display: "swap" });

const homeShare = pageMetadata({ description: defaultDescription, path: "/", image: sharePhotos.home });

/* Search Console ownership check, set in Vercel once the domain moves. Not a secret. */
const googleVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: siteTitle, template: `%s | ${siteName}` },
  description: defaultDescription,
  applicationName: siteName,
  formatDetection: { telephone: false },
  ...(googleVerification ? { verification: { google: googleVerification } } : {}),
  openGraph: homeShare.openGraph,
  twitter: homeShare.twitter,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-KE" className={display.variable} data-theme={design.mode} data-motion={design.motion} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `
          try {
            const theme = localStorage.getItem("medtech-theme");
            if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
          } catch {}
        ` }} />
      </head>
      <body>
        {children}
        <PluckScript />
      </body>
    </html>
  );
}
