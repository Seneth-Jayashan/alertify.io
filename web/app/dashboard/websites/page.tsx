"use client";

import { useEffect, useState } from "react";
import WebsiteForm from "@/components/WebsiteForm";
import WebsiteList from "@/components/WebsiteList";
import { getWebsites, Website } from "@/lib/websites.api";
import Protected from "@/components/Protected";

export default function WebsitesPage() {
  const [websites, setWebsites] = useState<Website[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const data = await getWebsites();
    setWebsites(data);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <Protected>
      <main className="p-6 max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">
          🌐 Websites
        </h1>

        <WebsiteForm onAdded={load} />

        {loading ? (
          <p>Loading...</p>
        ) : (
          <WebsiteList
            websites={websites}
            onDeleted={load}
          />
        )}
      </main>
    </Protected>
  );
}
