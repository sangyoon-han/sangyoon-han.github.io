import { getGroundLayout, getGroundTravelProgress } from "./ground-motion";
import type { StageViewportProfile } from "./stage-viewport";

export const SCENE_TITLE_DEPTH = -0.88;
export const SCENE_TITLE_TURN_RADIANS = 0.2;

const TITLE_SIZE_BY_NAME: Record<string, number> = {
  "AI CURATION": 0.4,
  "AR AVATAR": 0.46,
  "AR GLASSES": 0.43,
  About: 0.65,
  Contact: 0.56,
  Experience: 0.44,
  Honors: 0.6,
  "MOTION EFFECTS": 0.34,
  Patents: 0.56,
  Projects: 0.53,
  Publications: 0.36,
  Research: 0.53,
  "SIGN AVATAR": 0.4,
  Sangyoon: 0.53,
  "TACTILE VISION": 0.34,
};

function smoothstep(edgeStart: number, edgeEnd: number, value: number) {
  const progress = Math.min(
    Math.max((value - edgeStart) / (edgeEnd - edgeStart), 0),
    1,
  );
  return progress * progress * (3 - 2 * progress);
}

export function getSceneTitleSize(
  title: string,
  viewportProfile: StageViewportProfile,
) {
  const desktopSize = TITLE_SIZE_BY_NAME[title] ?? 0.5;
  if (viewportProfile === "mobile") return desktopSize * 0.58;
  if (viewportProfile === "tablet") return desktopSize * 0.8;
  return desktopSize;
}

export function getSceneTitleAnchor(
  viewportProfile: StageViewportProfile,
  viewportWidth: number,
) {
  const groundY = getGroundLayout(viewportProfile).planeY;

  if (viewportProfile === "mobile") {
    return { x: 0, y: groundY };
  }

  if (viewportProfile === "tablet") {
    return { x: viewportWidth * -0.23, y: groundY };
  }

  return { x: viewportWidth * -0.22, y: groundY };
}

export function getSceneTitleYaw(direction: -1 | 1, progress: number) {
  const clamped = Math.min(Math.max(progress, 0), 1);
  const turnIn = smoothstep(0, 0.18, clamped);
  const turnOut = 1 - smoothstep(0.82, 1, clamped);
  return direction * SCENE_TITLE_TURN_RADIANS * turnIn * turnOut;
}

export function getSceneTitleTravelX(
  anchorX: number,
  direction: -1 | 1,
  distance: number,
  progress: number,
  role: "incoming" | "outgoing",
) {
  const eased = getGroundTravelProgress(progress);
  return role === "outgoing"
    ? anchorX - direction * distance * eased
    : anchorX + direction * distance * (1 - eased);
}
