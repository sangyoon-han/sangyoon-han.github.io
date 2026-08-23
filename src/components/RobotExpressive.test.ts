import { describe, expect, it } from "vitest";
import {
  getPointerReactionTargets,
  resolveActiveAnimationName,
  resolveAnimationName,
  resolveAnimationTimeScale,
  resolveTravelFacingYaw,
} from "./RobotExpressive";

describe("resolveAnimationName", () => {
  it("keeps model-specific clip names behind normalized commands", () => {
    expect(resolveAnimationName("idle")).toBe("Idle");
    expect(resolveAnimationName("wave")).toBe("Wave");
    expect(resolveAnimationName("react-positive")).toBe("ThumbsUp");
    expect(resolveAnimationName("react-negative")).toBe("No");
    expect(resolveAnimationName("affirm")).toBe("Yes");
    expect(resolveAnimationName("celebrate")).toBe("Dance");
    expect(resolveAnimationName("jump")).toBe("Jump");
    expect(resolveAnimationName("dramatic")).toBe("Death");
    expect(resolveAnimationName("punch")).toBe("Punch");
    expect(resolveAnimationName("sit")).toBe("Sitting");
    expect(resolveAnimationName("walk")).toBe("Walking");
    expect(resolveAnimationName("run")).toBe("Running");
    expect(resolveAnimationName("walk-jump")).toBe("WalkJump");
  });
});

describe("resolveAnimationTimeScale", () => {
  it("matches the running cycle to the shorter spatial transition", () => {
    expect(resolveAnimationTimeScale("walk")).toBe(1);
    expect(resolveAnimationTimeScale("run")).toBe(1.35);
  });
});

describe("resolveTravelFacingYaw", () => {
  it("faces the robot toward horizontal locomotion", () => {
    expect(resolveTravelFacingYaw({ name: "walk", sequence: 1, direction: 1 })).toBeGreaterThan(0);
    expect(resolveTravelFacingYaw({ name: "run", sequence: 2, direction: -1 })).toBeLessThan(0);
    expect(resolveTravelFacingYaw({ name: "idle", sequence: 3 })).toBe(0);
  });
});

describe("getPointerReactionTargets", () => {
  it("turns the head toward an active cursor and reacts to quick movement", () => {
    const reaction = getPointerReactionTargets(
      { x: 0.8, y: -0.5, active: true, motion: 0.9 },
      false,
      "idle",
    );

    expect(reaction.headYaw).toBeGreaterThan(0);
    expect(reaction.headPitch).toBeLessThan(0);
    expect(reaction.groupX).toBe(0);
    expect(reaction.groupYaw).toBe(0);
    expect(reaction.surprise).toBeGreaterThan(0.6);
  });

  it("stays neutral for reduced motion and while the pointer is outside", () => {
    const pointer = { x: 1, y: 1, active: true, motion: 1 };
    const reduced = getPointerReactionTargets(pointer, true, "idle");
    const inactive = getPointerReactionTargets(
      { ...pointer, active: false },
      false,
      "idle",
    );

    expect(reduced.headYaw).toBe(0);
    expect(reduced.surprise).toBe(0);
    expect(inactive.headYaw).toBe(0);
    expect(inactive.groupY).toBe(-1.02);
  });

  it("gives explicit animation commands priority over cursor tracking", () => {
    const pointer = { x: 1, y: 0, active: true, motion: 1 };
    const idle = getPointerReactionTargets(pointer, false, "idle");
    const waving = getPointerReactionTargets(pointer, false, "wave");

    expect(waving.headYaw).toBeLessThan(idle.headYaw);
    expect(waving.surprise).toBeLessThan(idle.surprise);
  });

  it("lowers the stage origin while jumping to keep the body in frame", () => {
    const pointer = { x: 0, y: 0, active: false, motion: 0 };
    const standing = getPointerReactionTargets(pointer, false, "idle");
    const jumping = getPointerReactionTargets(pointer, false, "jump");

    expect(jumping.groupY).toBeLessThan(standing.groupY);
  });
});

describe("resolveActiveAnimationName", () => {
  it("keeps the idle body animation active while the face tracks the cursor", () => {
    expect(resolveActiveAnimationName("idle", false)).toBe("Idle");
  });

  it("keeps explicit reactions ahead of cursor attention", () => {
    expect(resolveActiveAnimationName("wave", false)).toBe("Wave");
    expect(resolveActiveAnimationName("react-positive", false)).toBe(
      "ThumbsUp",
    );
    expect(resolveActiveAnimationName("celebrate", false)).toBe(
      "Dance",
    );
  });

  it("uses the static pose for reduced motion", () => {
    expect(resolveActiveAnimationName("wave", true)).toBe("Standing");
  });
});
