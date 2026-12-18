import { expect, test, type Locator } from "@playwright/test";
import sharp from "sharp";

const externship = "Fellows in the field: the externship experience";
const sourcePath = "/newsletter/externship.webp";

async function imageFrame(photo: Locator) {
  return photo.evaluate(async (image: HTMLImageElement) => {
    await image.decode();
    const { width, height } = image.getBoundingClientRect();
    const filters = [];
    for (let element: HTMLElement | null = image; element; element = element.parentElement) {
      filters.push(getComputedStyle(element).filter);
    }
    return { width, height, src: image.currentSrc, dpr: devicePixelRatio, filters };
  });
}

test.use({ viewport: { width: 1440, height: 900 } });

test("shelf covers and deep-linked readers use enough pixels for their crops", async ({ page, request }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/media");
  const cover = page.getByRole("button", { name: externship }).locator("img");
  await cover.scrollIntoViewIfNeeded();
  const shelf = await imageFrame(cover);

  await page.goto("/media?story=externship-experience");
  const reader = await imageFrame(page.getByRole("dialog", { name: externship }).getByRole("img"));
  const original = await sharp(await (await request.get(sourcePath)).body()).metadata();
  for (const [view, frame] of [["shelf", shelf], ["reader", reader]] as const) {
    const bitmap = await sharp(await (await request.get(frame.src)).body()).metadata();
    const cropWidth = Math.max(frame.width, frame.height * original.width / original.height);
    const required = Math.min(original.width, Math.ceil(cropWidth * frame.dpr));
    expect.soft(bitmap.width, `${view} bitmap width (physical pixels)`).toBeGreaterThanOrEqual(required);
    expect.soft(frame.filters, `${view} CSS filters`).not.toContainEqual(expect.stringContaining("blur("));
  }
});

test("the reader stops enlarging the shelf cover even if its image is still loading", async ({ page }) => {
  await page.goto("/media");
  const cover = page.getByRole("button", { name: externship });
  await cover.scrollIntoViewIfNeeded();
  const shelf = await imageFrame(cover.locator("img"));
  await page.evaluate(() => document.fonts.ready.then(() => {}));

  const imageRequest = (url: URL) => url.pathname === "/_next/image" &&
    url.searchParams.get("url") === sourcePath && url.href !== shelf.src;
  const { promise: held, resolve: release } = Promise.withResolvers<void>();
  await page.route(imageRequest, async (route) => {
    await held;
    await route.continue();
  });
  try {
    await Promise.all([page.waitForRequest((request) => imageRequest(new URL(request.url()))), cover.click()]);
    const reader = page.getByRole("dialog", { name: externship });
    await expect(reader).toBeVisible();
    await expect(reader.locator(".story-flight")).toHaveCount(1);
    await expect(reader.locator(".story-flight")).toHaveCount(0, { timeout: 2000 });
  } finally {
    release();
  }
  const frame = await imageFrame(page.getByRole("dialog", { name: externship }).getByRole("img"));
  expect(frame.filters).not.toContainEqual(expect.stringContaining("blur("));
});

test("text-only readers align the heading, date, and body like photo readers", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });

  for (const { id, date } of [
    { id: "needs-screening", date: "March 2025" },
    { id: "stanford-visit", date: "May 2025" },
  ]) {
    await page.goto(`/media?story=${id}`);
    const reader = page.getByRole("dialog");
    const heading = reader.getByRole("heading");
    const dateLabel = reader.getByText(date, { exact: true });
    const firstParagraph = reader.locator(".story-prose p").first();
    await expect(dateLabel).toBeVisible();
    await page.evaluate(() => document.fonts.ready);

    const headingBox = (await heading.boundingBox())!;
    const dateBox = (await dateLabel.boundingBox())!;
    const paragraphBox = (await firstParagraph.boundingBox())!;
    expect(headingBox.x).toBeCloseTo(paragraphBox.x, 0);
    expect(dateBox.x).toBeCloseTo(paragraphBox.x, 0);
  }
});
