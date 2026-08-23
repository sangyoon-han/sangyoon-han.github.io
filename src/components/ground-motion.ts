import { SCENE_TRAVEL_EASE } from "../content/scene-motion";
import type { StageViewportProfile } from "./stage-viewport";

export const GROUND_CELL_SIZE = 0.24;
export const GROUND_SECTION_SIZE = GROUND_CELL_SIZE * 4;
export const GROUND_TRAVEL_DISTANCE = GROUND_SECTION_SIZE * 4;
const DESKTOP_GROUND_Y = -1.18;
const MOBILE_GROUND_Y = -0.55;
const DESKTOP_GROUND_SCALE = 1;
const MOBILE_GROUND_SCALE = 0.78;
const GRID_LOCAL_Y = 0.012;

export function getGroundLayout(profile: StageViewportProfile) {
  const isMobile = profile === "mobile";
  const originY = isMobile ? MOBILE_GROUND_Y : DESKTOP_GROUND_Y;
  const scale = isMobile ? MOBILE_GROUND_SCALE : DESKTOP_GROUND_SCALE;

  return {
    originY,
    planeY: originY + GRID_LOCAL_Y * scale,
    scale,
  };
}

function cubicBezierCoordinate(
  parameter: number,
  firstControl: number,
  secondControl: number,
) {
  const inverse = 1 - parameter;
  return (
    3 * inverse * inverse * parameter * firstControl +
    3 * inverse * parameter * parameter * secondControl +
    parameter * parameter * parameter
  );
}

function cubicBezierDerivative(
  parameter: number,
  firstControl: number,
  secondControl: number,
) {
  const inverse = 1 - parameter;
  return (
    3 * inverse * inverse * firstControl +
    6 * inverse * parameter * (secondControl - firstControl) +
    3 * parameter * parameter * (1 - secondControl)
  );
}

export function getGroundTravelProgress(progress: number) {
  const clamped = Math.min(Math.max(progress, 0), 1);
  const [x1, y1, x2, y2] = SCENE_TRAVEL_EASE;
  let parameter = clamped;

  for (let index = 0; index < 6; index += 1) {
    const difference = cubicBezierCoordinate(parameter, x1, x2) - clamped;
    const derivative = cubicBezierDerivative(parameter, x1, x2);
    if (Math.abs(derivative) < 0.00001) break;
    parameter = Math.min(Math.max(parameter - difference / derivative, 0), 1);
  }

  return cubicBezierCoordinate(parameter, y1, y2);
}

export function resolveGroundTravelX(
  origin: number,
  direction: -1 | 1,
  progress: number,
) {
  return origin - direction * GROUND_TRAVEL_DISTANCE * getGroundTravelProgress(progress);
}

export function wrapGroundTravelX(offset: number) {
  return (
    ((offset % GROUND_SECTION_SIZE) + GROUND_SECTION_SIZE) % GROUND_SECTION_SIZE
  );
}
