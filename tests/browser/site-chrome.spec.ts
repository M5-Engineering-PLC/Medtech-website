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
  await expect(page.getByRole("button", { name: "Search the site" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.locator("main :focus")).toHaveCount(1);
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

test("the home page opens without a splash or dock", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".splash, .mobile-dock")).toHaveCount(0);
});

test("the fellowship connection warms only on Home and keeps the preconnected navigation reusable", async ({ page }) => {
  await page.goto("/about");
  await page.waitForTimeout(100);
  await expect(page.locator('link[rel="preconnect"][href="https://eabiodesign.org/"]')).toHaveCount(0);

  await page.goto("/");
  const preconnect = page.locator('link[rel="preconnect"][href="https://eabiodesign.org/"]');
  await expect(preconnect).toHaveCount(1);
  await expect(preconnect).not.toHaveAttribute("crossorigin");
});

test("the fellowship warm-up skips visitors who enable data saver", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "connection", { configurable: true, value: { saveData: true } });
  });
  await page.goto("/");
  await page.waitForTimeout(100);
  await expect(page.locator('link[rel="preconnect"][href="https://eabiodesign.org/"]')).toHaveCount(0);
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

test("hero progress advances on the live timing and holds for hover, focus and pause", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.clock.install();
  await page.goto("/");
  const controls = page.getByRole("group", { name: "Choose a photograph" });
  const dots = controls.getByRole("button", { name: /^Photograph \d of \d$/ });
  const current = controls.locator('[aria-current="true"]');
  await expect(dots.first()).toHaveAttribute("data-running", "true");
  await expect(dots.first().locator("span")).toHaveCSS("width", "28px");
  await expect(dots.nth(1).locator("span")).toHaveCSS("width", "8px");
  expect(await dots.first().locator("span").evaluate((dot) => {
    const fill = getComputedStyle(dot, "::after");
    return [fill.animationName, fill.animationDuration];
  })).toEqual(["hero-dot-fill", "6.5s"]);

  const heading = page.getByRole("heading", { level: 1 });
  const headingBefore = await heading.boundingBox();
  await page.clock.fastForward(5600);
  await expect(current).toHaveAccessibleName("Photograph 1 of 4");
  await page.clock.fastForward(1000);
  await expect(current).toHaveAccessibleName("Photograph 2 of 4");
  expect(await heading.boundingBox()).toEqual(headingBefore);

  await dots.nth(1).hover();
  await expect(current).not.toHaveAttribute("data-running");
  await expect.poll(() => current.locator("span").evaluate((dot) =>
    getComputedStyle(dot, "::after").animationPlayState)).toBe("paused");
  await page.clock.fastForward(7000);
  await expect(current).toHaveAccessibleName("Photograph 2 of 4");

  await dots.nth(1).focus();
  await page.mouse.move(2, 2);
  await page.clock.fastForward(7000);
  await expect(current).toHaveAccessibleName("Photograph 2 of 4");

  await controls.getByRole("button", { name: "Pause the slider" }).press("Enter");
  await page.getByRole("heading", { level: 1 }).click();
  await page.clock.fastForward(7000);
  await expect(current).toHaveAccessibleName("Photograph 2 of 4");
  await controls.getByRole("button", { name: "Play the slider" }).click();
  await page.getByRole("heading", { level: 1 }).click();
  await expect(current).toHaveAttribute("data-running", "true");
  await page.clock.fastForward(6600);
  await expect(current).toHaveAccessibleName("Photograph 3 of 4");
});

test("pointer selection and keyboard Play both allow hero autoplay", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.clock.install();
  await page.goto("/");
  const controls = page.getByRole("group", { name: "Choose a photograph" });
  const dots = controls.getByRole("button", { name: /^Photograph \d of \d$/ });
  const current = controls.locator('[aria-current="true"]');
  await expect(dots.first()).toHaveAttribute("data-running", "true");

  await dots.nth(1).click();
  await expect(dots.nth(1)).toBeFocused();
  await expect(dots.nth(1)).toHaveAttribute("aria-current", "true");
  await page.mouse.move(2, 2);
  await expect(current).toHaveAttribute("data-running", "true");
  await page.clock.fastForward(6500);
  await expect(current).toHaveAccessibleName("Photograph 3 of 4");

  for (let index = 0; index < 3; index++) await page.keyboard.press("Tab");
  const pause = controls.getByRole("button", { name: "Pause the slider" });
  await expect(pause).toBeFocused();
  await page.keyboard.press("Enter");
  const play = controls.getByRole("button", { name: "Play the slider" });
  await expect(play).toBeFocused();
  await page.clock.fastForward(6500);
  await expect(current).toHaveAccessibleName("Photograph 3 of 4");

  await page.keyboard.press("Enter");
  await expect(pause).toBeFocused();
  await expect(current).toHaveAttribute("data-running", "true");
  await page.clock.fastForward(6500);
  await expect(current).toHaveAccessibleName("Photograph 4 of 4");
});

