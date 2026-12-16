import { expect, test } from "@playwright/test";

test("newsletter controls reach the last book", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/media");
  const shelf = page.locator("#newsletters");
  const row = shelf.locator(".book-track");
  const next = shelf.getByRole("button", { name: "Next newsletter" });
  const prev = shelf.getByRole("button", { name: "Previous newsletter" });
  await expect(prev).toBeDisabled();
  await next.click();
  await expect.poll(() => row.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
  await expect(prev).toBeEnabled();
  const count = await row.getByRole("button").count();
  for (let i = 1; i < count; i++) {
    const remaining = await row.evaluate((el) => el.scrollWidth - el.clientWidth - el.scrollLeft);
    if (remaining <= 1) break;
    await next.click();
  }
  await expect(next).toBeDisabled();
  const rightGap = await row.evaluate((el) =>
    el.getBoundingClientRect().right - el.lastElementChild!.getBoundingClientRect().right
  );
  expect(Math.abs(rightGap)).toBeLessThanOrEqual(1);
  await prev.click();
  await expect(next).toBeEnabled();
  const cover = row.getByRole("button", { name: /First bootcamp/ });
  await cover.click();
  const reader = page.getByRole("dialog", { name: /First bootcamp/ });
  await expect(reader).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(reader).toBeHidden();
  await expect(cover).toBeFocused();
});

test("phone shelf opens a story and restores focus", async ({ page }) => {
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
  await expect(reader.getByRole("link", { name: "Read the full story" })).toHaveAttribute("href", "/media/graduation-2025");
  await page.keyboard.press("Escape");
  await expect(reader).toBeHidden();
  await expect(books.first()).toBeFocused();
});

test("desktop shelf glides two places on rapid input and keeps the covers facing forward", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/media");
  const row = page.locator(".book-track");
  const books = row.locator(".book");
  await expect(books.first()).toHaveAttribute("data-lead", "");
  await row.evaluate((el) => {
    el.addEventListener("scroll", () => {
      if (Math.abs(Number(el.style.getPropertyValue("--turn"))) > .01) el.dataset.turned = "yes";
    });
  });
  await page.getByRole("button", { name: "Next newsletter" }).dblclick();
  await expect(row).toHaveAttribute("data-turned", "yes");
  await expect(books.nth(2)).toHaveAttribute("data-lead", "");
  await expect.poll(() => row.evaluate((el) => el.style.getPropertyValue("--turn"))).toBe("0");
  await expect(books.nth(5)).toBeInViewport({ ratio: .95 });
  await books.nth(2).focus();
  await page.keyboard.press("ArrowRight");
  await expect(books.nth(3)).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(books.nth(3)).toBeFocused();
});
