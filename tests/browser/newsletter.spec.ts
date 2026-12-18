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
  await expect(reader.getByRole("img")).toHaveCount(0);
  await expect(reader.locator("header")).toHaveCSS("padding", "0px");
  await expect(reader.locator("header")).toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await expect(reader.locator(".story-paper")).toHaveCSS("scale", "none");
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

for (const [width, diameter] of [[390, 48], [1440, 56]]) {
  test(`shelf controls at ${width}px sit below the cards and advance a single issue`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/media");
    const shelf = page.locator(".bookshelf");
    await shelf.scrollIntoViewIfNeeded();
    const row = (await shelf.locator(".book-window").boundingBox())!;
    const previous = (await shelf.locator(".book-prev").boundingBox())!;
    const next = shelf.locator(".book-next");
    const right = (await next.boundingBox())!;
    expect(previous.width).toBe(diameter);
    expect(right.height).toBe(diameter);
    expect(previous.y).toBeGreaterThanOrEqual(row.y + row.height);
    expect(right.y).toBe(previous.y);
    expect((previous.x + right.x + right.width) / 2).toBeCloseTo(row.x + row.width / 2, 0);
    const books = shelf.locator(".book");
    const start = (await books.first().boundingBox())!;
    for (const issue of [1, 2]) {
      await next.click();
      await expect.poll(async () => (await books.nth(issue).boundingBox())!.x).toBeCloseTo(start.x, 0);
    }
  });
}

test("a second press continues from the rendered position during the 480ms glide", async ({ page }) => {
  await page.goto("/media");
  await page.locator(".bookshelf").scrollIntoViewIfNeeded();
  const motion = await page.locator(".book-next").evaluate(async (button: HTMLButtonElement) => {
    const track = document.querySelector(".book-track")!;
    const incoming = track.children[1];
    const x = () => incoming.getBoundingClientRect().x;
    const start = x();
    const press = async () => {
      button.click();
      await Promise.resolve();
      const [animation] = track.getAnimations();
      animation.pause();
      animation.currentTime = 0;
      return animation;
    };
    const first = await press();
    const duration = first.effect!.getTiming().duration;
    first.currentTime = 100;
    const middle = x();
    const second = await press();
    const resumed = x();
    second.finish();
    return { start, duration, middle, resumed, end: x() };
  });
  expect(motion.duration).toBe(480);
  expect(motion.middle).toBeLessThan(motion.start);
  expect(motion.resumed).toBeCloseTo(motion.middle, 1);
  expect(motion.end).toBeLessThan(motion.resumed);
});
