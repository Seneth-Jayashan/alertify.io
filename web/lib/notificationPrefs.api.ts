import { apiFetch } from "./api";

export type NotificationPrefs = {
  push: boolean;
  email: boolean;
  telegram: boolean;
  whatsapp: boolean;
};

export type UserProfile = {
  _id: string;
  email: string;
  notificationMethods: NotificationPrefs;
};

export function getProfile(): Promise<UserProfile> {
  return apiFetch("/users/me");
}

export function updateNotificationPrefs(
  prefs: Partial<NotificationPrefs>,
) {
  return apiFetch("/users/notification-preferences", {
    method: "PATCH",
    body: JSON.stringify(prefs),
  });
}
