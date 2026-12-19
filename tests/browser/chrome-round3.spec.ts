import { expect, test } from "@playwright/test";
import { chooseReviewVariant } from "./review-variant";

test("the complete mark clears the round badges and the footer keeps all contact links", async ({ page }) => {
  await page.goto("/");
  const footer = page.locator("footer");
  await footer.scrollIntoViewIfNeeded();
  await expect(footer.locator(".footer-brand")).toHaveText("MedTech");
  await expect(footer.locator("a[href^='tel:'] .pluck-text")).toHaveCount(2);
  await expect(footer.locator(".footer-hours")).toBeVisible();
  await expect(footer.locator("a.footer-link:not(.pluck)")).toHaveCount(0);
  await page.evaluate(() => { document.documentElement.dataset.fellowshipPending = ""; });
  const marks = page.locator(".logo-spin img, .footer-mark, .fellowship-status img");
  await expect(marks).toHaveCount(3);
  for (const mark of await marks.all()) {
    await expect(mark).toHaveAttribute("src", "/brand/medtech-mark.svg");
    const clearance = await mark.evaluate(async (img: HTMLImageElement) => {
      await img.decode();
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 320;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0);
      const { data } = ctx.getImageData(0, 0, 320, 320);
      const width = img.clientWidth - 2 * parseFloat(getComputedStyle(img).paddingLeft);
      const radius = (img.closest(".logo-spin")?.clientWidth ?? img.clientWidth) / 2;
      let margin = radius;
      for (let i = 0; i < 320 * 320; i++) {
        if (!data[i * 4 + 3]) continue;
        const x = i % 320;
        const y = Math.floor(i / 320);
        if (!x || !y || x === 319 || y === 319) return 0;
        margin = Math.min(margin, radius - Math.hypot(x - 159.5, y - 159.5) * width / 320);
      }
      return margin;
    });
    expect(clearance).toBeGreaterThan(0);
  }
});

test("mobile footer keeps the final links paired and contact details in bounds", async ({ page }) => {
  await page.goto("/");
  for (const width of [320, 375]) {
    await page.setViewportSize({ width, height: 800 });
    const footer = page.locator("footer");
    await expect(footer.locator(".footer-phones")).toBeVisible();
    await expect(footer.locator(".footer-online")).toBeVisible();
    expect(await footer.evaluate((node) => {
      const links = node.querySelectorAll(".footer-pages a");
      return links[3].getBoundingClientRect().top === links[4].getBoundingClientRect().top &&
        node.scrollWidth <= node.clientWidth;
    })).toBe(true);
  }
});

for (const variant of ["circle", "curtain"] as const) {
  test(`theme ${variant} reveals from the logo and accepts a second toggle`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light", reducedMotion: "no-preference" });
    await page.goto("/");
    await chooseReviewVariant(page, "theme-pour", variant);
    await page.evaluate(() => {
      const root = document.documentElement;
      root.dataset.seen = "";
      document.addEventListener("animationstart", (event) => {
        if (event.animationName.startsWith("theme-")) root.dataset.seen += event.animationName;
      });
    });
    const toggle = page.locator(".nav-island-inner > .theme-toggle");
    await toggle.click();
    const root = page.locator("html");
    await expect(root).toHaveAttribute("data-seen", new RegExp("theme-" + variant));
    await expect(root).toHaveAttribute("data-seen", /theme-turn/);
    await toggle.click();
    await expect(root).toHaveAttribute("data-theme", "light");
    await expect(root).not.toHaveAttribute("data-pouring");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await toggle.press("Enter");
    await expect(root).toHaveAttribute("data-theme", "dark");
    await expect(root).not.toHaveAttribute("data-pouring");
  });
}

test("EAB gets a single connection and document hint after load", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('link[rel="preconnect"][href="https://eabiodesign.org/"]:not([crossorigin])')).toHaveCount(1);
  const rules = page.locator('script[type="speculationrules"]');
  await expect(rules).toHaveCount(1);
  expect(JSON.parse(await rules.innerText()).prefetch[0].urls).toEqual(["https://eabiodesign.org/"]);
});


test("review options fit a short screen and work when storage is blocked", async ({ page }) => {
  test.skip(process.env.NEXT_PUBLIC_REVIEW_VARIANTS !== "1", "Local review build only");
  await page.setViewportSize({ width: 667, height: 320 });
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() { throw new DOMException("Storage is disabled", "SecurityError"); },
    });
  });
  await page.goto("/about");
  const panel = page.locator(".review-variants");
  const summary = panel.getByText("Review options", { exact: true });
  await summary.click();
  const bounds = await panel.boundingBox();
  expect(bounds!.y).toBeGreaterThanOrEqual(0);
  expect(bounds!.y + bounds!.height).toBeLessThanOrEqual(320);
  expect((await summary.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await summary.click();
  await chooseReviewVariant(page, "hero-texture", "second");
  await chooseReviewVariant(page, "hero-texture", "first");
});
