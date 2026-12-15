import type { Metadata } from "next";

import { NotFoundPanel } from "@/components/sections/NotFoundPanel";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return <NotFoundPanel eyebrow="Page not found" title="This page is not here." action={{ label: "Go to the home page", href: "/" }} />;
}
