import { expect, test } from "@playwright/test";

test("newsletter controls reach the last book", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/media");
  const shelf = page.locator("#newsletter-shelf");
  const next = shelf.getByRole("button", { name: "Next newsletter" });
  const prev = shelf.getByRole("button", { name: "Previous newsletter" });
  await expect(prev).toBeVisible();
  await next.click();
  await expect(shelf).toHaveAttribute("data-active", "1");
  const cover = shelf.getByRole("button", { name: /First bootcamp/ });
  await next.click();
  await expect(shelf).toHaveAttribute("data-active", "2");
  await shelf.focus();
  await page.keyboard.press("ArrowLeft");
  await expect(shelf).toHaveAttribute("data-active", "1");
  await shelf.getByRole("button", { name: /Fellows in the field/ }).click();
  await page.keyboard.press("Escape");
  const lastBook = shelf.getByRole("button", { name: /First bootcamp/ });
  await lastBook.click();
  await expect(shelf).toHaveAttribute("data-active", "11");
  await lastBook.click();
  const reader = page.getByRole("dialog", { name: /First bootcamp/ });
  await expect(reader).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(reader).toBeHidden();
  await expect(lastBook).toBeFocused();
});

test("phone shelf opens a story and restores focus", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/media");
  const books = page.locator("#newsletter-shelf .book");
  await books.first().scrollIntoViewIfNeeded();
  await expect(books.nth(1)).toBeAttached();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await books.first().click();
  const reader = page.getByRole("dialog", { name: /A landmark graduation/ });
  await expect(reader.getByRole("heading")).toHaveText(/A landmark graduation/);
  await expect(reader.getByRole("link", { name: "Read the full story" })).toHaveAttribute("href", "/media/graduation-2025");
  await page.keyboard.press("Escape");
  await expect(reader).toBeHidden();
  await expect(books.first()).toBeFocused();
});
