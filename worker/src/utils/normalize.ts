export function normalizeItems(items: any[]) {
  return items.map((item) => ({
    title: item.title.replace(/\s+/g, " ").trim(),
    url: item.url.split("#")[0],
  }));
}
