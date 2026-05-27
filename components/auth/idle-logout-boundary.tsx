"use client";

import { useIdleLogout } from "@/hooks/use-idle-logout";

export function IdleLogoutBoundary() {
  useIdleLogout();

  return null;
}
