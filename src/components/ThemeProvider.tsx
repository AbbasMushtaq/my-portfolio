"use client";

import { MotionConfig } from "motion/react";
import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";

export type ThemeId =
  | "dark"
  | "light"
  | "midnight"
  | "cyber"
  | "emerald"
  | "sunset";

export type ThemePreference = ThemeId | "system";

export interface ThemeMeta {
  id: ThemePreference;
  label: string;
  swatch: string;
}

export const THEMES: ThemeMeta[] = [
  { id: "dark", label: "Obsidian Gold", swatch: "#d4af37" },
  { id: "light", label: "Crisp Light", swatch: "#b45309" },
  { id: "midnight", label: "Midnight Blue", swatch: "#38bdf8" },
  { id: "cyber", label: "Cyber Purple", swatch: "#a855f7" },
  { id: "emerald", label: "Emerald", swatch: "#10b981" },
  { id: "sunset", label: "Sunset", swatch: "#f97316" },
  { id: "system", label: "System", swatch: "#94a3b8" },
];

const STORAGE_KEY = "portfolio-theme";

interface ThemeContextValue {
  theme: ThemePreference;
  setTheme: (theme: ThemePreference) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  setTheme: () => {},
});

const listeners = new Set<() => void>();

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

function getSnapshot(): ThemePreference {
  if (typeof window === "undefined") return "dark";
  const stored = window.localStorage.getItem(STORAGE_KEY) as ThemePreference | null;
  if (stored && THEMES.some((t) => t.id === stored)) {
    return stored;
  }
  return "system";
}

function getServerSnapshot(): ThemePreference {
  return "dark";
}

function resolveTheme(pref: ThemePreference): ThemeId {
  if (pref !== "system") return pref;
  if (typeof window === "undefined") return "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const applyTheme = useCallback((pref: ThemePreference) => {
    const resolved = resolveTheme(pref);
    document.documentElement.setAttribute("data-theme", resolved);
  }, []);

  useEffect(() => {
    applyTheme(theme);

    if (theme !== "system") return;
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = () => applyTheme("system");
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, [theme, applyTheme]);

  const setTheme = useCallback(
    (next: ThemePreference) => {
      window.localStorage.setItem(STORAGE_KEY, next);
      applyTheme(next);
      listeners.forEach((listener) => listener());
    },
    [applyTheme]
  );

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
