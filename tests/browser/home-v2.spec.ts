import { expect, test } from "@playwright/test";

for (const width of [390, 1440]) {
  test(`theme choice survives reload at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/");
    const root = page.locator("html");
    await expect(root).toHaveCSS("color-scheme", "dark");
    if (width === 390) await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("button", { name: "Switch between light and dark mode" }).click();
    await expect(root).toHaveAttribute("data-theme", "light");
    await page.reload();
    await expect(root).toHaveCSS("color-scheme", "light");
  });
}

test("the lab shows all eleven photographs without a scroll reveal", async ({ page }) => {
  await page.goto("/");
  const photos = page.locator("#lab img");
  await expect(photos).toHaveCount(11);
  for (const photo of await photos.all()) await expect(photo).toBeVisible();
});
