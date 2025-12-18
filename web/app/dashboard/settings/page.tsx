"use client";

import { useEffect, useState } from "react";
import Protected from "@/components/Protected";
import {
  getProfile,
  updateNotificationPrefs,
  NotificationPrefs,
} from "@/lib/notificationPrefs.api";

export default function SettingsPage() {
  const [prefs, setPrefs] = useState<NotificationPrefs | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function load() {
      const user = await getProfile();
      setPrefs(user.notificationMethods);
    }
    load();
  }, []);

  if (!prefs) return <p className="p-6">Loading...</p>;

  async function save() {
    setSaving(true);
    await updateNotificationPrefs(prefs);
    setSaving(false);
    alert("Preferences saved");
  }

  function toggle(key: keyof NotificationPrefs) {
    setPrefs((prev) =>
      prev
        ? {
            ...prev,
            [key]: !prev[key],
          }
        : prev,
    );
  }

  return (
    <Protected>
      <main className="p-6 max-w-md mx-auto">
        <h1 className="text-2xl font-bold mb-6">
          🔔 Notification Preferences
        </h1>

        <div className="space-y-4">
          <Toggle
            label="Push Notifications"
            checked={prefs.push}
            onChange={() => toggle("push")}
          />
          <Toggle
            label="Email Notifications"
            checked={prefs.email}
            onChange={() => toggle("email")}
          />
          <Toggle
            label="Telegram Notifications"
            checked={prefs.telegram}
            onChange={() => toggle("telegram")}
          />
          <Toggle
            label="WhatsApp Notifications"
            checked={prefs.whatsapp}
            onChange={() => toggle("whatsapp")}
          />
        </div>

        <button
          onClick={save}
          disabled={saving}
          className="mt-6 bg-blue-600 text-white px-4 py-2 rounded"
        >
          {saving ? "Saving..." : "Save Preferences"}
        </button>
      </main>
    </Protected>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex items-center justify-between border p-3 rounded">
      <span>{label}</span>
      <input type="checkbox" checked={checked} onChange={onChange} />
    </label>
  );
}
