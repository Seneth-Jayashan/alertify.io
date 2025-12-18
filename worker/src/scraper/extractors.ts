import { Page } from "playwright";

export async function extractLinks(page: Page) {
  return page.$$eval("a", (anchors) =>
    anchors
      .map((a) => ({
        title: a.textContent?.trim() || "",
        url: a.href,
      }))
      .filter(
        (i) =>
          i.title.length > 3 &&
          i.url.startsWith("http"),
      ),
  );
}
