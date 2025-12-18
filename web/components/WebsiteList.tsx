"use client";

import { Website, deleteWebsite } from "@/lib/websites.api";
import Link from "next/link";

export default function WebsiteList({
  websites,
  onDeleted,
}: {
  websites: Website[];
  onDeleted: () => void;
}) {
  async function handleDelete(id: string) {
    if (!confirm("Remove this website?")) return;
    await deleteWebsite(id);
    onDeleted();
  }

  if (!websites.length) {
    return (
      <p className="text-gray-500">
        No websites added yet.
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {websites.map((site) => (
        <li
            key={site._id}
            className="flex justify-between items-center bg-white dark:bg-gray-800 p-4 rounded-lg shadow"
            >
            <a
                href={`/dashboard/websites/${site._id}`}
                className="truncate font-medium hover:underline"
            >
                {site.url}
            </a>

            <button
                onClick={() => handleDelete(site._id)}
                className="text-red-500 hover:underline text-sm"
            >
                Remove
            </button>
        </li>

      ))}
    </ul>
  );
}
