import {
  Component,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  type ErrorInfo,
  type PointerEvent,
  type ReactNode,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Grid, useProgress } from "@react-three/drei";
import type { Group } from "three";
import { RobotExpressive } from "./RobotExpressive";
import { SceneTitle3D } from "./SceneTitle3D";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";
import { SCENE_TRAVEL_DURATION } from "../content/scene-motion";
import { localeCopy, type Locale } from "../content/locale";
import type { Theme } from "../content/theme";
import {
  GROUND_CELL_SIZE,
  GROUND_SECTION_SIZE,
  getGroundLayout,
  resolveGroundTravelX,
  wrapGroundTravelX,
} from "./ground-motion";
import { getStageViewportProfile } from "./stage-viewport";

export type CharacterCommandName =
  | "idle"
  | "wave"
  | "react-positive"
  | "react-negative"
  | "affirm"
  | "celebrate"
  | "jump"
  | "dramatic"
  | "punch"
  | "sit"
  | "walk"
  | "run"
  | "walk-jump";

export type CharacterCommandEvent = {
  name: CharacterCommandName;
  sequence: number;
  direction?: -1 | 0 | 1;
};

export type CharacterPointerState = {
  x: number;
  y: number;
  active: boolean;
  motion: number;
  updatedAt: number;
};

export type CharacterTravelState = {
  sequence: number;
  direction: -1 | 1;
  duration: number;
  fromTitle: string;
  toTitle: string;
};

type CharacterStageProps = {
  command: CharacterCommandEvent;
  locale: Locale;
  theme: Theme;
  title: string;
  travel: CharacterTravelState | null;
  onActivate: () => void;
  onCommandSettled: () => void;
};

type BoundaryState = { failed: boolean };

class CharacterErrorBoundary extends Component<
  {
    children: ReactNode;
    message: string;
    remainsUsable: string;
  },
  BoundaryState
> {
  state: BoundaryState = { failed: false };

  static getDerivedStateFromError(): BoundaryState {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("3D character failed to render", error, info.componentStack);
  }

  render() {
    if (this.state.failed) {
      return (
        <StaticStageState
          message={this.props.message}
          remainsUsable={this.props.remainsUsable}
        />
      );
    }

    return this.props.children;
  }
}

function StaticStageState({
  message,
  remainsUsable,
}: {
  message: string;
  remainsUsable: string;
}) {
  return (
    <div className="stage-fallback" role="status">
      <div className="robot-skeleton" aria-hidden="true">
        <span className="robot-skeleton__head" />
        <span className="robot-skeleton__body" />
        <span className="robot-skeleton__legs" />
      </div>
      <p>{message}. {remainsUsable}</p>
    </div>
  );
}

function LoadingState({ label }: { label: string }) {
  const { active, progress } = useProgress();
  if (!active) return null;

  return (
    <div className="stage-loading" role="status" aria-live="polite">
      <span className="stage-loading__line" aria-hidden="true" />
      <span>{label} {Math.round(progress)}%</span>
    </div>
  );
}

function GroundSurface({
  reduceMotion,
  theme,
  travel,
}: {
  reduceMotion: boolean;
  theme: Theme;
  travel: CharacterTravelState | null;
}) {
  const canvasSize = useThree((state) => state.size);
  const viewportProfile = getStageViewportProfile(
    canvasSize.width,
    canvasSize.height,
  );
  const ground = getGroundLayout(viewportProfile);
  const movingGrid = useRef<Group>(null);
  const travelState = useRef({
    active: false,
    direction: 1 as -1 | 1,
    duration: SCENE_TRAVEL_DURATION,
    elapsed: 0,
    origin: 0,
  });

  useEffect(() => {
    const state = travelState.current;

    if (!travel || reduceMotion) {
      if (state.active && movingGrid.current) {
        state.origin = wrapGroundTravelX(
          resolveGroundTravelX(state.origin, state.direction, 1),
        );
        movingGrid.current.position.x = state.origin;
      }
      state.active = false;
      return;
    }

    state.active = true;
    state.direction = travel.direction;
    state.duration = travel.duration;
    state.elapsed = 0;
    state.origin = wrapGroundTravelX(movingGrid.current?.position.x ?? state.origin);
  }, [reduceMotion, travel]);

  useFrame((_, delta) => {
    const state = travelState.current;
    if (!movingGrid.current || !state.active) return;

    state.elapsed = Math.min(state.elapsed + delta, state.duration);
    const progress = state.duration > 0 ? state.elapsed / state.duration : 1;
    movingGrid.current.position.x = resolveGroundTravelX(
      state.origin,
      state.direction,
      progress,
    );

    if (progress >= 1) {
      state.origin = wrapGroundTravelX(movingGrid.current.position.x);
      movingGrid.current.position.x = state.origin;
      state.active = false;
    }
  });

  return (
    <group position={[0, ground.originY, 0]} scale={ground.scale}>
      <group ref={movingGrid}>
        <Grid
          position={[0, 0.012, 0]}
          args={[12, 12]}
          renderOrder={-1}
          cellColor={theme === "dark" ? "#404649" : "#879f99"}
          cellSize={GROUND_CELL_SIZE}
          cellThickness={0.36}
          fadeDistance={5.4}
          fadeFrom={0}
          fadeStrength={1.8}
          infiniteGrid
          sectionColor={theme === "dark" ? "#5a6265" : "#64877f"}
          sectionSize={GROUND_SECTION_SIZE}
          sectionThickness={0.66}
        />
      </group>
      <ContactShadows
        position={[0, 0.024, 0]}
        color={theme === "dark" ? "#020304" : "#243b36"}
        opacity={theme === "dark" ? 0.5 : 0.27}
        scale={4.8}
        blur={2.45}
        far={3.5}
        resolution={256}
      />
    </group>
  );
}

