import { expect, test } from "@playwright/test";

test("mobile menu opens, accepts keyboard focus and closes with Escape", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 720 });
  await page.goto("/");

  const openMenu = page.getByRole("button", { name: "Open menu", exact: true });
  const sheet = page.getByRole("navigation", { name: "Main", exact: true });
  const about = sheet.getByRole("link", { name: "About Us", exact: true });

  await expect(sheet).toBeHidden();
  await openMenu.click();
  await expect(about).toBeVisible();
  await expect(about).toHaveAttribute("href", "/about");
  await page.keyboard.press("Tab");
  await expect(about).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(sheet).toBeHidden();
  await expect(openMenu).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.locator("main :focus")).toHaveCount(1);
});

test("Ctrl+K finds the Fellowship and Enter preselects its enquiry reason", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  await page.keyboard.press("Control+k");

  const dialog = page.getByRole("dialog", { name: "Search the site" });
  await expect(dialog).toBeVisible();
  const search = dialog.getByRole("combobox", { name: "Search pages and contact options" });
  await expect(search).toBeFocused();
  await page.keyboard.type("fell");
  await expect(dialog.getByRole("option")).toHaveText([/Fellowship/]);

  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/contact?topic=fellowship");
  const reason = page.getByRole("combobox", { name: "What is your enquiry about?" });
  await expect(reason).toBeVisible();
  await expect(reason).toHaveValue("fellowship");
});

test("main navigation marks a current page and a current section", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  const nav = page.getByRole("navigation", { name: "Main", exact: true });

  await page.goto("/about");
  await expect(nav.getByRole("link", { name: "About Us" })).toHaveAttribute("aria-current", "page");

  await page.goto("/media/fellowship-2025-launch");
  await expect(page.getByRole("heading", { level: 1, name: /Fellowship 2025/ })).toBeVisible();
  await expect(nav.getByRole("link", { name: "Media" })).toHaveAttribute("aria-current", "true");
});

test("Book a visit opens the facilities enquiry page", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");

  const visit = page.getByRole("banner").getByRole("link", { name: "Book a visit" });
  await expect(visit).toHaveAttribute("href", "/contact?topic=facilities");
  await visit.click();
  await expect(page).toHaveURL("/contact?topic=facilities");
  await expect(page.getByRole("heading", { level: 1, name: "Talk to the team" })).toBeVisible();
});

for (const path of ["/", "/about", "/studio", "/media", "/contact"]) {
  test(`${path} fits a 375px viewport without horizontal scroll`, async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 720 });
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

    const { scrollWidth, viewportWidth } = await page.evaluate(async () => {
      await document.fonts.ready;
      return { scrollWidth: document.documentElement.scrollWidth, viewportWidth: window.innerWidth };
    });
    expect(scrollWidth).toBeLessThanOrEqual(viewportWidth);
  });
}

test("the first-load splash is suppressed with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".splash")).toHaveCSS("display", "none");
});

// 2026-12-12 (M5): the bar broke labels over two lines as it condensed past the hero.
for (const width of [1024, 1280, 1440]) {
  test(`nav labels stay on one line while the bar condenses at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    for (const y of [0, 20, 40, 80, 200]) {
      await page.evaluate((top) => window.scrollTo(0, top), y);
      await page.waitForTimeout(450);
      const heights = await page.locator(".nav-link:visible").evaluateAll((links) => links.map((link) => link.getBoundingClientRect().height));
      expect(Math.max(...heights)).toBeLessThanOrEqual(46);
    }
  });
}

test("the hero moves between photographs with dots, not a counter or arrows", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  const dots = page.getByRole("group", { name: "Choose a photograph" }).getByRole("button", { name: /^Photograph \d of \d$/ });
  await expect(dots).toHaveCount(4);
  await expect(page.getByText(/^\d of \d$/)).toHaveCount(0);
  await dots.nth(2).click();
  await expect(dots.nth(2)).toHaveAttribute("aria-current", "true");
});
