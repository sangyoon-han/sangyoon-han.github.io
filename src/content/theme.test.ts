import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getInitialTheme, THEME_STORAGE_KEY } from "./theme";

describe("portfolio theme", () => {
  beforeEach(() => window.localStorage.clear());
  afterEach(() => vi.restoreAllMocks());

  it("uses the saved theme when available", () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, "dark");
    expect(getInitialTheme()).toBe("dark");
  });

  it("defaults to light when there is no saved or dark system preference", () => {
    expect(getInitialTheme()).toBe("light");
  });

  it("uses the browser dark preference when there is no saved theme", () => {
    vi.spyOn(window, "matchMedia").mockImplementation(
      (query) =>
        ({
          matches: query === "(prefers-color-scheme: dark)",
          media: query,
          onchange: null,
          addEventListener: () => undefined,
          removeEventListener: () => undefined,
          addListener: () => undefined,
          removeListener: () => undefined,
          dispatchEvent: () => false,
        }) as MediaQueryList,
    );

    expect(getInitialTheme()).toBe("dark");
  });

  it("keeps a saved light choice even when the browser prefers dark", () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, "light");
    vi.spyOn(window, "matchMedia").mockImplementation(
      (query) =>
        ({
          matches: true,
          media: query,
        }) as MediaQueryList,
    );

    expect(getInitialTheme()).toBe("light");
  });
});