test("hero autoplay holds while the tab is hidden and resumes at the same point", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.clock.install();
  await page.goto("/");
  const controls = page.getByRole("group", { name: "Choose a photograph" });
  const current = controls.locator('[aria-current="true"]');
  const setVisibility = (state: DocumentVisibilityState) => page.evaluate((visibilityState) => {
    Object.defineProperty(document, "visibilityState", { configurable: true, value: visibilityState });
    document.dispatchEvent(new Event("visibilitychange"));
  }, state);

  await expect(current).toHaveAttribute("data-running", "true");
  await page.clock.fastForward(4000);
  await setVisibility("hidden");
  await expect.poll(() => current.locator("span").evaluate((dot) =>
    getComputedStyle(dot, "::after").animationPlayState)).toBe("paused");
  await page.clock.fastForward(7000);
  await expect(current).toHaveAccessibleName("Photograph 1 of 4");

  await setVisibility("visible");
  await expect(current).toHaveAttribute("data-running", "true");
  await page.clock.fastForward(2800);
  await expect(current).toHaveAccessibleName("Photograph 2 of 4");
});

test("portrait hero opens with the building and gives all four live-site photographs tap-sized controls", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.clock.install();
  await page.goto("/");
  const dots = page.getByRole("group", { name: "Choose a photograph" }).getByRole("button");
  await expect(dots).toHaveCount(4);
  await page.clock.fastForward(14000);
  await expect(dots.first()).toHaveAttribute("aria-current", "true");
  await expect(dots.first()).not.toHaveAttribute("data-running");
  const active = page.locator('.hero-photo[data-layer="active"] img');
  await expect.poll(() => active.evaluate((image: HTMLImageElement) => image.currentSrc)).toContain("hero-building-front");
  for (const dot of await dots.all()) {
    const box = await dot.boundingBox();
    expect(Math.min(box!.width, box!.height)).toBeGreaterThanOrEqual(44);
    await dot.click();
    await expect(dot).toHaveAttribute("aria-current", "true", { timeout: 10000 });
    await expect(active).toHaveCSS("object-fit", "cover");
    await expect(active.locator("..")).toHaveCSS("animation-name", "none");
  }
});

test("a slow hero image cannot interrupt a newer selection", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  let release = () => {};
  const delayed = new Promise<void>((resolve) => { release = resolve; });
  await page.route(/\/_next\/image\?.*hero-fra4851/, async (route) => {
    await delayed;
    await route.continue();
  });
  await page.goto("/");
  const dots = page.getByRole("group", { name: "Choose a photograph" }).getByRole("button", { name: /^Photograph \d of \d$/ });
  const active = page.locator('.hero-photo[data-layer="active"] img');
  try {
    await dots.nth(1).click();
    await expect(dots.first()).toHaveAttribute("aria-current", "true");
    await dots.last().click();
    await expect(dots.last()).toHaveAttribute("aria-current", "true");
    await expect(active).toHaveCSS("object-fit", "cover");
  } finally {
    release();
  }
  await expect.poll(() => page.locator('.hero-photo img[src*="hero-fra4851"]').evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  await expect(dots.last()).toHaveAttribute("aria-current", "true");
});

test("the fellowship opens in the same tab after the MedTech handoff", async ({ page, context }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await context.route("https://eabiodesign.org/", (route) => route.fulfill({ contentType: "text/html", body: "<title>Fellowship</title>" }));
  await page.goto("/");
  const link = page.getByRole("navigation", { name: "Main", exact: true }).getByRole("link", { name: "EAB Fellowship" });
  await link.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("https://eabiodesign.org/");
  expect(context.pages()).toHaveLength(1);
  await page.goBack();
  await expect(page.getByRole("status")).toBeEmpty();
  await expect(page.locator(".fellowship-status")).toBeHidden();
});

for (const reducedMotion of ["no-preference", "reduce"] as const) {
  test(`the fellowship wait respects the grace period, motion preference and dismissal (${reducedMotion})`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.clock.install();
    await page.goto("/");
    const status = page.getByRole("status");
    const overlay = page.locator(".fellowship-status");
    await expect(status).toBeEmpty();
    const link = page.locator("#fellowship a[href='https://eabiodesign.org/']");
    await link.scrollIntoViewIfNeeded();
    await page.clock.pauseAt(new Date(await page.evaluate(() => Date.now() + 1000)));
    // Keep the old document inspectable after the link handler runs.
    await link.evaluate((element: HTMLAnchorElement) => {
      document.addEventListener("click", (event) => event.preventDefault(), { once: true });
      element.click();
    });
    await page.clock.runFor(149);
    await expect(status).toBeEmpty();
    await expect(overlay).toBeHidden();
    await page.clock.runFor(1);
    await expect(status).toHaveText("Opening East Africa Biodesign");
    await expect(overlay.locator("img")).toBeVisible();
    if (reducedMotion === "reduce") {
      expect(await overlay.evaluate((node) => node.getAnimations({ subtree: true }).length)).toBe(0);
      await page.keyboard.press("Escape");
    } else {
      await page.clock.fastForward(7850);
    }
    await expect(status).toBeEmpty();
    await expect(overlay).toBeHidden();
  });
}

test("modified fellowship activation leaves the original page unobscured", async ({ page, context }) => {
  await context.route("https://eabiodesign.org/", (route) => route.fulfill({ body: "Fellowship" }));
  await page.goto("/");
  const tab = context.waitForEvent("page");
  await page.getByRole("banner").getByRole("link", { name: "EAB Fellowship" }).click({ modifiers: ["ControlOrMeta"] });
  const destination = await tab;
  await destination.waitForURL("https://eabiodesign.org/");
  await expect(page).toHaveURL("/");
  await expect(page.getByRole("status")).toBeEmpty();
  await expect(page.locator(".fellowship-status")).toBeHidden();
  await destination.close();
});
