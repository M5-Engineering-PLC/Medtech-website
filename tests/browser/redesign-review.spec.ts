import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";

const palette = (page: Page) => page.getByRole("dialog", { name: "Search the site" });
const reason = (page: Page) => page.getByRole("combobox", { name: "What is your enquiry about?" });
const name = (page: Page) => page.getByRole("textbox", { name: "Your name" });

test.use({ reducedMotion: "reduce" });

test("a palette command updates the topic without discarding an enquiry draft", async ({ page }) => {
  await page.goto("/contact");
  const email = page.getByRole("textbox", { name: "Your email" });
  const message = page.getByRole("textbox", { name: "Message" });
  await name(page).fill("Sample Visitor");
  await email.fill("visitor@example.com");
  await message.fill("I would like to see the studio.");
  await reason(page).focus();

  await page.keyboard.press("Control+k");
  await palette(page).getByRole("option", { name: /Book a visit/ }).click();
  await expect(page).toHaveURL("/contact?topic=facilities");
  await expect(reason(page)).toHaveValue("facilities");
  await expect(name(page)).toHaveValue("Sample Visitor");
  await expect(email).toHaveValue("visitor@example.com");
  await expect(message).toHaveValue("I would like to see the studio.");
  await reason(page).selectOption("training");
  await expect(reason(page)).toHaveValue("training");
  await page.goBack();
  await expect(reason(page)).toHaveValue("general");
  await expect(message).toHaveValue("I would like to see the studio.");

  await reason(page).selectOption("training");
  await page.getByRole("button", { name: "Search the site" }).click();
  await palette(page).getByRole("option", { name: /Enquire: General enquiry/ }).click();
  await expect(page).toHaveURL("/contact?topic=general");
  await expect(reason(page)).toHaveValue("general");
  await expect(message).toHaveValue("I would like to see the studio.");
});

test("palette search exposes a combobox with a named listbox", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Search the site" }).click();
  const search = palette(page).getByRole("combobox", { name: "Search pages and contact options" });
  const list = palette(page).getByRole("listbox", { name: "Search pages and contact options" });
  await expect(search).toBeFocused();
  await expect(search).toHaveAttribute("aria-expanded", "true");
  await expect(list).toBeVisible();
  await expect(search).toHaveAttribute("aria-controls", await list.getAttribute("id") ?? "");
  const selected = list.getByRole("option", { selected: true });
  await expect(search).toHaveAttribute("aria-activedescendant", await selected.getAttribute("id") ?? "");
});

test("arrow navigation scrolls the active palette result into view", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Search the site" }).click();
  await page.keyboard.press("ArrowUp");
  const list = palette(page).getByRole("listbox");
  const active = list.getByRole("option", { selected: true });
  await expect(active).toHaveText(/Call \+254 725 385 688/);
  await expect(active).toBeInViewport({ ratio: 1 });
});

test("the palette announces an empty result", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Search the site" }).click();
  await palette(page).getByPlaceholder("Go to a page or get in touch").fill("no such result");
  await expect(palette(page).getByRole("option")).toHaveCount(0);
  await expect(palette(page).getByRole("status")).toHaveText("No match. Try another word.");
});

test("the mobile sheet scrolls to Book a visit on a short viewport", async ({ page }) => {
  await page.setViewportSize({ width: 420, height: 260 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  const sheet = page.getByRole("navigation", { name: "Main", exact: true });
  const visit = sheet.getByRole("link", { name: "Book a visit" });
  await expect(visit).toBeVisible();
  await page.mouse.move(210, 200);
  await page.mouse.wheel(0, 350);
  await expect(visit).toBeInViewport({ ratio: 1 });
  await expect(page.getByRole("button", { name: "Close menu" })).toBeInViewport({ ratio: 1 });
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await visit.click();
  await expect(page).toHaveURL("/contact?topic=facilities");
});

test("Ctrl+K leaves an enquiry input focused and works in the palette input", async ({ page }) => {
  await page.goto("/contact");
  await name(page).fill("Sample Visitor");
  const accepted = await name(page).evaluate((input) =>
    input.dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true, bubbles: true, cancelable: true })),
  );
  expect(accepted).toBe(true);
  await expect(name(page)).toBeFocused();
  await expect(palette(page)).toBeHidden();

  await page.getByRole("button", { name: "Search the site" }).click();
  await expect(palette(page).getByPlaceholder("Go to a page or get in touch")).toBeFocused();
  await page.keyboard.press("Control+k");
  await expect(palette(page)).toBeHidden();
});

