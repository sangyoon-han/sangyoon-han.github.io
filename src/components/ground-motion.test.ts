import { describe, expect, it } from "vitest";
import {
  GROUND_SECTION_SIZE,
  GROUND_TRAVEL_DISTANCE,
  getGroundLayout,
  getGroundTravelProgress,
  resolveGroundTravelX,
  wrapGroundTravelX,
} from "./ground-motion";

describe("ground travel", () => {
  it("exposes the visible grid plane for grounded scene objects", () => {
    expect(getGroundLayout("desktop")).toEqual({
      originY: -1.18,
      planeY: -1.18 + 0.012,
      scale: 1,
    });
    expect(getGroundLayout("mobile")).toEqual({
      originY: -0.55,
      planeY: -0.55 + 0.012 * 0.78,
      scale: 0.78,
    });
  });

  it("uses the same slow-fast-slow rhythm as the scene title", () => {
    expect(getGroundTravelProgress(0)).toBe(0);
    expect(getGroundTravelProgress(0.25)).toBeLessThan(0.2);
    expect(getGroundTravelProgress(0.5)).toBeCloseTo(0.5, 4);
    expect(getGroundTravelProgress(0.75)).toBeGreaterThan(0.8);
    expect(getGroundTravelProgress(1)).toBe(1);
  });

  it("moves opposite the robot travel direction", () => {
    expect(resolveGroundTravelX(0, 1, 0.5)).toBeLessThan(0);
    expect(resolveGroundTravelX(0, -1, 0.5)).toBeGreaterThan(0);
  });

  it("finishes on an equivalent grid phase", () => {
    expect(GROUND_TRAVEL_DISTANCE % GROUND_SECTION_SIZE).toBeCloseTo(0, 8);
    expect(wrapGroundTravelX(resolveGroundTravelX(0, 1, 1))).toBeCloseTo(0, 8);
    expect(wrapGroundTravelX(resolveGroundTravelX(0, -1, 1))).toBeCloseTo(0, 8);
  });
});
