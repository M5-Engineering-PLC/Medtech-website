import { expect, test } from "@playwright/test";

for (const variant of ["spread", "drop"]) {
  test(`recent events ${variant} without moving older stories`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/media");
    await page.evaluate((value) => document.documentElement.dataset.vEvents = value, variant);
    const stack = page.getByRole("list", { name: "Recent events" });
    const buttons = stack.getByRole("button");
    await expect(buttons).toHaveCount(3);
    await expect(buttons.first()).toHaveAccessibleName("Industry seminar with Isaiah Okoth");
    await page.mouse.move(0, 0);
    await buttons.first().scrollIntoViewIfNeeded();
    const cards = stack.getByRole("listitem");
    const older = page.locator(".media-event-list");
    const initial = await older.boundingBox();
    const front = (await cards.first().boundingBox())!;
    const left = (await cards.nth(1).boundingBox())!;
    expect(left.x + left.width).toBeGreaterThan(front.x);
    await buttons.first().hover();
    await expect.poll(async () => {
      const second = (await cards.nth(1).boundingBox())!;
      const third = (await cards.last().boundingBox())!;
      return variant === "spread"
        ? second.x + second.width < front.x && third.x > front.x + front.width
        : second.y > front.y + front.height && third.y > second.y + second.height;
    }).toBe(true);
    expect(await older.boundingBox()).toEqual(initial);
    await buttons.last().focus();
    await page.mouse.move(0, 0);
    await page.keyboard.press("Enter");
    await expect(page.getByRole("dialog", { name: /EsidAI/ })).toBeVisible();
    await expect(page.locator(".media-event-stack")).toHaveAttribute("data-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(buttons.last()).toBeFocused();
    await older.getByRole("button").first().click();
    await expect(page.getByRole("dialog", { name: /InnoHeza/ })).toBeVisible();
  });
}

test.describe("touch", () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  test("first tap unfolds recent events and second tap opens the story", async ({ page }) => {
    await page.goto("/media");
    const stack = page.getByRole("list", { name: "Recent events" });
    await stack.getByRole("button").first().tap();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await stack.getByRole("button").nth(1).tap();
    await expect(page.getByRole("dialog", { name: /Cyan Brown/ })).toBeVisible();
  });
});
