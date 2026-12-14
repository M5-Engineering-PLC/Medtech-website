import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";

const name = (page: Page) => page.getByRole("textbox", { name: "Your name" });

test.use({ reducedMotion: "reduce" });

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

test("the first backdrop tap after a clickless swipe closes the lightbox", async ({ page }) => {
  await page.goto("/studio");
  await page.getByRole("button", { name: "A high timber bench with a bench drill and tools" }).click();
  const lightbox = page.getByRole("dialog", { name: "A high timber bench with a bench drill and tools" });
  const backdrop = lightbox.locator(".lightbox-bar");
  const touch = { pointerId: 2, pointerType: "touch", isPrimary: true };
  await backdrop.dispatchEvent("pointerdown", { ...touch, clientX: 350 });
  await backdrop.dispatchEvent("pointerup", { ...touch, clientX: 160 });
  const nextPhoto = page.getByRole("dialog", { name: "The brainstorming lounge, with sofas and low round tables" });
  await expect(nextPhoto).toBeVisible();

  await nextPhoto.locator(".lightbox-bar").click();
  await expect(nextPhoto).toBeHidden();

  await page.getByRole("button", { name: "A high timber bench with a bench drill and tools" }).click();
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
  await expect(page.getByRole("contentinfo").getByText(/Open now|Closed now/)).toHaveCount(0);
  // 2026-12-14 (M5): the studio gallery is one carousel, with no filters. Focusing a photograph stops the glide.
  await expect(page.getByRole("group", { name: "Filter photos" })).toHaveCount(0);
  await page.getByRole("button", { name: "The brainstorming lounge, with sofas and low round tables" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Next photo" })).toBeVisible();
  await page.getByRole("button", { name: "Close", exact: true }).click();
  // 2026-12-12 (M5): the site search is gone.
  await expect(page.getByRole("button", { name: "Search the site" })).toHaveCount(0);

  // Moving ownership without changing rendered copy requires a source check as well.
  const rules = [
    ["components/chrome/Wordmark.tsx", /Med<span|1\.0625rem/],
    ["components/chrome/SiteNav.tsx", /0\.9375rem/],
    ["components/blocks/Lightbox.tsx", /aria-label="(?:Close|Previous photo|Next photo)"/],
    ["components/sections/CallToAction.tsx", /52ch/],
  ] as const;
  const inlineCopyOrDimensions = rules.filter(([file, pattern]) => pattern.test(readFileSync(file, "utf8"))).map(([file]) => file);
  expect(inlineCopyOrDimensions).toEqual([]);
});
