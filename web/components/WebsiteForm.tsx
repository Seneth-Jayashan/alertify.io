"use client";

import { useState } from "react";
import { addWebsite } from "@/lib/websites.api";

export default function WebsiteForm({
  onAdded,
}: {
  onAdded: () => void;
}) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!url) return;

    setLoading(true);
    try {
      await addWebsite(url);
      setUrl("");
      onAdded();
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-2 mb-6"
    >
      <input
        className="border p-2 flex-1 rounded"
        placeholder="https://example.com"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <button
        disabled={loading}
        className="bg-blue-600 text-white px-4 rounded"
      >
        {loading ? "Adding..." : "Add"}
      </button>
    </form>
  );
}
