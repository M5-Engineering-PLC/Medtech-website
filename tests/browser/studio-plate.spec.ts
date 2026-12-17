import { expect, test, type Page } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

const row = (page: Page, name: string) => page.locator(".plate-index").getByRole("button", { name });
const noHorizontalOverflow = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);

test("the list opens a single slat and returns to the list", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/studio");
  const first = row(page, "Electrical & Electronics Lab");
  const metal = row(page, "Metalworking");
  await expect(first).toHaveAttribute("aria-expanded", "false");
  expect((await metal.boundingBox())!.y).toBeGreaterThan((await first.boundingBox())!.y);
  await expect(metal).toHaveAttribute("aria-expanded", "false");

  await metal.click();
  await expect(metal).toHaveAttribute("aria-expanded", "true");
  await expect(first).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("#metalworking-panel img"))
    .toHaveAttribute("alt", "A bench drill press on a timber bench");
  await expect(first.locator(".plate-word")).toBeVisible();
  expect((await first.boundingBox())!.width).toBeLessThan((await metal.boundingBox())!.width);
  await expect(page.locator("#metalworking-panel")).toContainText("Milling machines");

  await metal.click();
  await expect(metal).toHaveAttribute("aria-expanded", "false");
  await page.keyboard.press("ArrowDown");
  await expect(row(page, "CNC Machining & Laser Cutting")).toBeFocused();
  expect(await noHorizontalOverflow(page)).toBe(true);
});

test("on a phone the photograph opens inside the open row", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/studio");
  await expect(page.locator(".plate-index [aria-expanded=true]")).toHaveCount(0);
  await row(page, "Robotics").click();
  const photo = page.locator("#robotics-panel").getByRole("img", { name: "Boxed robot car and robot arm kits on a table" });
  await expect(photo).toBeVisible();
  await expect.poll(() => page.locator("#electronics-panel").evaluate((panel) => (panel as HTMLElement).offsetHeight)).toBe(0);
  expect(await noHorizontalOverflow(page)).toBe(true);
});

test("a late facility photo cannot replace a newer choice", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 1440, height: 900 });
  let release!: () => void;
  const delay = new Promise<void>((resolve) => { release = resolve; });
  await page.route(/drill-press/, async (route) => {
    await delay;
    await route.continue();
  });
  await page.goto("/studio", { waitUntil: "domcontentloaded" });
  await row(page, "Metalworking").click();
  await row(page, "Robotics").click();
  release();
  await page.locator("#metalworking-panel img").evaluate((image: HTMLImageElement) => image.decode());
  await expect(page.getByRole("region", { name: "Robotics" }).getByRole("img")).toHaveAttribute("alt", /robot car/);
  await expect(row(page, "Metalworking")).toHaveAttribute("aria-expanded", "false");
});

test("a deep link opens its facility and keeps keyboard navigation available", async ({ page }) => {
  await page.goto("/studio#woodworking");
  const wood = row(page, "Woodworking Workshop");
  await expect(wood).toHaveAttribute("aria-expanded", "true");
  await wood.press("Home");
  await page.keyboard.press("Enter");
  await expect(row(page, "Electrical & Electronics Lab")).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByRole("main").getByRole("link", { name: "Book a visit" })).toHaveAttribute("href", "/contact?topic=facilities");
});
