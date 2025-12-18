import { getBrowser } from "./browser.js";
import { extractLinks } from "./extractors.js";

export async function scrapeWebsite(url: string) {
  const browser = await getBrowser();
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    await page.goto(url, {
      waitUntil: "networkidle",
      timeout: 30000,
    });

    const items = await extractLinks(page);
    return items;
  } finally {
    await context.close();
  }
}
