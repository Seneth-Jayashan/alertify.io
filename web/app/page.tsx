import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-4">
        🚨 Alertify
      </h1>
      <p className="mb-6 text-gray-600">
        Get notified when websites change
      </p>

      <Link
        href="/login"
        className="px-6 py-2 bg-blue-600 text-white rounded"
      >
        Login
      </Link>
    </main>
  );
}
