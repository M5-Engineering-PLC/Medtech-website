import { expect, test, type Page } from "@playwright/test";
import sharp from "sharp";

type TextRun = {
  label: string;
  color: number[];
  large: boolean;
  x: number;
  y: number;
  width: number;
  height: number;
};

const luminance = (rgb: number[]) => {
  const [r, g, b] = rgb.map((value) => {
    const channel = value / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (first: number[], second: number[]) => {
  const [high, low] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (high + 0.05) / (low + 0.05);
};

const textRuns = (page: Page, selectors: string[]) =>
  page.evaluate((targets) => {
    const context = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
    const parsedColor = (value: string) => {
      context.clearRect(0, 0, 1, 1);
      context.fillStyle = value;
      context.fillRect(0, 0, 1, 1);
      return [...context.getImageData(0, 0, 1, 1).data];
    };
    const runs: TextRun[] = [];
    for (const selector of targets) {
      const root = document.querySelector(selector);
      if (!root) throw new Error(`Missing dark-mode sample: ${selector}`);
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (!node.textContent?.trim() || node.parentElement?.closest('.sr-only, [aria-hidden="true"]')) continue;
        const element = node.parentElement!;
        const style = getComputedStyle(element);
        const size = parseFloat(style.fontSize);
        const range = document.createRange();
        range.selectNodeContents(node);
        for (const box of range.getClientRects()) {
          if (box.width && box.height) runs.push({
            label: `${selector}: ${node.textContent.trim()}`,
            color: parsedColor(style.color),
            large: size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700),
            x: box.x,
            y: box.y,
            width: box.width,
            height: box.height,
          });
        }
      }
    }
    return runs;
  }, selectors);

async function expectTextContrast(page: Page, selectors: string[]) {
  await page.evaluate(() => document.fonts.ready);
  const runs = await textRuns(page, selectors);
  expect(runs.length, `No visible text found in ${selectors.join(", ")}`).toBeGreaterThan(0);

  const hideText = await page.addStyleTag({ content: "*{-webkit-text-fill-color:transparent!important;text-shadow:none!important}" });
  const screenshot = await page.screenshot({ animations: "disabled", scale: "css" });
  await hideText.evaluate((element) => element.parentNode?.removeChild(element));
  const image = await sharp(screenshot).raw().toBuffer({ resolveWithObject: true });
  const failures: string[] = [];
  for (const run of runs) {
    let lowest = Infinity;
    const alpha = run.color[3] / 255;
    const left = Math.max(0, Math.floor(run.x));
    const top = Math.max(0, Math.floor(run.y));
    const right = Math.min(image.info.width, Math.ceil(run.x + run.width));
    const bottom = Math.min(image.info.height, Math.ceil(run.y + run.height));
    expect(right > left && bottom > top, `${run.label} must be in view`).toBe(true);
    for (let y = top; y < bottom; y++) {
      for (let x = left; x < right; x++) {
        const offset = (y * image.info.width + x) * image.info.channels;
        const ground = [image.data[offset], image.data[offset + 1], image.data[offset + 2]];
        const ink = ground.map((channel, index) => run.color[index] * alpha + channel * (1 - alpha));
        lowest = Math.min(lowest, contrast(ink, ground));
      }
    }
    if (lowest < (run.large ? 3 : 4.5)) failures.push(`${run.label}: ${lowest.toFixed(2)}:1`);
  }
  expect(failures).toEqual([]);
}

for (const scheme of ["light", "dark"] as const) {
  for (const width of [320, 1440]) {
    test(`static photo headings and leads have contrast over the ${scheme} photos at ${width}px`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: "reduce" });
      await page.setViewportSize({ width, height: 850 });
      for (const route of ["/about", "/studio", "/media"]) {
        await page.goto(route);
        const photo = page.locator(".page-intro img");
        await expect(photo).toHaveCount(1);
        await photo.evaluate((image: HTMLImageElement) => image.decode());
        expect((await photo.boundingBox())!.width).toBe(width);
        await expectTextContrast(page, [".page-intro h1", ".page-intro-lead"]);
      }
    });
  }

  test(`system ${scheme} scheme renders the matching page colors and readable chrome`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");

    const pageColors = await page.evaluate(() => ({
      scheme: getComputedStyle(document.documentElement).colorScheme,
      background: getComputedStyle(document.body).backgroundColor,
    }));
    expect(pageColors.scheme).toContain(scheme);
    expect(pageColors.background).not.toBe("rgba(0, 0, 0, 0)");

    await page.locator('.home-hero-content').evaluate(async (hero) => {
      await hero.closest('section')?.querySelector('img')?.decode();
    });
    await expectTextContrast(page, [
      'header a[aria-label="MedTech home"]',
      ".home-hero-content h1",
    ]);

    await page.goto("/studio");
    await page.locator(".studio-visit").scrollIntoViewIfNeeded();
    await expectTextContrast(page, [".studio-visit h2", ".studio-visit p"]);
  });
}

test("explicit theme overrides take precedence over the system scheme", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.goto("/");
  await page.locator("html").evaluate((root) => root.setAttribute("data-theme", "light"));
  await expect.poll(() => page.evaluate(() => getComputedStyle(document.documentElement).colorScheme)).toContain("light");
  await page.locator("html").evaluate((root) => root.setAttribute("data-theme", "dark"));
  await expect.poll(() => page.evaluate(() => getComputedStyle(document.documentElement).colorScheme)).toContain("dark");
});

test("dark mobile menu text remains readable on its raised surface", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.setViewportSize({ width: 375, height: 820 });
  await page.goto("/about");
  await page.getByRole("button", { name: "Open menu" }).click();
  const menu = page.getByRole("navigation", { name: "Main", exact: true });
  const about = menu.getByRole("link", { name: "About Us" });
  await expect(about).toBeVisible();
  await expect(about).toHaveAttribute("aria-current", "page");
  await expectTextContrast(page, ["#mobile-nav .sheet-body"]);
});
