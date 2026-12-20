import { expect, test } from "@playwright/test";

test("contact details show labelled icons at the enquiry button's text size", async ({ page }) => {
  await page.goto("/contact");

  const panel = page.locator(".contact-panel");
  await expect(panel.locator("svg[aria-hidden='true']")).toHaveCount(4);
  for (const label of ["Visit", "Email", "Call", "Hours"]) {
    await expect(panel.getByText(label, { exact: true })).toBeVisible();
  }
  await expect(panel.locator("a[href^='mailto:']")).toHaveAttribute("href", "mailto:stanfordbiodesignproject@ku.ac.ke");
  await expect(panel.locator("a[href^='tel:']")).toHaveCount(2);

  const buttonTextSize = await page.getByRole("button", { name: "Send enquiry" }).evaluate((button) => getComputedStyle(button).fontSize);
  for (const details of await panel.locator(".contact-link, .contact-row > p").all()) {
    await expect.poll(() => details.evaluate((element) => getComputedStyle(element).fontSize)).toBe(buttonTextSize);
  }
});

test("contact icons align with their headings on desktop and mobile", async ({ page }) => {
  await page.goto("/contact");
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const heading of await page.locator(".contact-heading").all()) {
      const icon = await heading.locator("svg").boundingBox();
      const label = await heading.locator(".inner-kicker").boundingBox();
      expect(icon).not.toBeNull();
      expect(label).not.toBeNull();
      expect(Math.abs((icon!.y + icon!.height / 2) - (label!.y + label!.height / 2))).toBeLessThanOrEqual(1);
    }
  }
});

test("contact form controls sit in soft wells and show a ring on keyboard focus", async ({ page }) => {
  await page.goto("/contact");

  await expect(page.locator(".page-intro img")).toHaveCount(0);
  await expect(page.getByLabel("Your email")).toHaveAttribute("placeholder", "name@gmail.com");
  const form = page.locator("form");
  await expect(form.locator(".well-field")).toHaveCount(4);
  await expect(form.locator(".well-label")).toHaveCount(4);
  await expect(form.locator("input:not([name='company_website']), select, textarea")).toHaveCount(4);
  for (const control of await form.locator("input:not([name='company_website']), select, textarea").all()) {
    await expect(control).toHaveClass(/\bwell-control\b/);
  }

  const name = page.getByRole("textbox", { name: "Your name" });
  const restingShadow = await name.evaluate((element) => getComputedStyle(element).boxShadow);
  await name.click();
  await expect(page.locator("html")).toHaveAttribute("data-input", "pointer");
  await expect.poll(() => name.evaluate((element) => getComputedStyle(element).boxShadow)).toBe(restingShadow);
  await page.keyboard.press("Tab");
  await page.keyboard.press("Shift+Tab");
  await expect(page.locator("html")).toHaveAttribute("data-input", "keyboard");
  await expect.poll(() => name.evaluate((element) => getComputedStyle(element).boxShadow)).not.toBe(restingShadow);
});

test("empty contact submission marks the name field invalid", async ({ page }) => {
  await page.goto("/contact");
  const name = page.getByRole("textbox", { name: "Your name" });
  const restingBackground = await name.evaluate((element) => getComputedStyle(element).backgroundColor);
  const restingShadow = await name.evaluate((element) => getComputedStyle(element).boxShadow);
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect.poll(() => name.evaluate((element) => element.matches(":user-invalid"))).toBe(true);
  await expect.poll(() => name.evaluate((element) => getComputedStyle(element).backgroundColor)).not.toBe(restingBackground);
  await expect.poll(() => name.evaluate((element) => getComputedStyle(element).boxShadow)).not.toBe(restingShadow);
});
