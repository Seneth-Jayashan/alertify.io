import { apiFetch } from "./api";

export type WebsiteRules = {
  enabled: boolean;
  includeKeywords: string[];
  excludeKeywords: string[];
  maxPerDay: number;
  mutedUntil: string | null;
};

export type WebsiteDetail = {
  _id: string;
  url: string;
  rules: WebsiteRules;
};

export function getWebsite(id: string): Promise<WebsiteDetail> {
  return apiFetch(`/websites/${id}`);
}

export function updateWebsiteRules(
  id: string,
  rules: Partial<WebsiteRules>,
) {
  return apiFetch(`/websites/${id}/rules`, {
    method: "PATCH",
    body: JSON.stringify(rules),
  });
}
