// lib/api.ts

export function getAccessToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("accessToken");
}

export async function apiFetch<T = any>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getAccessToken();

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}${path}`,
    {
      method: options.method || "GET",

      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {}),
      },

      body: options.body,

      // 🔥 THESE TWO FIX "Failed to fetch"
      mode: "cors",
      credentials: "include",
    }
  );

  console.log("API FETCH", { path, options, res });

  // Handle non-JSON or error responses safely
  if (!res.ok) {
    let message = "Request failed";
    try {
      const data = await res.json();
      message = data.message || JSON.stringify(data);
    } catch {
      message = await res.text();
    }
    throw new Error(message);
  }

  // No content
  if (res.status === 204) {
    return null as T;
  }

  return res.json();
}
