import { expect, type Page } from "@playwright/test";
import { reviewVariants, type ReviewVariantKey } from "../../lib/review-variants";

export async function chooseReviewVariant<Key extends ReviewVariantKey>(
  page: Page,
  key: Key,
  value: (typeof reviewVariants)[Key][number],
) {
  const panel = page.locator(".review-variants");
  const attribute = `data-v-${key}`;
  if (await panel.count()) {
    const summary = panel.getByText("Review options", { exact: true });
    await summary.click();
    const radio = panel.getByRole("group", { name: key, exact: true }).getByRole("radio", { name: value, exact: true });
    await radio.check();
    if (value === reviewVariants[key][0]) {
      await expect(page.locator("html")).not.toHaveAttribute(attribute);
    } else {
      await expect(page.locator("html")).toHaveAttribute(attribute, value);
    }
    await summary.click();
  } else {
    await page.locator("html").evaluate((root, choice) => root.setAttribute(choice.attribute, choice.value), { attribute, value });
  }
}
