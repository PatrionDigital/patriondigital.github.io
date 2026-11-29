/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useState } from "react";
import { THEMES, SIDEBAR } from "./tokens";

export const STORAGE_KEY = "patrion-theme";

const ThemeContext = createContext({ theme: "light", toggle: () => {} });

export function readStoredTheme(storage) {
  try {
    const s = storage ?? window.localStorage;
    const value = s.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function systemTheme() {
  try {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  } catch {
    return "light";
  }
}

function applyTheme(theme) {
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  // Native scrollbars and form controls follow the theme too.
  root.style.setProperty("color-scheme", theme);
  for (const [key, value] of Object.entries(THEMES[theme])) {
    root.style.setProperty(`--c-${key}`, value);
  }
  for (const [key, value] of Object.entries(SIDEBAR[theme])) {
    root.style.setProperty(`--sb-${key}`, value);
  }
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => readStoredTheme() ?? systemTheme());

  useLayoutEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const toggle = useCallback(() => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // storage unavailable; the choice just won't persist
      }
      return next;
    });
  }, []);

  const value = useMemo(() => ({ theme, toggle }), [theme, toggle]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
