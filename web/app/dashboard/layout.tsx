"use client";

import NotificationsBell from "@/components/NotificationsBell";
import ThemeToggle from "@/components/ThemeToggle";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <header className="flex items-center justify-between px-6 py-4 border-b dark:border-gray-700 bg-white dark:bg-gray-800">
        <h1 className="font-bold text-lg">
          🚨 Alertify
        </h1>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          <NotificationsBell />
        </div>
      </header>

      <main className="p-6 max-w-6xl mx-auto">
        {children}
      </main>
    </div>
  );
}
