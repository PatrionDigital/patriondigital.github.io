import { test, expect } from "vitest";
import { THEMES, SIDEBAR } from "./tokens";

test("primaries are the Pantone values", () => {
  expect(THEMES.light.tool).toBe("#001489");
  expect(THEMES.light.game).toBe("#59cbe8");
  expect(THEMES.dark.tool).toBe("#4b63d8");
  expect(THEMES.light.onGame).toBe("#0b1233");
  expect(SIDEBAR.light.bg).toBe("#001489");
  expect(SIDEBAR.dark.bg).toBe("#00106b");
});

test("light and dark define the same keys", () => {
  expect(Object.keys(THEMES.dark).sort()).toEqual(Object.keys(THEMES.light).sort());
  expect(Object.keys(SIDEBAR.dark).sort()).toEqual(Object.keys(SIDEBAR.light).sort());
});
