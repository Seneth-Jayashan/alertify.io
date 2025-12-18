// src/lib/auth.ts

type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

const ACCESS_TOKEN_KEY = "accessToken";
const REFRESH_TOKEN_KEY = "refreshToken";

/**
 * Save tokens after login / register
 */
export function saveAuth(tokens: AuthTokens) {
  if (typeof window === "undefined") return;

  localStorage.setItem(ACCESS_TOKEN_KEY, tokens.accessToken);
  localStorage.setItem(REFRESH_TOKEN_KEY, tokens.refreshToken);
}

/**
 * Get access token
 */
export function getAccessToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(ACCESS_TOKEN_KEY);
}

/**
 * Get refresh token
 */
export function getRefreshToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(REFRESH_TOKEN_KEY);
}

/**
 * Remove tokens (logout)
 */
export function clearAuth() {
  if (typeof window === "undefined") return;

  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
}

/**
 * Simple logged-in check
 */
export function isLoggedIn(): boolean {
  return !!getAccessToken();
}

/**
 * Logout helper
 */
export function logout(redirect = true) {
  clearAuth();

  if (redirect && typeof window !== "undefined") {
    window.location.href = "/login";
  }
}

/**
 * Decode JWT payload safely (NO verification)
 */
export function decodeJwt<T = any>(token: string): T | null {
  try {
    const payload = token.split(".")[1];
    return JSON.parse(atob(payload));
  } catch {
    return null;
  }
}

/**
 * Check token expiration
 */
export function isTokenExpired(token: string): boolean {
  const decoded = decodeJwt<{ exp?: number }>(token);
  if (!decoded?.exp) return true;

  return decoded.exp * 1000 < Date.now();
}

/**
 * Try to refresh access token using refresh token
 */
export async function refreshAccessToken(): Promise<string | null> {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return null;

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/auth/refresh`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ refreshToken }),
      },
    );

    if (!res.ok) {
      logout();
      return null;
    }

    const data = await res.json();

    saveAuth({
      accessToken: data.accessToken,
      refreshToken: data.refreshToken,
    });

    return data.accessToken;
  } catch {
    logout();
    return null;
  }
}
