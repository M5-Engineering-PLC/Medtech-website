// Old WordPress addresses, sent to their new pages so links and search results keep working.

import type { Redirect } from "next/dist/lib/load-custom-routes";

import { oldPostSlugs } from "../content/newsletter";

export const legacyRedirects: Redirect[] = [
  { source: "/about-us", destination: "/about", permanent: true },
  { source: "/contact-us", destination: "/contact", permanent: true },
  { source: "/contacts", destination: "/contact", permanent: true },
  { source: "/newsletter-events", destination: "/media#newsletters", permanent: true },
  { source: "/newsletter-events/:path*", destination: "/media#newsletters", permanent: true },
  // 2026-12-12 (M5): Newsletters merged into Media. Post ids are listed one by one, because /newsletter/ also serves the post images.
  { source: "/newsletter", destination: "/media#newsletters", permanent: true },
  ...oldPostSlugs.map(({ id }) => ({ source: `/newsletter/${id}`, destination: `/media/${id}`, permanent: true })),
  { source: "/accelerator-facilities", destination: "/studio", permanent: true },
  { source: "/accelerator-facilities/:path*", destination: "/studio", permanent: true },
  { source: "/launchpad-design-studio", destination: "/studio", permanent: true },
  { source: "/facility-:slug", destination: "/studio", permanent: true },
  { source: "/medtech-accelerator-programs", destination: "/about#what-we-do", permanent: true },
  { source: "/medtech-accelerator-programs/:path*", destination: "/about#what-we-do", permanent: true },
  { source: "/eabapplications", destination: "/#fellowship", permanent: true },
  // Old facility, team and theme pages found in the legacy audit (docs/legacy-audit).
  { source: "/3d-printing", destination: "/studio#3d-printing", permanent: true },
  { source: "/cnc-machining", destination: "/studio#cnc-laser", permanent: true },
  { source: "/co-working-space", destination: "/studio#coworking", permanent: true },
  { source: "/electrical-electronics", destination: "/studio#electronics", permanent: true },
  { source: "/metalworking", destination: "/studio#metalworking", permanent: true },
  { source: "/design", destination: "/studio", permanent: true },
  { source: "/our-team", destination: "/about", permanent: true },
  { source: "/faqs", destination: "/contact", permanent: true },
  { source: "/home-2", destination: "/", permanent: true },
  { source: "/blog", destination: "/media", permanent: true },
  { source: "/feed", destination: "/media", permanent: true },
  { source: "/east-africa-biodesignq", destination: "https://eabiodesign.org/", permanent: false },
  // 2026-12-12 (client review): the old East Africa Biodesign page goes to the programme's own site.
  { source: "/east-africa-biodesign", destination: "https://eabiodesign.org/", permanent: false },
  { source: "/east-africa-biodesign/:path*", destination: "https://eabiodesign.org/", permanent: false },
  ...oldPostSlugs.map(({ id, oldSlug }) => ({ source: `/${oldSlug}`, destination: `/media/${id}`, permanent: true })),
];
