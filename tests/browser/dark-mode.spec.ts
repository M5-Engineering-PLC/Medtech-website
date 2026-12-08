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
    const parsedColor = (value: string) => {
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d")!;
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
        if (!node.textContent?.trim() || node.parentElement?.closest(".sr-only")) continue;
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
  const runs = await textRuns(page, selectors);
  expect(runs.length, `No visible text found in ${selectors.join(", ")}`).toBeGreaterThan(0);

  await page.addStyleTag({ content: "*:not(svg):not(svg *){color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important} ::placeholder{color:transparent!important}" });
  const image = await sharp(await page.screenshot({ animations: "disabled", fullPage: true })).raw().toBuffer({ resolveWithObject: true });
  const failures: string[] = [];
  for (const run of runs) {
    let brightest = [0, 0, 0];
    const left = Math.max(0, Math.floor(run.x));
    const top = Math.max(0, Math.floor(run.y));
    const right = Math.min(image.info.width, Math.ceil(run.x + run.width));
    const bottom = Math.min(image.info.height, Math.ceil(run.y + run.height));
    for (let y = top; y < bottom; y++) {
      for (let x = left; x < right; x++) {
        const offset = (y * image.info.width + x) * image.info.channels;
        const pixel = [image.data[offset], image.data[offset + 1], image.data[offset + 2]];
        if (luminance(pixel) > luminance(brightest)) brightest = pixel;
      }
    }
    const alpha = run.color[3] / 255;
    const ink = run.color.slice(0, 3).map((channel, index) => channel * alpha + brightest[index] * (1 - alpha));
    const ratio = contrast(ink, brightest);
    if (ratio < (run.large ? 3 : 4.5)) failures.push(`${run.label}: ${ratio.toFixed(2)}:1`);
  }
  expect(failures).toEqual([]);
}

for (const scheme of ["light", "dark"] as const) {
  test(`system ${scheme} scheme renders matching page colors and readable chrome`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: "reduce" });
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto("/");

    const pageColors = await page.evaluate(() => ({
      scheme: getComputedStyle(document.documentElement).colorScheme,
      background: getComputedStyle(document.body).backgroundColor,
    }));
    expect(pageColors.scheme).toContain(scheme);
    expect(pageColors.background).not.toBe("rgba(0, 0, 0, 0)");

    await page.keyboard.press("Control+k");
    await expect(page.getByRole("dialog", { name: "Search the site" })).toBeVisible();
    await expectTextContrast(page, [
      'header a[aria-label="MedTech home"]',
      ".palette [role=option] span:first-child",
      ".home-hero-content h1",
      ".home-hero-content .hero-lead",
      ".cta-panel h2",
      ".cta-panel p",
    ]);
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
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  const menu = page.getByRole("navigation", { name: "Main", exact: true });
  await expect(menu.getByRole("link", { name: "About Us" })).toBeVisible();
  await expectTextContrast(page, ["#mobile-nav .nav-island"]);
});
