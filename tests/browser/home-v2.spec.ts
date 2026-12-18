import { expect, test } from "@playwright/test";

for (const width of [390, 1440]) {
  test(`theme choice survives reload at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/");
    const root = page.locator("html");
    await expect(root).toHaveCSS("color-scheme", "dark");
    if (width === 390) await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("button", { name: "Switch between light and dark mode" }).click();
    await expect(root).toHaveAttribute("data-theme", "light");
    await page.reload();
    await expect(root).toHaveCSS("color-scheme", "light");
  });
}

test("the lab shows all twelve live-site photographs without a scroll reveal", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const photos = page.locator("#lab li:not([data-copy]) img");
  await expect(photos).toHaveCount(12);
  for (const photo of await photos.all()) await expect(photo).toBeVisible();
});

test("hover leaves the lab photo and its crop still", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const tile = page.locator("#lab .rail-item").first();
  await tile.hover();
  const image = tile.locator("img");
  await expect(image).toHaveCSS("scale", "none");
  await expect(image).toHaveCSS("transform", "none");
  await expect(image).toHaveCSS("transition-duration", "0s");
});

test("the mobile lab photographs keep a manual swipe row", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const track = page.locator("#lab .rail-track");
  await track.scrollIntoViewIfNeeded();
  const offset = () => track.evaluate((element) => element.scrollLeft);
  await expect(page.getByRole("button", { name: "Pause this row" })).toHaveCount(0);
  expect(await offset()).toBe(0);
  await track.evaluate((element) => element.scrollBy({ left: element.clientWidth }));
  await expect.poll(offset).toBeGreaterThan(8);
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

for (const colorScheme of ["light", "dark"] as const) {
  test(`the Rwanda logo uses a transparent asset on the ${colorScheme} partner pad`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto("/");
    const logo = page.getByRole("img", { name: "University of Rwanda" });
    await logo.scrollIntoViewIfNeeded();
    await expect(logo).toHaveAttribute("src", /university-of-rwanda-transparent/);
    await expect(logo.locator("..")).toHaveCSS("background-color",
      colorScheme === "light" ? "rgb(255, 255, 255)" : "rgb(205, 214, 209)");
    await expect.poll(() => logo.evaluate((element: HTMLImageElement) => element.complete && element.naturalWidth > 0),
      { timeout: 15_000 }).toBe(true);
    const alpha = await logo.evaluate((element: HTMLImageElement) => {
      const canvas = document.createElement("canvas");
      canvas.width = 300;
      canvas.height = 137;
      const context = canvas.getContext("2d")!;
      context.drawImage(element, 0, 0, canvas.width, canvas.height);
      const sample = (x: number, y: number) => context.getImageData(x, y, 1, 1).data[3];
      return { corner: sample(0, 0), seal: sample(66, 64) };
    });
    expect(alpha.corner).toBeLessThanOrEqual(3);
    expect(alpha.seal).toBeGreaterThan(240);
  });
}
