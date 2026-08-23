import { describe, expect, it } from "vitest";
import {
  CHARACTER_REACTION_VOICE,
  getCharacterReactionFile,
  getCharacterReactionLine,
} from "./character-reactions";

describe("character reaction voice", () => {
  it("maps all nine click motions to unique screen lines and audio files", () => {
    const entries = Object.entries(CHARACTER_REACTION_VOICE);
    const transcripts = entries.map(([, item]) => item.transcript);
    const files = entries.map(([, item]) => item.file);

    expect(entries).toHaveLength(9);
    expect(new Set(transcripts).size).toBe(9);
    expect(new Set(files).size).toBe(9);
    expect(files.every((file) => file.endsWith(".wav"))).toBe(true);
    expect(transcripts.join(" ")).not.toMatch(/Sangyoon/i);
  });

  it("keeps the dramatic motion paired with the requested Oops line", () => {
    expect(getCharacterReactionLine("dramatic")).toBe("Oops!!");
    expect(getCharacterReactionFile("dramatic")).toBe("reaction-oops.wav");
  });

  it("localizes reaction text without changing its audio pairing", () => {
    expect(getCharacterReactionLine("dramatic", "ko")).toBe("이런!!");
    expect(getCharacterReactionFile("dramatic")).toBe("reaction-oops.wav");
  });
});
