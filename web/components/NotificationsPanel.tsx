"use client";

import { useEffect, useState } from "react";
import { getSocket } from "@/lib/socket";
import { apiFetch } from "@/lib/api";

type Notification = {
  id: string;
  title: string;
  link: string;
  createdAt: string;
};

export default function NotificationsPanel() {
  const [items, setItems] = useState<Notification[]>([]);

  useEffect(() => {
    async function load() {
      const data = await apiFetch("/notifications");
      setItems(data);
    }

    load();

    const socket = getSocket();

    socket.on("notification", (data: Notification) => {
      setItems((prev) => [data, ...prev]);
    });

    return () => {
      socket.off("notification");
    };
  }, []);

  return (
    <div className="absolute right-0 mt-2 w-80 bg-white border rounded shadow z-50">
      <div className="p-3 font-semibold border-b">
        Notifications
      </div>

      {items.length === 0 && (
        <p className="p-3 text-gray-500">
          No notifications
        </p>
      )}

      <ul className="max-h-80 overflow-y-auto">
        {items.map((n) => (
          <li
            key={n.id}
            className="p-3 border-b hover:bg-gray-50"
          >
            <a
              href={n.link}
              target="_blank"
              className="font-medium block"
            >
              {n.title}
            </a>
            <span className="text-xs text-gray-500">
              {new Date(n.createdAt).toLocaleString()}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
