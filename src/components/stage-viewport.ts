export type StageViewportProfile = "desktop" | "tablet" | "mobile";

export const STAGE_TABLET_BREAKPOINT = 1080;
export const STAGE_MOBILE_BREAKPOINT = 760;
export const STAGE_PORTRAIT_ASPECT = 4 / 5;

function hasCoarsePointer() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(pointer: coarse)").matches
  );
}

export function getStageViewportProfile(
  canvasWidth: number,
  canvasHeight: number,
  coarsePointer = hasCoarsePointer(),
): StageViewportProfile {
  const aspectRatio = canvasWidth / Math.max(canvasHeight, 1);
  const usesResponsiveScene =
    coarsePointer || aspectRatio <= STAGE_PORTRAIT_ASPECT;

  if (!usesResponsiveScene) return "desktop";
  if (canvasWidth <= STAGE_MOBILE_BREAKPOINT) return "mobile";
  if (canvasWidth <= STAGE_TABLET_BREAKPOINT) return "tablet";
  return "desktop";
}
