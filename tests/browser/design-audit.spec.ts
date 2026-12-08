import { expect, test, type Locator, type Page } from "@playwright/test";
import sharp from "sharp";

// The five measured findings of the 2026-12-08 design audit, kept as regressions.

test.use({ reducedMotion: "reduce" });

type Line = { text: string; rgba: number[]; large: boolean; x: number; y: number; w: number; h: number };

const luminance = (rgb: number[]) => {
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: number[], b: number[]) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((m, n) => n - m);
  return (hi + 0.05) / (lo + 0.05);
};

// Every rendered line of footer text, with its colour resolved to sRGB.
const footerLines = (page: Page) =>
  page.evaluate(() => {
    const footer = document.querySelector("footer")!;
    const origin = footer.getBoundingClientRect();
    const paint = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
    const rgba = (color: string) => {
      paint.clearRect(0, 0, 1, 1);
      paint.fillStyle = color;
      paint.fillRect(0, 0, 1, 1);
      return [...paint.getImageData(0, 0, 1, 1).data];
    };
    const lines: Line[] = [];
    const walker = document.createTreeWalker(footer, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const element = node.parentElement!;
      if (!node.textContent?.trim() || element.closest(".sr-only")) continue;
      const style = getComputedStyle(element);
      const size = parseFloat(style.fontSize);
      const range = document.createRange();
      range.selectNodeContents(node);
      for (const box of range.getClientRects()) {
        lines.push({
          text: node.textContent.trim(),
          rgba: rgba(style.color),
          large: size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700),
          x: box.x - origin.x,
          y: box.y - origin.y,
          w: box.width,
          h: box.height,
        });
      }
    }
    return lines;
  });

for (const width of [375, 1280]) {
  test(`every footer line clears WCAG AA on its lightest ground pixel at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const footer = page.locator("footer");
    await footer.scrollIntoViewIfNeeded();
    const lines = await footerLines(page);
    expect(lines.length).toBeGreaterThan(10);

    await page.addStyleTag({ content: "footer *{color:transparent!important;border-color:transparent!important} footer svg{visibility:hidden}" });
    const { data, info } = await sharp(await footer.screenshot()).raw().toBuffer({ resolveWithObject: true });
    const failures = lines.flatMap((line) => {
      let ground = [0, 0, 0];
      for (let y = Math.floor(line.y); y < Math.ceil(line.y + line.h); y++) {
        for (let x = Math.floor(line.x); x < Math.ceil(line.x + line.w); x++) {
          const i = (Math.min(y, info.height - 1) * info.width + Math.min(x, info.width - 1)) * info.channels;
          const pixel = [data[i], data[i + 1], data[i + 2]];
          if (luminance(pixel) > luminance(ground)) ground = pixel;
        }
      }
      const alpha = line.rgba[3] / 255;
      const ink = line.rgba.slice(0, 3).map((v, k) => v * alpha + ground[k] * (1 - alpha));
      const ratio = contrast(ink, ground);
      return ratio >= (line.large ? 3 : 4.5) ? [] : [`${line.text}: ${ratio.toFixed(2)}`];
    });
    expect(failures).toEqual([]);
  });
}

const atLeast44 = async (target: Locator) => {
  const box = await target.boundingBox();
  expect(box, await target.evaluate((element) => element.outerHTML.slice(0, 80))).not.toBeNull();
  expect(box!.width).toBeGreaterThanOrEqual(44);
  expect(box!.height).toBeGreaterThanOrEqual(44);
};

test("phone controls and footer social links give a 44 px hit area", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto("/");
  await atLeast44(page.getByRole("button", { name: "Search the site" }));
  await atLeast44(page.getByRole("button", { name: "Open menu" }));
  const social = page.getByRole("list", { name: "Social media" }).getByRole("link");
  await expect(social).not.toHaveCount(0);
  for (const link of await social.all()) await atLeast44(link);
});

test("desktop nav links, search and Book a visit are 44 px tall", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  const banner = page.getByRole("banner");
  for (const link of await banner.getByRole("navigation", { name: "Main", exact: true }).getByRole("link").all()) await atLeast44(link);
  await atLeast44(banner.getByRole("button", { name: "Search the site" }));
  await atLeast44(banner.getByRole("link", { name: "Book a visit" }));
});

test("the palette opens on pages and the main action, and finds specific enquiries by name", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Control+k");
  const options = page.getByRole("dialog", { name: "Search the site" }).getByRole("option");
  await expect(options).toHaveCount(10);
  await expect(options.nth(0)).toHaveText(/^Home/);
  await expect(options.nth(5)).toHaveText(/^Book a visit/);
  await expect(options.filter({ hasText: "Enquire:" })).toHaveText([/Enquire: General enquiry/]);

  await page.keyboard.type("media");
  await expect(options).toHaveText([/Enquire: Media/]);
});

test("the open-now pill announces a change of state, not its first reading", async ({ page }) => {
  await page.clock.install({ time: new Date("2026-12-07T13:59:30Z") }); // Monday 16:59:30 in Nairobi
  await page.goto("/");
  const footer = page.getByRole("contentinfo");
  const status = footer.getByRole("status");
  await expect(footer.getByText("Open now", { exact: true }).first()).toBeVisible();
  await expect(status).toHaveText("");

  await page.clock.runFor(61_000);
  await expect(footer.getByText("Closed now", { exact: true }).first()).toBeVisible();
  await expect(status).toHaveText("Closed now");
});

for (const [width, height] of [[320, 667], [375, 667]]) {
  test(`both hero actions sit inside the first ${width}x${height} screen with room to spare`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);
    const actions = page.getByRole("main").locator("section").first().getByRole("link");
    await expect(actions).toHaveCount(2);
    for (const action of await actions.all()) {
      const box = await action.boundingBox();
      expect(height - (box!.y + box!.height)).toBeGreaterThanOrEqual(44);
    }
  });
}
