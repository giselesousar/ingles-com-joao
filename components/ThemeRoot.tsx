"use client";

import { useLayoutEffect, type ReactNode } from "react";
import { applyTheme, readStoredTheme } from "@/lib/theme";

export function ThemeRoot({ children }: { children: ReactNode }) {
  useLayoutEffect(() => {
    applyTheme(readStoredTheme());
  }, []);

  return children;
}
