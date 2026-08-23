import type { PortfolioView } from "./conversation";

export type BackgroundMusicCue = "base" | "motion" | "focus" | "end";

export const BACKGROUND_MUSIC_CUES: Record<
  BackgroundMusicCue,
  { title: string; file: string }
> = {
  base: { title: "Null Surface", file: "null-surface.mp3" },
  motion: { title: "Null Transit", file: "null-surface-motion.mp3" },
  focus: { title: "Null Index", file: "null-surface-focus.mp3" },
  end: { title: "Null Resolve", file: "null-surface-end.mp3" },
};

export function getBackgroundMusicCue(
  view: PortfolioView,
  travelling: boolean,
): BackgroundMusicCue {
  if (travelling) return "motion";
  if (view.id === "contact") return "end";
  if (
    view.id === "projects" ||
    view.id === "project" ||
    view.id === "research" ||
    view.id === "publications" ||
    view.id === "publication" ||
    view.id === "patents" ||
    view.id === "honors"
  ) {
    return "focus";
  }
  return "base";
}
