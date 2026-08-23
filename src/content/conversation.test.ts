import { describe, expect, it } from "vitest";
import {
  getDialogueNode,
  getParentView,
  parsePortfolioHash,
  robotVoiceLines,
  serializePortfolioView,
} from "./conversation";

describe("portfolio navigation state", () => {
  it("round-trips section, project and publication hashes", () => {
    expect(parsePortfolioHash(serializePortfolioView({ id: "projects" }))).toEqual({
      id: "projects",
    });
    expect(
      parsePortfolioHash(serializePortfolioView({ id: "project", item: 2 })),
    ).toEqual({ id: "project", item: 2 });
    expect(
      parsePortfolioHash(serializePortfolioView({ id: "publications" })),
    ).toEqual({ id: "publications" });
    expect(
      parsePortfolioHash(serializePortfolioView({ id: "publication", item: 5 })),
    ).toEqual({ id: "publication", item: 5 });
  });

  it("falls back safely for unknown or invalid hashes", () => {
    expect(parsePortfolioHash("#unknown")).toEqual({ id: "home" });
    expect(parsePortfolioHash("#projects/999")).toEqual({ id: "projects" });
    expect(parsePortfolioHash("#research/publications/999")).toEqual({ id: "publications" });
  });

  it("returns to the correct parent section", () => {
    expect(getParentView({ id: "project", item: 0 })).toEqual({ id: "projects" });
    expect(getParentView({ id: "publication", item: 0 })).toEqual({ id: "publications" });
    expect(getParentView({ id: "patents" })).toEqual({ id: "research" });
    expect(getParentView({ id: "experience" })).toEqual({ id: "home" });
  });

  it("keeps every guided response set concise", () => {
    const views = [
      { id: "home" as const },
      { id: "projects" as const },
      { id: "project" as const, item: 0 },
      { id: "research" as const },
      { id: "publications" as const },
      { id: "publication" as const, item: 0 },
      { id: "patents" as const },
      { id: "honors" as const },
      { id: "experience" as const },
      { id: "about" as const },
      { id: "contact" as const },
    ];

    views.forEach((view) => {
      const node = getDialogueNode(view);
      expect(node.choices.length).toBeGreaterThan(0);
      expect(node.choices.length).toBeLessThanOrEqual(4);
      expect(node.message).toBe(robotVoiceLines[node.voiceCue].transcript);
      expect(node.voiceFile).toBe(robotVoiceLines[node.voiceCue].file);
    });
  });

  it("gives every project detail its own voice cue", () => {
    const cues = Array.from({ length: 6 }, (_, item) =>
      getDialogueNode({ id: "project", item }).voiceCue,
    );

    expect(new Set(cues).size).toBe(6);
  });

  it("gives every publication detail its own voice cue", () => {
    const cues = Array.from({ length: 12 }, (_, item) =>
      getDialogueNode({ id: "publication", item }).voiceCue,
    );

    expect(new Set(cues).size).toBe(12);
  });

  it("localizes screen dialogue while keeping the approved English audio files", () => {
    const english = getDialogueNode({ id: "home" }, "en");
    const korean = getDialogueNode({ id: "home" }, "ko");

    expect(korean.message).toContain("AI, AR/VR, HCI");
    expect(korean.message).not.toBe(english.message);
    expect(korean.voiceCue).toBe(english.voiceCue);
    expect(korean.voiceFile).toBe(english.voiceFile);
    expect(korean.choices.map((choice) => choice.label)).toEqual([
      "Recent projects",
      "Research",
      "Experience",
      "About Sangyoon",
    ]);
  });

  it("keeps guide scripts short, first-person and navigation-oriented", () => {
    Object.values(robotVoiceLines).forEach(({ transcript }) => {
      const words = transcript.match(/[A-Za-z0-9&-]+/g) ?? [];
      expect(words.length).toBeGreaterThanOrEqual(15);
      expect(words.length).toBeLessThanOrEqual(30);
      expect(transcript).not.toMatch(/Sangyoon/i);
      expect(transcript).toMatch(/\b(I|my|me)\b/i);
      expect(transcript).toMatch(
        /\b(start|continue|browse|return|open|jump|see)\b/i,
      );
    });
  });

  it("labels the final project's loop back to the first project", () => {
    expect(getDialogueNode({ id: "project", item: 5 }).choices[0]).toEqual({
      label: "First project",
      target: { id: "project", item: 0 },
    });
  });

  it("labels the final paper's loop back to the first paper", () => {
    expect(getDialogueNode({ id: "publication", item: 11 }).choices[0]).toEqual({
      label: "First paper",
      target: { id: "publication", item: 0 },
    });
  });
});
