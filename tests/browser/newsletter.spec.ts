import { expect, test } from "@playwright/test";

test("both arrows loop through uniform covers and image-free issues open directly", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/media");
  const books = page.locator(".book");
  const next = page.getByRole("button", { name: "Next newsletter" });
  const prev = page.getByRole("button", { name: "Previous newsletter" });
  const count = await books.count();
  await prev.click();
  await expect(books.last()).toBeInViewport({ ratio: .99 });
  await prev.click();
  const cover = books.filter({ hasText: /First bootcamp/i });
  await expect(cover.locator(".book-mark")).toBeVisible();
  await cover.click();
  const reader = page.getByRole("dialog", { name: /First bootcamp/i });
  await expect(reader).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(reader).toBeHidden();
  await expect(cover).toBeFocused();
  await next.click();
  for (let i = 0; i < count; i++) {
    await next.click();
    const book = books.nth(i);
    await expect(book).toBeInViewport({ ratio: .99 });
    const frame = await book.locator(".book-cover").boundingBox();
    expect(frame!.width / frame!.height).toBeCloseTo(4 / 3, 2);
    await book.locator("img").evaluate((img: HTMLImageElement) => img.decode());
  }
});

test("phone shelf opens the full story and restores focus", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/media");
  const books = page.locator("#newsletters .book");
  await books.first().scrollIntoViewIfNeeded();
  await expect(books.nth(1)).toBeInViewport();
  await expect(books.nth(1)).not.toBeInViewport({ ratio: 0.5 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await books.first().click();
  const reader = page.getByRole("dialog", { name: /A landmark graduation/ });
  await expect(reader.getByRole("heading")).toHaveText(await books.first().locator(".book-title").innerText());
  await expect(reader).toContainText("Eight fellows, based in Kenya and Rwanda");
  await page.keyboard.press("Escape");
  await expect(reader).toBeHidden();
  await expect(books.first()).toBeFocused();
});

test("rapid steps and keyboard navigation keep the correct issue through Back", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/media");
  const books = page.locator(".book");
  await page.getByRole("button", { name: "Next newsletter" }).dblclick();
  await page.keyboard.press("Shift+Tab");
  await expect(books.nth(2)).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(books.nth(3)).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/story=susan-externship/);
  await page.goBack();
  await expect(page.getByRole("dialog")).toBeHidden();
  await expect(books.nth(3)).toBeFocused();
});

test("the desktop reader fills the photo column while only the article moves", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/media?story=graduation-2025");
  const reader = page.getByRole("dialog");
  const photo = reader.getByRole("img");
  const original = await photo.boundingBox();
  expect(original!.height).toBeCloseTo((await reader.boundingBox())!.height, 0);
  const title = reader.getByRole("heading");
  const before = await title.boundingBox();
  await reader.getByRole("region").evaluate((region) => { region.scrollTop = region.scrollHeight; });
  expect((await title.boundingBox())!.y).toBeLessThan(before!.y);
  expect(await photo.boundingBox()).toEqual(original);
  await page.keyboard.press("Escape");
  await page.locator("#events button").first().click();
  await expect(reader.getByRole("link", { name: "View on LinkedIn" })).toBeVisible();
  await page.goBack();
  await expect(reader).toBeHidden();
});
