import { expect, test, type Page } from "@playwright/test";
import { chooseReviewVariant } from "./review-variant";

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
  const before = (await metal.boundingBox())!;
  expect(before.y).toBe((await first.boundingBox())!.y);
  expect(before.x).toBeGreaterThan((await first.boundingBox())!.x);
  for (const word of await page.locator(".plate-word").all()) {
    await expect(word).toHaveCSS("writing-mode", "vertical-rl");
    await expect(word).toHaveText(/^\S+$/);
  }
  await expect(metal).toHaveAttribute("aria-expanded", "false");

  await metal.click();
  await expect(metal).toHaveAttribute("aria-expanded", "true");
  await expect(first).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("#metalworking-panel img"))
    .toHaveAttribute("alt", "A bench drill press on a timber bench");
  await expect(first.locator(".plate-word")).toBeVisible();
  expect((await first.boundingBox())!.width).toBeLessThan(before.width);
  expect((await metal.boundingBox())!.x).toBeLessThan(before.x);
  const panel = page.locator("#metalworking-panel");
  await expect(panel.locator("img")).toHaveCSS("object-fit", "contain");
  await expect(panel.locator(".plate-copy")).toHaveCSS("background-color", "rgb(255, 255, 255)");
  const photo = (await panel.locator("img").boundingBox())!;
  expect(photo.x + photo.width).toBeLessThanOrEqual((await panel.locator(".plate-copy").boundingBox())!.x + 1);
  expect((await row(page, "Co-Working").boundingBox())!.x).toBeLessThan(photo.x);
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
  await expect(page.getByRole("main").getByRole("link", { name: "Book a visit" })).toHaveCount(0);
  await expect(page.locator(".studio-visit .discover")).toHaveText("See it for yourself");
  await expect(page.getByRole("main").getByRole("link", { name: "See it for yourself" })).toHaveAttribute("href", "/contact?topic=facilities");
});

test("query selection survives arrow focus and rapid switches settle on the last choice", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/studio?facility=robotics");
  const robot = row(page, "Robotics");
  await expect(robot).toHaveAttribute("aria-expanded", "true");
  await robot.press("ArrowRight");
  await expect(row(page, "3D Printing")).toBeFocused();
  await expect(robot).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Enter");
  await page.keyboard.press("ArrowLeft");
  await page.keyboard.press("Enter");
  await expect(page.locator(".plate-index [aria-expanded=true]")).toHaveCount(1);
  await expect(robot).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#robotics-panel .plate-copy")).toHaveCSS("opacity", "1");
});

test("query selection stays open when a later hash is not a facility", async ({ page }) => {
  await page.goto("/studio?facility=robotics");
  const robot = row(page, "Robotics");
  await expect(robot).toHaveAttribute("aria-expanded", "true");

  await row(page, "Woodworking Workshop").click();
  await expect(row(page, "Woodworking Workshop")).toHaveAttribute("aria-expanded", "true");
  await page.evaluate(() => { location.hash = "main"; });
  await expect(row(page, "Woodworking Workshop")).toHaveAttribute("aria-expanded", "true");
});

test("step shows static mixed photos under reduced motion and advances in view", async ({ page }) => {
  await page.goto("/studio");
  const grid = page.locator(".studio-grid");
  await grid.scrollIntoViewIfNeeded();
  await expect(grid.locator("img")).toHaveCount(5);
  const lead = grid.locator("img").first();
  const initial = await lead.getAttribute("alt");
  expect((await lead.boundingBox())!.width).toBeGreaterThan((await grid.locator("img").nth(1).boundingBox())!.width);
  await page.getByRole("button", { name: "Next photos" }).click();
  await expect(lead).not.toHaveAttribute("alt", initial!);
  await page.getByRole("button", { name: "Previous photos" }).click();
  await expect(lead).toHaveAttribute("alt", initial!);
  await expect(page.getByRole("button", { name: "Pause gallery" })).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(grid.locator("img")).toHaveCount(10);
  await expect(lead).not.toHaveAttribute("alt", initial!, { timeout: 10000 });
  await page.getByRole("button", { name: "Pause gallery" }).click();
  await expect(grid.locator("img")).toHaveCount(5);
  await page.getByRole("button", { name: "Play gallery" }).click();
  await expect(grid.locator("img")).toHaveCount(10);
  await page.evaluate(() => {
    Object.defineProperty(document, "hidden", { value: true, configurable: true });
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await expect(grid.locator("img")).toHaveCount(5);
  await page.evaluate(() => {
    Reflect.deleteProperty(document, "hidden");
    document.dispatchEvent(new Event("visibilitychange"));
  });
  await expect(grid.locator("img")).toHaveCount(10);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await expect(grid.locator("img")).toHaveCount(5);
});

test("review marquee responds to dragging and releases with momentum", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/studio");
  await chooseReviewVariant(page, "studio-photos", "marquee");
  const rail = page.locator(".studio-marquee");
  await rail.scrollIntoViewIfNeeded();
  const strip = rail.locator(":scope > div");
  await expect(strip).toHaveAttribute("style", /translate3d/);
  const { x, y, width, height } = (await rail.boundingBox())!;
  await page.mouse.move(x + width / 2, y + height / 2);
  await page.mouse.down();
  const left = (await strip.boundingBox())!.x;
  await page.mouse.move(x + width / 4, y + height / 2, { steps: 5 });
  expect((await strip.boundingBox())!.x).toBeLessThan(left - width / 5);
  const dragged = (await strip.boundingBox())!.x;
  await page.mouse.up();
  await expect.poll(async () => (await strip.boundingBox())!.x).toBeLessThan(dragged);
  await chooseReviewVariant(page, "studio-photos", "step");
  await expect(page.locator(".studio-grid")).toBeVisible();
});
