export async function photoStudy(
  params: Promise<{ study?: string | string[] }>,
  fallback: "plate" | "table",
) {
  if (process.env.NODE_ENV !== "development") return fallback;
  const { study } = await params;
  return typeof study === "string" && ["plate", "spiral", "table", "flap", "cells"].includes(study)
    ? study : fallback;
}
