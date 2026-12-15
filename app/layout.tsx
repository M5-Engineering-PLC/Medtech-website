import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";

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

/* A visitor's own light or dark choice is applied before the first paint; without one the design config decides. */
const savedTheme = `try{var t=localStorage.getItem("mt-theme");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t}}catch(e){}`;

/*
  The splash runs once per browser session. This script runs before the first
  paint, so a visitor who has already seen it never sees it flash.
*/
const splashOnce = `try{if(sessionStorage.getItem("mt-splash")){document.documentElement.dataset.splash="seen"}else{sessionStorage.setItem("mt-splash","1")}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-KE" className={display.variable} data-theme={design.mode} data-motion={design.motion} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: savedTheme }} />
        <script dangerouslySetInnerHTML={{ __html: splashOnce }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
