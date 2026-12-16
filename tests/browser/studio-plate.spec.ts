import { expect, test, type Page } from "@playwright/test";

test.use({ reducedMotion: "reduce" });

const row = (page: Page, name: string) => page.locator(".plate-index").getByRole("button", { name });
const noHorizontalOverflow = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth);

test("a facility row opens alone and swaps the specimen photograph", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/studio");
  const first = row(page, "Electrical & Electronics Lab");
  const metal = row(page, "Metalworking");
  await expect(first).toHaveAttribute("aria-expanded", "true");
  await expect(metal).toHaveAttribute("aria-expanded", "false");

  await metal.click();
  await expect(metal).toHaveAttribute("aria-expanded", "true");
  await expect(first).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator(".plate-specimen-photo[data-active] img"))
    .toHaveAttribute("alt", "A bench drill press on a timber bench");
  await expect(page.locator(".plate-tag")).toContainText("02");
  await expect(page.locator("#metalworking-panel")).toContainText("Milling machines");

  // Clicking the open row keeps it open; arrow keys move between rows.
  await metal.click();
  await expect(metal).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("ArrowDown");
  await expect(row(page, "CNC Machining & Laser Cutting")).toBeFocused();
  expect(await noHorizontalOverflow(page)).toBe(true);
});

test("on a phone the photograph opens inside the open row", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/studio");
  await expect(page.locator(".plate-specimen")).toBeHidden();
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
  const tag = page.locator(".plate-tag");
  await row(page, "Metalworking").click();
  await expect(row(page, "Metalworking")).toHaveAttribute("aria-expanded", "true");
  await expect(tag).toContainText("Electronics");
  await row(page, "Robotics").click();
  await expect(tag).toContainText("Robotics");
  release();
  await page.locator(".plate-specimen-photo img").nth(1).evaluate((image: HTMLImageElement) => image.decode());
  await expect(tag).toContainText("Robotics");
  await expect(page.locator(".plate-specimen-photo[data-active] img")).toHaveAttribute("alt", /robot car/);
});
