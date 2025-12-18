"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Protected from "@/components/Protected";
import {
  getWebsite,
  updateWebsiteRules,
  WebsiteRules,
} from "@/lib/websiteRules.api";

export default function WebsiteRulesPage() {
  const params = useParams();
  const id = params?.id as string;

  const [url, setUrl] = useState("");
  const [rules, setRules] = useState<WebsiteRules | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!id) return;

    async function load() {
      const site = await getWebsite(id);
      setUrl(site.url);

      setRules({
        ...site.rules,
        mutedUntil: site.rules.mutedUntil
          ? new Date(site.rules.mutedUntil).toISOString()
          : null,
      });
    }

    load();
  }, [id]);

  if (!rules) return <p className="p-6">Loading...</p>;

  async function save() {
    setSaving(true);
    await updateWebsiteRules(id, rules);
    setSaving(false);
    alert("Rules saved");
  }

  return (
    <Protected>
      <main className="p-6 max-w-xl mx-auto">
        <h1 className="text-xl font-bold mb-2">
          ⚙️ Rules
        </h1>
        <p className="text-sm text-gray-500 mb-6">
          {url}
        </p>

        <label className="flex items-center gap-2 mb-4">
          <input
            type="checkbox"
            checked={rules.enabled}
            onChange={(e) =>
              setRules((prev) =>
                prev
                  ? { ...prev, enabled: e.target.checked }
                  : prev,
              )
            }
          />
          Enable notifications
        </label>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            Include keywords
          </label>
          <input
            className="border p-2 w-full rounded"
            value={rules.includeKeywords.join(",")}
            onChange={(e) =>
              setRules((prev) =>
                prev
                  ? {
                      ...prev,
                      includeKeywords: e.target.value
                        .split(",")
                        .map((k) => k.trim())
                        .filter(Boolean),
                    }
                  : prev,
              )
            }
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            Exclude keywords
          </label>
          <input
            className="border p-2 w-full rounded"
            value={rules.excludeKeywords.join(",")}
            onChange={(e) =>
              setRules((prev) =>
                prev
                  ? {
                      ...prev,
                      excludeKeywords: e.target.value
                        .split(",")
                        .map((k) => k.trim())
                        .filter(Boolean),
                    }
                  : prev,
              )
            }
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-1">
            Max alerts per day
          </label>
          <input
            type="number"
            min={1}
            className="border p-2 w-full rounded"
            value={rules.maxPerDay}
            onChange={(e) =>
              setRules((prev) =>
                prev
                  ? {
                      ...prev,
                      maxPerDay: Number(e.target.value),
                    }
                  : prev,
              )
            }
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-1">
            Mute until
          </label>
          <input
            type="date"
            className="border p-2 w-full rounded"
            value={
              rules.mutedUntil
                ? rules.mutedUntil.slice(0, 10)
                : ""
            }
            onChange={(e) =>
              setRules((prev) =>
                prev
                  ? {
                      ...prev,
                      mutedUntil: e.target.value
                        ? new Date(e.target.value).toISOString()
                        : null,
                    }
                  : prev,
              )
            }
          />
        </div>

        <button
          onClick={save}
          disabled={saving}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {saving ? "Saving..." : "Save Rules"}
        </button>
      </main>
    </Protected>
  );
}
