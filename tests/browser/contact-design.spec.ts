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

test("contact form controls sit in soft wells and show a ring on keyboard focus", async ({ page }) => {
  await page.goto("/contact");

  const form = page.locator("form");
  await expect(form.locator(".well-field")).toHaveCount(4);
  await expect(form.locator(".well-label")).toHaveCount(4);
  await expect(form.locator("input:not([name='company_website']), select, textarea")).toHaveCount(4);
  for (const control of await form.locator("input:not([name='company_website']), select, textarea").all()) {
    await expect(control).toHaveClass(/\bwell-control\b/);
  }

  const message = page.getByRole("textbox", { name: "Message" });
  const restingShadow = await message.evaluate((element) => getComputedStyle(element).boxShadow);
  await page.getByRole("button", { name: "Send enquiry" }).focus();
  await page.keyboard.press("Shift+Tab");
  await expect.poll(() => message.evaluate((element) => element.matches(":focus-visible"))).toBe(true);
  await expect.poll(() => message.evaluate((element) => getComputedStyle(element).boxShadow)).not.toBe(restingShadow);
});
