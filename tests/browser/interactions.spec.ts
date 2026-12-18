import { expect, test } from "@playwright/test";

const open = "inset(-4px -1px)";

test("plucked underline shows on pointer hover and on keyboard focus, without moving the layout", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  const link = page.getByRole("navigation", { name: "Footer" }).getByRole("link").first();
  const line = link.locator(".pluck-line");
  await link.scrollIntoViewIfNeeded();
  await expect(line).toHaveCSS("clip-path", /inset\(-4px (?!-1px)/);

  const before = await link.boundingBox();
  const box = before!;
  await page.mouse.move(box.x + 2, box.y + box.height / 2);
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 4 });
  await expect(link).toHaveAttribute("data-plucked", "");
  await expect(line).toHaveCSS("clip-path", open);
  expect(await link.boundingBox()).toEqual(before);

  await page.mouse.move(2, 2);
  await expect(link).not.toHaveAttribute("data-plucked", "");
  await expect(line).not.toHaveCSS("clip-path", open);

  await link.focus();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await expect(link).toBeFocused();
  await expect(line).toHaveCSS("clip-path", open);
});

test("discover link fills on hover and on keyboard focus, and shows a focus ring", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/about");
  const link = page.getByRole("link", { name: "See the studio" });
  const fill = link.locator(".discover-fill");
  await link.scrollIntoViewIfNeeded();
  const rest = (await fill.boundingBox())!.width;

  await link.hover();
  await expect.poll(async () => (await fill.boundingBox())!.width).toBeGreaterThan(rest * 2);
  await expect(link.locator(".discover-text")).toHaveCSS("color", "rgb(255, 255, 255)");

  await page.mouse.move(2, 2);
  await expect.poll(async () => (await fill.boundingBox())!.width).toBeLessThan(rest + 2);

  await link.focus();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await expect(link).toBeFocused();
  await expect.poll(async () => (await fill.boundingBox())!.width).toBeGreaterThan(rest * 2);
  const card = page.locator(".service-card", { has: link });
  await expect(card).toHaveCSS("outline-style", "solid");
  await expect(card).toHaveCSS("outline-width", "2px");
});

test("reduced motion keeps both interactions, without transitions", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/about");
  const link = page.getByRole("link", { name: "See the studio" });
  await expect(link.locator(".discover-fill")).toHaveCSS("transition-duration", /^(0s|1e-05s)$/);
  await link.focus();
  await page.keyboard.press("Shift+Tab");
  await page.keyboard.press("Tab");
  await expect(link.locator(".discover-text")).toHaveCSS("color", "rgb(255, 255, 255)");
});
