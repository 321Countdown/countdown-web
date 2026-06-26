import { useState, useCallback, useEffect } from "react";
import createContextHook from "@nkzw/create-context-hook";

const STORAGE_KEY = "cd_admin_session";
const FUNCTIONS_URL =
  import.meta.env.EXPO_PUBLIC_RORK_FUNCTIONS_URL ||
  "https://countdown-vendor-hub-backend.rork.app";

type AuthStep = "password" | "code" | "authenticated";

function getStoredSession(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

function setStoredSession(active: boolean): void {
  try {
    if (active) {
      localStorage.setItem(STORAGE_KEY, "true");
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // localStorage unavailable — session lives in memory only
  }
}

export const [AdminAuthProvider, useAdminAuth] = createContextHook(() => {
  const stored = getStoredSession();
  const [step, setStep] = useState<AuthStep>(stored ? "authenticated" : "password");
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(stored);

  useEffect(() => {
    setStoredSession(isAuthenticated);
  }, [isAuthenticated]);

  /** Step 1: Send password to backend. */
  const submitPassword = useCallback(
    async (password: string): Promise<{ ok: boolean; error?: string }> => {
      try {
        const res = await fetch(`${FUNCTIONS_URL}/admin-login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ password }),
        });
        const data = (await res.json()) as { ok?: boolean; error?: string };

        if (!res.ok || !data.ok) {
          return { ok: false, error: data.error ?? "Incorrect password." };
        }

        setStep("code");
        return { ok: true };
      } catch {
        return { ok: false, error: "Network error. Check your connection and try again." };
      }
    },
    [],
  );

  /** Step 2: Verify TOTP code from authenticator app. */
  const submitCode = useCallback(
    async (code: string): Promise<{ ok: boolean; error?: string }> => {
      try {
        const res = await fetch(`${FUNCTIONS_URL}/admin-verify-code`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code }),
        });
        const data = (await res.json()) as { ok?: boolean; error?: string };

        if (!res.ok || !data.ok) {
          return { ok: false, error: data.error ?? "Invalid code." };
        }

        setIsAuthenticated(true);
        setStep("authenticated");
        return { ok: true };
      } catch {
        return { ok: false, error: "Network error. Check your connection and try again." };
      }
    },
    [],
  );

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    setStep("password");
  }, []);

  return { step, isAuthenticated, submitPassword, submitCode, logout };
});
