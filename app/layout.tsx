import type { Metadata } from "next";
import { Nunito_Sans, Plus_Jakarta_Sans } from "next/font/google";

import { defaultDescription, pageMetadata, siteName, siteTitle, siteUrl } from "@/lib/seo";

import "./globals.css";

// Site Lab theme: Plus Jakarta Sans for display, Nunito Sans (optical size axis) for reading. Both variable.
const display = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-display-face", display: "swap" });
const body = Nunito_Sans({ subsets: ["latin"], axes: ["opsz"], variable: "--font-body-face", display: "swap" });

const homeShare = pageMetadata({ description: defaultDescription, path: "/" });

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: siteTitle, template: `%s | ${siteName}` },
  description: defaultDescription,
  applicationName: siteName,
  formatDetection: { telephone: false },
  openGraph: homeShare.openGraph,
  twitter: homeShare.twitter,
};

/*
  The splash runs once per browser session. This script runs before the first
  paint, so a visitor who has already seen it never sees it flash.
*/
const splashOnce = `try{if(sessionStorage.getItem("mt-splash")){document.documentElement.dataset.splash="seen"}else{sessionStorage.setItem("mt-splash","1")}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-KE" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: splashOnce }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
