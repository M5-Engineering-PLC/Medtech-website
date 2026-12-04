import { NotFoundPanel } from "@/components/sections/NotFoundPanel";

export default function NotFound() {
  return <NotFoundPanel eyebrow="Page not found" title="This page is not here." action={{ label: "Go to the home page", href: "/" }} />;
}
