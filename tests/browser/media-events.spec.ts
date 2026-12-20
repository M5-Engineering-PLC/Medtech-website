import { expect, test, type Locator } from "@playwright/test";
import { chooseReviewVariant } from "./review-variant";

async function expectOneCardRow(stack: Locator) {
  const extraHeight = await stack.evaluate((list: HTMLUListElement) => {
    const { paddingTop, paddingBottom } = getComputedStyle(list);
    const front = list.firstElementChild as HTMLElement;
    return list.offsetHeight - front.offsetHeight - parseFloat(paddingTop) - parseFloat(paddingBottom);
  });
  expect(Math.abs(extraHeight)).toBeLessThanOrEqual(1);
}

for (const variant of ["spread", "drop"] as const) {
  test(`events ${variant} into one grid including older stories`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/media");
    await chooseReviewVariant(page, "events", variant);
    const stack = page.getByRole("list", { name: "Events" });
    const buttons = stack.getByRole("button");
    await expect(buttons).toHaveCount(3);
    await expect(buttons.first()).toHaveAccessibleName("Industry seminar with Isaiah Okoth");
    await page.mouse.move(0, 0);
    await buttons.first().scrollIntoViewIfNeeded();
    const cards = stack.getByRole("listitem");
    await expectOneCardRow(stack);
    await expect(stack.locator("li:nth-child(4)")).toBeHidden();
    await stack.hover();
    await expect(buttons).toHaveCount(10);
    await expect.poll(async () => {
      const front = (await cards.first().boundingBox())!;
      const second = (await cards.nth(1).boundingBox())!;
      const third = (await cards.nth(2).boundingBox())!;
      const older = (await cards.nth(3).boundingBox())!;
      return (variant === "spread"
        ? front.x + front.width < second.x && second.x + second.width < third.x
        : second.y > front.y + front.height && third.y > second.y + second.height)
        && older.y > third.y + third.height;
    }).toBe(true);
    await buttons.nth(2).click();
    await expect(page.getByRole("dialog", { name: /EsidAI/ })).toBeVisible();
    await page.keyboard.press("Escape");

    await buttons.first().focus();
    await page.mouse.move(0, 0);
    await page.keyboard.press("Tab");
    await expect(buttons.nth(1)).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(buttons.nth(2)).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("dialog", { name: /EsidAI/ })).toBeVisible();
    await expect(page.locator(".media-event-stack")).toHaveAttribute("data-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(buttons.nth(2)).toBeFocused();
    await buttons.nth(3).click();
    await expect(page.getByRole("dialog", { name: /InnoHeza/ })).toBeVisible();
  });
}

test.describe("touch", () => {
  test.use({ hasTouch: true, viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  test("first tap unfolds recent events and second tap opens the story", async ({ page }) => {
    await page.goto("/media");
    const stack = page.getByRole("list", { name: "Events" });
    await stack.getByRole("button").first().tap();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await stack.getByRole("button").nth(1).tap();
    await expect(page.getByRole("dialog", { name: /Cyan Brown/ })).toBeVisible();
  });

  test("drop occupies one row and folds on an outside touch pointerdown", async ({ page }) => {
    await page.goto("/media");
    await chooseReviewVariant(page, "events", "drop");
    const stack = page.getByRole("list", { name: "Events" });
    const buttons = stack.getByRole("button");
    const heading = page.locator("#events").getByRole("heading").first();
    await expectOneCardRow(stack);

    await buttons.first().tap();
    await expect(stack).toHaveAttribute("data-expanded", "true");
    // Exercise pointerdown without the focus change that can follow a tap.
    await heading.dispatchEvent("pointerdown", { bubbles: true, pointerType: "touch" });
    await expect(stack).not.toHaveAttribute("data-expanded", "true");
    await expectOneCardRow(stack);

    await buttons.first().tap();
    await buttons.nth(2).tap();
    await expect(page.getByRole("dialog", { name: /EsidAI/ })).toBeVisible();
  });
});
