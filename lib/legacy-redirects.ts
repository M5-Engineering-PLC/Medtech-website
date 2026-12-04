// Old WordPress addresses, sent to their new pages so links and search results keep working.

import type { Redirect } from "next/dist/lib/load-custom-routes";

import { oldPostSlugs } from "../content/newsletter";

export const legacyRedirects: Redirect[] = [
  { source: "/about-us", destination: "/about", permanent: true },
  { source: "/contact-us", destination: "/contact", permanent: true },
  { source: "/contacts", destination: "/contact", permanent: true },
  { source: "/newsletter-events", destination: "/newsletter", permanent: true },
  { source: "/newsletter-events/:path*", destination: "/newsletter", permanent: true },
  { source: "/accelerator-facilities", destination: "/studio", permanent: true },
  { source: "/accelerator-facilities/:path*", destination: "/studio", permanent: true },
  { source: "/launchpad-design-studio", destination: "/studio", permanent: true },
  { source: "/facility-:slug", destination: "/studio", permanent: true },
  { source: "/medtech-accelerator-programs", destination: "/about#what-we-do", permanent: true },
  { source: "/medtech-accelerator-programs/:path*", destination: "/about#what-we-do", permanent: true },
  { source: "/eabapplications", destination: "/#fellowship", permanent: true },
  ...oldPostSlugs.map(({ id, oldSlug }) => ({ source: `/${oldSlug}`, destination: `/newsletter/${id}`, permanent: true })),
];
