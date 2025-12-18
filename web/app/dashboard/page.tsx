import Protected from "@/components/Protected";
import StatCard from "@/components/StatCard";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <Protected>
      <h1 className="text-2xl font-bold mb-6">
        Dashboard
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <StatCard title="Websites" value={3} />
        <StatCard title="Alerts Today" value={12} />
        <StatCard title="Active Rules" value={7} />
      </div>

      <div className="space-y-2">
        <Link
          href="/dashboard/websites"
          className="block text-blue-600 hover:underline"
        >
          🌐 Manage Websites
        </Link>

        <Link
          href="/dashboard/settings"
          className="block text-blue-600 hover:underline"
        >
          🔔 Notification Settings
        </Link>
      </div>
    </Protected>
  );
}
