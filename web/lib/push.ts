import { getToken } from "firebase/messaging";
import { messaging } from "./firebase";
import { apiFetch } from "./api";

export async function registerPush() {
  if (!messaging) return;

  const permission = await Notification.requestPermission();
  if (permission !== "granted") return;

  const token = await getToken(messaging, {
    vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY!,
  });

  if (!token) return;

  // Send token to backend
  await apiFetch("/users/push-token", {
    method: "POST",
    body: JSON.stringify({ token }),
  });
}
