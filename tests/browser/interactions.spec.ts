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

test("Home links to the service cards on About", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#what-we-do")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "What we do" })).toHaveAttribute("href", "/about#what-we-do");
});

test(`all service cards on About reveal copy without moving the links or zooming the photo`, async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/about");
  const cards = page.locator("#what-we-do .service-card");
  await expect(cards).toHaveCount(3);
  for (const [index, photo] of ["3d-print-detail", "bootcamp-room", "park-standing"].entries()) {
    const card = cards.nth(index);
    const copy = card.locator("p");
    const image = card.locator("img");
    const link = card.getByRole("link");
    await expect(link).toBeVisible();
    await expect(link).toHaveClass(/discover/);
    await expect(image).toHaveAttribute("src", new RegExp(photo));
    await link.scrollIntoViewIfNeeded();
    await page.mouse.move(2, 2);
    await expect(copy).toHaveCSS("opacity", "0");
    const before = await link.boundingBox();
    await card.hover();
    await expect(copy).toHaveCSS("opacity", "1");
    expect(await copy.evaluate(async (paragraph) => {
      await document.fonts.ready;
      const range = document.createRange();
      range.selectNodeContents(paragraph);
      return range.getClientRects().length;
    })).toBe(3);
    await expect(image).toHaveCSS("transform", "none");
    await expect(image).toHaveCSS("scale", "none");
    expect(await link.boundingBox()).toEqual(before);
    await page.mouse.move(2, 2);
    await link.focus();
    await expect(copy).toHaveCSS("opacity", "1");
    await link.blur();
    await expect(copy).toHaveCSS("opacity", "0");
  }
});

test("service card copy is immediately available on touch screens", async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  try {
    await page.goto("/about");
    for (const copy of await page.locator(".service-card-copy p").all()) {
      await expect(copy).toHaveCSS("opacity", "1");
    }
  } finally {
    await page.close();
  }
});
