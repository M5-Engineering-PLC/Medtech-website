import { expect, test } from "@playwright/test";

test("the lab shows all twelve live-site photographs without a scroll reveal", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const photos = page.locator("#lab li:not([data-copy]) img");
  await expect(photos).toHaveCount(12);
  for (const photo of await photos.all()) await expect(photo).toBeVisible();
});

test("the mobile photo rail glides, can pause, and can still be swiped", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const track = page.locator("#lab .rail-track");
  await track.scrollIntoViewIfNeeded();
  const offset = () => track.evaluate((element) => element.scrollLeft);
  await expect.poll(offset).toBeGreaterThan(8);
  await page.getByRole("button", { name: "Pause this row" }).click();
  await expect(page.getByRole("button", { name: "Play this row" })).toBeVisible();
  const pausedAt = await offset();
  await track.evaluate((element) => element.scrollBy({ left: element.clientWidth }));
  await expect.poll(offset).toBeGreaterThan(pausedAt + 6);
  const partners = page.locator(".home-partners .partner-grid");
  await expect(partners.getByRole("listitem")).toHaveCount(5);
  expect(await partners.evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(390);
  expect((await page.getByRole("contentinfo").boundingBox())!.height).toBeLessThan(300);
});

test("mobile reduced motion leaves the photo rail manual", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("#lab .rail-item")).toHaveCount(12);
  await expect(page.getByRole("button", { name: "Pause this row" })).toHaveCount(0);
});
