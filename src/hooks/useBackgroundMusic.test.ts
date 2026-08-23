import { describe, expect, it } from "vitest";
import {
  BACKGROUND_MUSIC_CROSSFADE_SECONDS,
  BACKGROUND_MUSIC_CUE_LEVELS,
  BACKGROUND_MUSIC_DUCKED_LEVEL,
  BACKGROUND_MUSIC_LEVEL,
  BACKGROUND_MUSIC_SCENE_CROSSFADE_SECONDS,
  buildEqualPowerCrossfadeCurves,
  buildCrossfadedLoopChannel,
} from "./useBackgroundMusic";

describe("background music loop processing", () => {
  it("folds the ending into the opening and removes the overlap length", () => {
    const source = Float32Array.from([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
    const loop = buildCrossfadedLoopChannel(source, 2);

    expect(Array.from(loop)).toEqual([8, 1, 2, 3, 4, 5, 6, 7]);
    expect(loop).toHaveLength(source.length - 2);
  });

  it("uses a quiet bed and a lower speech-ducked level", () => {
    expect(BACKGROUND_MUSIC_CROSSFADE_SECONDS).toBe(2.4);
    expect(BACKGROUND_MUSIC_SCENE_CROSSFADE_SECONDS).toBe(1.2);
    expect(BACKGROUND_MUSIC_CUE_LEVELS.motion).toBe(0.82);
    expect(BACKGROUND_MUSIC_CUE_LEVELS.motion).toBeLessThan(
      BACKGROUND_MUSIC_CUE_LEVELS.base,
    );
    expect(BACKGROUND_MUSIC_LEVEL).toBe(0.16);
    expect(BACKGROUND_MUSIC_DUCKED_LEVEL).toBe(0.045);
    expect(BACKGROUND_MUSIC_DUCKED_LEVEL).toBeLessThan(BACKGROUND_MUSIC_LEVEL);
  });

  it("keeps equal power through scene crossfades", () => {
    const { fadeIn, fadeOut } = buildEqualPowerCrossfadeCurves(65);
    const midpoint = Math.floor(fadeIn.length / 2);

    expect(fadeIn[0]).toBeCloseTo(0);
    expect(fadeOut[0]).toBeCloseTo(1);
    expect(fadeIn.at(-1)).toBeCloseTo(1);
    expect(fadeOut.at(-1)).toBeCloseTo(0);
    expect(fadeIn[midpoint] ** 2 + fadeOut[midpoint] ** 2).toBeCloseTo(1);
  });
});
