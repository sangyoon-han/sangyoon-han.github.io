import { describe, expect, it } from "vitest";
import { getStageViewportProfile } from "./stage-viewport";

describe("stage viewport profile", () => {
  it("keeps a landscape desktop stage stable across browser zoom proxies", () => {
    expect(getStageViewportProfile(1440, 900, false)).toBe("desktop");
    expect(getStageViewportProfile(1152, 720, false)).toBe("desktop");
    expect(getStageViewportProfile(960, 600, false)).toBe("desktop");
    expect(getStageViewportProfile(720, 450, false)).toBe("desktop");
    expect(getStageViewportProfile(576, 360, false)).toBe("desktop");
  });

  it("uses the mobile scene for a portrait phone", () => {
    expect(getStageViewportProfile(390, 844, false)).toBe("mobile");
  });

  it("uses the mobile scene for a coarse-pointer phone in landscape", () => {
    expect(getStageViewportProfile(667, 375, true)).toBe("mobile");
  });

  it("uses the intermediate scene for a portrait tablet", () => {
    expect(getStageViewportProfile(1024, 1366, false)).toBe("tablet");
  });
});
