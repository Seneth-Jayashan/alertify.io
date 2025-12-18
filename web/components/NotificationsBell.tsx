"use client";

import { useEffect, useState } from "react";
import { getSocket } from "@/lib/socket";
import NotificationsPanel from "./NotificationsPanel";

export default function NotificationsBell() {
  const [count, setCount] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const socket = getSocket();

    socket.on("notification", () => {
      setCount((c) => c + 1);
    });

    return () => {
      socket.off("notification");
    };
  }, []);

  return (
    <div className="relative">
      <button
        onClick={() => {
          setOpen(!open);
          setCount(0);
        }}
        className="relative"
      >
        🔔
        {count > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs px-1 rounded">
            {count}
          </span>
        )}
      </button>

      {open && <NotificationsPanel />}
    </div>
  );
}