export function CharacterStage({
  command,
  locale,
  theme,
  title,
  travel,
  onActivate,
  onCommandSettled,
}: CharacterStageProps) {
  const pointer = useRef<CharacterPointerState>({
    x: 0,
    y: 0,
    active: false,
    motion: 0,
    updatedAt: 0,
  });
  const reduceMotion = usePrefersReducedMotion();
  const copy = localeCopy[locale].stage;

  const handlePointerEnter = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (event.pointerType === "touch") return;
      pointer.current.active = true;
      pointer.current.updatedAt = 0;
    },
    [],
  );

  const handlePointerMove = useCallback((event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;

    const rect = event.currentTarget.getBoundingClientRect();
    const nextX = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const nextY = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    const elapsed = pointer.current.updatedAt
      ? Math.max(event.timeStamp - pointer.current.updatedAt, 8)
      : 0;
    const distance = Math.hypot(
      nextX - pointer.current.x,
      nextY - pointer.current.y,
    );
    const motion = elapsed ? Math.min((distance / elapsed) * 120, 1) : 0;

    pointer.current.x = nextX;
    pointer.current.y = nextY;
    pointer.current.active = true;
    pointer.current.motion = Math.max(pointer.current.motion, motion);
    pointer.current.updatedAt = event.timeStamp;
  }, []);

  const resetPointer = useCallback(() => {
    pointer.current.x = 0;
    pointer.current.y = 0;
    pointer.current.active = false;
    pointer.current.motion = 0;
    pointer.current.updatedAt = 0;
  }, []);

  return (
    <div
      className="character-stage"
      data-command={command.name}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      onPointerCancel={resetPointer}
    >
      <CharacterErrorBoundary
        message={copy.previewUnavailable}
        remainsUsable={copy.remainsUsable}
      >
        <Canvas
          aria-hidden="true"
          camera={{ position: [0, 1.05, 5.15], fov: 34 }}
          dpr={[1, 1.5]}
          frameloop={reduceMotion ? "demand" : "always"}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          fallback={
            <StaticStageState
              message={copy.webglUnsupported}
              remainsUsable={copy.remainsUsable}
            />
          }
          shadows
        >
          <ambientLight intensity={theme === "dark" ? 1.25 : 1.9} />
          <directionalLight
            position={[3, 5, 4]}
            intensity={theme === "dark" ? 2.7 : 3.2}
            color={theme === "dark" ? "#e4e8e7" : "#f8faf9"}
            castShadow
          />
          <directionalLight
            position={[-4, 2, 2]}
            intensity={theme === "dark" ? 1.15 : 1.4}
            color={theme === "dark" ? "#a8b0b1" : "#b9d9d2"}
          />
          <Suspense fallback={null}>
            <SceneTitle3D
              theme={theme}
              title={title}
              travel={travel}
              reduceMotion={reduceMotion}
            />
            <RobotExpressive
              command={command}
              pointer={pointer}
              reduceMotion={reduceMotion}
              onActivate={onActivate}
              onCommandSettled={onCommandSettled}
            />
            <GroundSurface reduceMotion={reduceMotion} theme={theme} travel={travel} />
          </Suspense>
        </Canvas>
      </CharacterErrorBoundary>

      <LoadingState label={copy.loading} />

    </div>
  );
}
