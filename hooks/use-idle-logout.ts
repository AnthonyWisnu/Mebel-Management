"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { createClient } from "@/lib/supabase/client";

const IDLE_TIMEOUT_MS = 300000;
const ACTIVITY_EVENTS = ["mousemove", "mousedown", "keydown", "touchstart", "scroll"] as const;

export function useIdleLogout() {
  const router = useRouter();

  useEffect(() => {
    const supabase = createClient();
    let timeout: ReturnType<typeof setTimeout> | undefined;
    let enabled = false;
    let disposed = false;

    const clearTimer = () => {
      if (timeout) clearTimeout(timeout);
    };

    const logout = async () => {
      if (!enabled || disposed) return;

      enabled = false;
      clearTimer();
      await supabase.auth.signOut();
      router.replace("/login?reason=idle");
    };

    const resetTimer = () => {
      if (!enabled || disposed) return;

      clearTimer();
      timeout = setTimeout(logout, IDLE_TIMEOUT_MS);
    };

    const enable = () => {
      if (enabled || disposed) return;

      enabled = true;
      ACTIVITY_EVENTS.forEach((event) => {
        window.addEventListener(event, resetTimer, { passive: true });
      });
      resetTimer();
    };

    const disable = () => {
      enabled = false;
      clearTimer();
      ACTIVITY_EVENTS.forEach((event) => {
        window.removeEventListener(event, resetTimer);
      });
    };

    supabase.auth.getSession().then(({ data }) => {
      if (!disposed && data.session) enable();
    });

    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) enable();
      else disable();
    });

    return () => {
      disposed = true;
      disable();
      data.subscription.unsubscribe();
    };
  }, [router]);
}
