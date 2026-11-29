import { render, screen, act } from "@testing-library/react";
import { vi, test, expect, beforeEach } from "vitest";
import { ThemeProvider, useTheme, readStoredTheme, STORAGE_KEY } from "./ThemeProvider";
import { THEMES } from "./tokens";

function mockSystem(dark) {
  vi.stubGlobal("matchMedia", (query) => ({
    matches: dark && query === "(prefers-color-scheme: dark)",
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
}

function Probe() {
  const { theme, toggle } = useTheme();
  return <button onClick={toggle}>{theme}</button>;
}

beforeEach(() => {
  localStorage.clear();
  document.documentElement.removeAttribute("data-theme");
});

test("first visit follows prefers-color-scheme", () => {
  mockSystem(true);
  render(<ThemeProvider><Probe /></ThemeProvider>);
  expect(document.documentElement).toHaveAttribute("data-theme", "dark");
});

test("stored choice wins over the system", () => {
  mockSystem(true);
  localStorage.setItem(STORAGE_KEY, "light");
  render(<ThemeProvider><Probe /></ThemeProvider>);
  expect(document.documentElement).toHaveAttribute("data-theme", "light");
});

test("toggle flips theme, writes storage and CSS vars", () => {
  mockSystem(false);
  render(<ThemeProvider><Probe /></ThemeProvider>);
  const root = document.documentElement;
  expect(root).toHaveAttribute("data-theme", "light");
  expect(root.style.getPropertyValue("--c-ground")).toBe(THEMES.light.ground);
  act(() => screen.getByRole("button").click());
  expect(root).toHaveAttribute("data-theme", "dark");
  expect(localStorage.getItem(STORAGE_KEY)).toBe("dark");
  expect(root.style.getPropertyValue("--c-ground")).toBe(THEMES.dark.ground);
  expect(root.style.getPropertyValue("--sb-bg")).toBe("#00106b");
});

test("color-scheme follows the theme so native scrollbars and controls match", () => {
  mockSystem(false);
  render(<ThemeProvider><Probe /></ThemeProvider>);
  const root = document.documentElement;
  expect(root.style.getPropertyValue("color-scheme")).toBe("light");
  act(() => screen.getByRole("button").click());
  expect(root.style.getPropertyValue("color-scheme")).toBe("dark");
});

test("readStoredTheme returns null when storage throws", () => {
  const broken = { getItem() { throw new Error("denied"); } };
  expect(readStoredTheme(broken)).toBeNull();
});

test("rejects junk stored values", () => {
  expect(readStoredTheme({ getItem: () => "purple" })).toBeNull();
});