test("Escape closes the palette before the mobile sheet", async ({ page }) => {
  await page.setViewportSize({ width: 420, height: 720 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  const searchButton = page.getByRole("button", { name: "Search the site" });
  await searchButton.click();
  await expect(palette(page)).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(palette(page)).toBeHidden();
  await expect(page.getByRole("navigation", { name: "Main", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
  await expect(searchButton).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Open menu" })).toBeFocused();
});

test("the first backdrop tap after a clickless swipe closes the lightbox", async ({ page }) => {
  await page.goto("/studio");
  await page.getByRole("button", { name: "The co-working room with long timber tables and a screen" }).click();
  const lightbox = page.getByRole("dialog", { name: "The co-working room with long timber tables and a screen" });
  const backdrop = lightbox.locator(".lightbox-bar");
  const touch = { pointerId: 2, pointerType: "touch", isPrimary: true };
  await backdrop.dispatchEvent("pointerdown", { ...touch, clientX: 350 });
  await backdrop.dispatchEvent("pointerup", { ...touch, clientX: 160 });
  const nextPhoto = page.getByRole("dialog", { name: "Workstations and storage shelves ready for design sessions" });
  await expect(nextPhoto).toBeVisible();

  await nextPhoto.locator(".lightbox-bar").click();
  await expect(nextPhoto).toBeHidden();

  await page.getByRole("button", { name: "The co-working room with long timber tables and a screen" }).click();
  await backdrop.dispatchEvent("pointerdown", { ...touch, clientX: 350 });
  await backdrop.dispatchEvent("pointerup", { ...touch, clientX: 160 });
  const nextBackdrop = nextPhoto.locator(".lightbox-bar");
  const tap = () => nextBackdrop.evaluate((element, init) =>
    element.dispatchEvent(new PointerEvent("click", { ...init, bubbles: true, cancelable: true })), touch);
  await tap();
  await expect(nextPhoto).toBeVisible();
  await nextBackdrop.dispatchEvent("pointerdown", { ...touch, clientX: 160 });
  await nextBackdrop.dispatchEvent("pointerup", { ...touch, clientX: 160 });
  await tap();
  await expect(nextPhoto).toBeHidden();
});

test("enquiry results are announced in a status region", async ({ page }) => {
  await page.route("**/api/enquiry", (route) => route.fulfill({ json: { ok: true } }), { times: 1 });
  const fill = async () => {
    await name(page).fill("Sample Visitor");
    await page.getByRole("textbox", { name: "Your email" }).fill("visitor@example.com");
    await page.getByRole("textbox", { name: "Message" }).fill("I would like to see the studio.");
  };
  await page.goto("/contact");
  const submit = page.getByRole("button", { name: "Send enquiry" });
  const status = page.getByRole("main").getByRole("status");
  await fill();
  await submit.click();
  await expect(status).toHaveText(
    "Thank you. Your enquiry has been sent and the team will reply by email.",
  );

  await page.route("**/api/enquiry", (route) => route.fulfill({ status: 500 }));
  await page.reload();
  await fill();
  await submit.click();
  await expect(status).toHaveText(/Your enquiry could not be sent/);
});

test("redesign copy renders with the existing wording and comes from content", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-12-08T07:00:00Z"));
  await page.goto("/studio");
  await expect(page.getByRole("banner").getByRole("link", { name: "MedTech home" })).toHaveText("MedTech");
  await expect(page.getByRole("contentinfo").getByText("Open now", { exact: true })).toBeVisible();
  await expect(page.getByRole("group", { name: "Filter photos" }).getByRole("button", { name: /Spaces/ })).toBeVisible();
  await page.getByRole("button", { name: "The co-working room with long timber tables and a screen" }).click();
  await expect(page.getByRole("button", { name: "Next photo" })).toBeVisible();
  await page.getByRole("button", { name: "Close", exact: true }).click();
  await page.getByRole("button", { name: "Search the site" }).click();
  await expect(palette(page).getByPlaceholder("Go to a page or get in touch")).toBeVisible();
  for (const label of [/Enquire: General enquiry/, /Email stanfordbiodesignproject/, /Call \+254/]) {
    await expect(palette(page).getByRole("option", { name: label }).first()).toBeVisible();
  }

  // Moving ownership without changing rendered copy requires a source check as well.
  const rules = [
    ["app/(site)/layout.tsx", /Enquire: |Email \$\{|Call \$\{|label: "Home"/],
    ["components/chrome/CommandPalette.tsx", /Go to a page or get in touch|No match\. Try another word\./],
    ["components/chrome/OpenNow.tsx", /Open now|Closed now/],
    ["components/chrome/Wordmark.tsx", /Med<span|1\.0625rem/],
    ["components/chrome/SiteNav.tsx", /0\.9375rem/],
    ["components/blocks/GalleryChips.tsx", /"All"|"Spaces"|"Making"|"People"|Filter photos/],
    ["components/blocks/Lightbox.tsx", /aria-label="(?:Close|Previous photo|Next photo)"/],
    ["components/sections/CallToAction.tsx", /52ch/],
  ] as const;
  const inlineCopyOrDimensions = rules.filter(([file, pattern]) => pattern.test(readFileSync(file, "utf8"))).map(([file]) => file);
  expect(inlineCopyOrDimensions).toEqual([]);
});
