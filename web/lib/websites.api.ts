import { apiFetch } from "./api";

export type Website = {
  _id: string;
  url: string;
  createdAt: string;
};

export function getWebsites(): Promise<Website[]> {
  return apiFetch("/websites");
}

export function addWebsite(url: string) {
  return apiFetch("/websites", {
    method: "POST",
    body: JSON.stringify({ url }),
  });
}

export function deleteWebsite(id: string) {
  return apiFetch(`/websites/${id}`, {
    method: "DELETE",
  });
}
