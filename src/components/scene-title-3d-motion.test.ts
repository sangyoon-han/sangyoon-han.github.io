import { describe, expect, it } from "vitest";
import {
  getSceneTitleAnchor,
  getSceneTitleSize,
  getSceneTitleTravelX,
  getSceneTitleYaw,
} from "./scene-title-3d-motion";

describe("3D scene title motion", () => {
  it("keeps long titles smaller and uses a compact mobile scale", () => {
    expect(getSceneTitleSize("Publications", "desktop")).toBeLessThan(
      getSceneTitleSize("Sangyoon", "desktop"),
    );
    expect(getSceneTitleSize("Sangyoon", "mobile")).toBeLessThan(
      getSceneTitleSize("Sangyoon", "desktop"),
    );
    expect(getSceneTitleSize("TACTILE VISION", "desktop")).toBeLessThan(
      getSceneTitleSize("AR AVATAR", "desktop"),
    );
  });

  it("places every title on the ground and moves wider layouts to the left", () => {
    expect(getSceneTitleAnchor("mobile", 1.45)).toEqual({
      x: 0,
      y: -0.55 + 0.012 * 0.78,
    });
    expect(getSceneTitleAnchor("tablet", 2.84)).toEqual({
      x: 2.84 * -0.23,
      y: -1.18 + 0.012,
    });
    expect(getSceneTitleAnchor("desktop", 4.54)).toEqual({
      x: 4.54 * -0.22,
      y: -1.18 + 0.012,
    });
  });

  it("turns with the robot and returns to a frontal angle", () => {
    expect(getSceneTitleYaw(1, 0)).toBe(0);
    expect(getSceneTitleYaw(1, 0.5)).toBeGreaterThan(0);
    expect(getSceneTitleYaw(-1, 0.5)).toBeLessThan(0);
    expect(getSceneTitleYaw(1, 1)).toBe(0);
  });

  it("moves outgoing and incoming meshes through opposite screen edges", () => {
    expect(getSceneTitleTravelX(0, 1, 6, 0, "incoming")).toBe(6);
    expect(getSceneTitleTravelX(0, 1, 6, 1, "incoming")).toBeCloseTo(0);
    expect(getSceneTitleTravelX(0, 1, 6, 1, "outgoing")).toBe(-6);
  });
});
