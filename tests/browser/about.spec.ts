import { expect, test } from "@playwright/test";
import { chooseReviewVariant } from "./review-variant";

for (const width of [320, 390, 800, 1440]) {
  test(`About hero and team at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/about");
    await page.evaluate(() => document.fonts.ready);
    const hero = page.locator(".page-intro");
    const title = hero.getByRole("heading", { level: 1 });
    await expect(title).toHaveText("About");
    await expect(hero.getByText("MedTech Accelerator, Kenyatta University")).toBeVisible();
    await expect(hero.getByRole("img")).toHaveAttribute("src", /laptop-demo/);
    for (const size of [180, 240]) {
      if (size === 240) await chooseReviewVariant(page, "hero-texture", "second");
      const texture = await hero.evaluate((el) => {
        const style = getComputedStyle(el, "::after");
        return [style.backgroundSize, style.backgroundImage];
      });
      expect(texture[0]).toBe(`${size}px ${size}px`);
      expect(texture[1]).toContain("feTurbulence");
      expect(await title.evaluate((el) =>
        el.clientHeight <= Math.ceil(parseFloat(getComputedStyle(el).lineHeight)) && el.scrollWidth <= el.clientWidth
      )).toBe(true);
    }
    await expect(page.locator("#fellows img")).toHaveCount(4);
    await expect(page.locator("#fellows .fellows-set")).toHaveCount(0);
    await expect(page.locator(".inner-fellowship img")).toHaveAttribute("src", /eab-team/);
    const grid = page.locator(".team-grid").last();
    await expect(grid.getByRole("img", { name: /Fidelis Kilonzo/ })).toHaveAttribute("src", /fidelis-kilonzo/);
    expect(await grid.evaluate((el) => {
      const cards = Array.from(el.children, (child) => child.getBoundingClientRect());
      const last = cards.at(-1)!;
      const first = cards.find((card) => card.top === last.top)!;
      const bounds = el.getBoundingClientRect();
      return Math.abs(first.left - bounds.left - (bounds.right - last.right));
    })).toBeLessThan(1);
  });
}

test("the existing introduction precedes the mission and vision cards", async ({ page }) => {
  await page.goto("/about");
  const mission = page.getByRole("heading", { name: "Our mission" });
  const vision = page.getByRole("heading", { name: "Our vision" });
  const intro = page.locator(".about-introduction");
  await expect(intro.locator("strong")).toHaveCount(4);
  await expect(intro).toBeVisible();
  for (const heading of [mission, vision]) {
    const card = heading.locator("..");
    const box = (await card.boundingBox())!;
    const paragraph = (await intro.boundingBox())!;
    expect(paragraph.y + paragraph.height).toBeLessThan(box.y);
  }
  await expect(page.getByText(/^Our aim is a lasting health technology/)).toHaveCount(0);
});

for (const mode of ["hover", "click"]) {
  test(`Core values with ${mode} selection`, async ({ page }) => {
    await page.goto("/about");
    if (mode === "click") await chooseReviewVariant(page, "values", "click");
    const wheel = page.getByRole("group", { name: "Core values" });
    const first = wheel.getByRole("button", { name: "Inclusivity" });
    const second = wheel.getByRole("button", { name: "Diligence" });
    const detail = page.locator(".value-detail:visible");
    await wheel.scrollIntoViewIfNeeded();
    const before = (await wheel.boundingBox())!;
    expect(Math.abs(before.x + before.width / 2 - page.viewportSize()!.width / 2)).toBeLessThan(1);
    await first.getByText("Inclusivity").hover();
    if (mode === "click") {
      await expect(detail).toHaveCount(0);
      await first.getByText("Inclusivity").click();
      await expect(first).toHaveCSS("outline-style", "none");
      await expect(first).toHaveCSS("box-shadow", "none");
      await page.mouse.move(1, 1);
    }
    await expect(first).toHaveAttribute("aria-pressed", "true");
    await expect(detail).toContainText("Inclusivity");
    await expect.poll(async () => (await wheel.boundingBox())!.x).toBeLessThan(before.x - before.width * .45);
    await second.focus();
    if (mode === "click") {
      await expect(detail).toContainText("Inclusivity");
      await page.keyboard.press("Space");
    }
    await expect(detail).toHaveCount(1);
    await expect(detail).toContainText("Diligence");
    await expect(first).toHaveAttribute("aria-pressed", "false");
    await page.keyboard.press("Escape");
    await expect(detail).toHaveCount(0);
    await expect(second).toBeFocused();
    await expect(second.locator(":scope > path").nth(1)).toHaveCSS("stroke-width", "6px");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(wheel).toHaveCSS("transition-duration", /^(0s|1e-05s)$/);
    await page.keyboard.press("Enter");
    await expect(detail).toContainText("Diligence");
  });
}

test.describe("touch", () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 } });

  test("the default wheel opens a description when tapped", async ({ page }) => {
    await page.goto("/about");
    const wheel = page.getByRole("group", { name: "Core values" });
    const value = wheel.getByRole("button", { name: "Inclusivity" });
    await wheel.scrollIntoViewIfNeeded();
    const before = (await wheel.boundingBox())!;
    await value.getByText("Inclusivity").tap();
    await expect(value).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByText("Open to every innovator, whatever their background.")).toBeVisible();
    await expect.poll(async () => (await wheel.boundingBox())!.x).toBeLessThan(before.x);
  });
});
