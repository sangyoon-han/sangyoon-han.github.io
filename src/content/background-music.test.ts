import { describe, expect, it } from "vitest";
import { getBackgroundMusicCue } from "./background-music";

describe("background music scene mapping", () => {
  it("uses the motion cue during every animated scene change", () => {
    expect(getBackgroundMusicCue({ id: "home" }, true)).toBe("motion");
    expect(getBackgroundMusicCue({ id: "contact" }, true)).toBe("motion");
  });

  it("maps content, closing, and general views to their cue families", () => {
    expect(getBackgroundMusicCue({ id: "home" }, false)).toBe("base");
    expect(getBackgroundMusicCue({ id: "about" }, false)).toBe("base");
    expect(getBackgroundMusicCue({ id: "experience" }, false)).toBe("base");
    expect(getBackgroundMusicCue({ id: "projects" }, false)).toBe("focus");
    expect(getBackgroundMusicCue({ id: "project", item: 2 }, false)).toBe(
      "focus",
    );
    expect(getBackgroundMusicCue({ id: "research" }, false)).toBe("focus");
    expect(getBackgroundMusicCue({ id: "publication", item: 5 }, false)).toBe("focus");
    expect(getBackgroundMusicCue({ id: "contact" }, false)).toBe("end");
  });
});
