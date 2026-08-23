import { describe, expect, it } from "vitest";
import font from "../assets/helvetiker-bold.typeface.json";

const glyphs = font.glyphs as Record<string, unknown>;

describe("3D scene title font", () => {
  it("keeps the complete typeface payload", () => {
    expect(Object.keys(glyphs)).toHaveLength(207);
  });

  it("contains every Latin letter used by scene titles", () => {
    for (const character of "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz") {
      expect(glyphs).toHaveProperty(character);
    }
  });
});
