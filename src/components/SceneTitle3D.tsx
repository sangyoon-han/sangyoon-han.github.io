import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Center, Text3D } from "@react-three/drei";
import type { Group } from "three";
import helvetikerBold from "../assets/helvetiker-bold.typeface.json";
import type { Theme } from "../content/theme";
import type { CharacterTravelState } from "./CharacterStage";
import {
  getSceneTitleAnchor,
  getSceneTitleSize,
  getSceneTitleTravelX,
  getSceneTitleYaw,
  SCENE_TITLE_DEPTH,
} from "./scene-title-3d-motion";
import { getStageViewportProfile } from "./stage-viewport";

type SceneTitle3DProps = {
  theme: Theme;
  title: string;
  travel: CharacterTravelState | null;
  reduceMotion: boolean;
};

type Text3DFont = React.ComponentProps<typeof Text3D>["font"];

const FONT = helvetikerBold as unknown as Text3DFont;
const TITLE_COLORS = {
  light: { front: "#4b5955", side: "#a1ada9" },
  dark: { front: "#596163", side: "#2e3436" },
} satisfies Record<Theme, { front: string; side: string }>;

function TitleMesh({ theme, title }: { theme: Theme; title: string }) {
  const canvasSize = useThree((state) => state.size);
  const viewportProfile = getStageViewportProfile(
    canvasSize.width,
    canvasSize.height,
  );
  const size = getSceneTitleSize(title, viewportProfile);
  const colors = TITLE_COLORS[theme];

  return (
    <Center cacheKey={title} disableZ top>
      <Text3D
        font={FONT}
        size={size}
        height={size * 0.3}
        curveSegments={8}
        bevelEnabled
        bevelSize={size * 0.012}
        bevelThickness={size * 0.032}
        bevelSegments={3}
        letterSpacing={size * -0.075}
        castShadow
        receiveShadow
      >
        {title}
        <meshStandardMaterial
          attach="material-0"
          color={colors.front}
          metalness={0.03}
          roughness={0.7}
        />
        <meshStandardMaterial
          attach="material-1"
          color={colors.side}
          metalness={0.02}
          roughness={0.78}
        />
      </Text3D>
    </Center>
  );
}

export function SceneTitle3D({
  theme,
  title,
  travel,
  reduceMotion,
}: SceneTitle3DProps) {
  const currentGroup = useRef<Group>(null);
  const outgoingGroup = useRef<Group>(null);
  const canvasSize = useThree((state) => state.size);
  const viewportWidth = useThree((state) => state.viewport.width);
  const timing = useRef({ sequence: -1, elapsed: 0 });
  const viewportProfile = getStageViewportProfile(
    canvasSize.width,
    canvasSize.height,
  );
  const anchor = getSceneTitleAnchor(viewportProfile, viewportWidth);
  const travelDistance = viewportWidth * 1.36;

  useFrame((_, delta) => {
    if (!currentGroup.current) return;

    if (!travel || reduceMotion) {
      timing.current.sequence = -1;
      timing.current.elapsed = 0;
      currentGroup.current.position.x = anchor.x;
      currentGroup.current.rotation.y = 0;
      return;
    }

    if (timing.current.sequence !== travel.sequence) {
      timing.current.sequence = travel.sequence;
      timing.current.elapsed = 0;
    }

    timing.current.elapsed = Math.min(
      timing.current.elapsed + delta,
      travel.duration,
    );
    const progress =
      travel.duration > 0 ? timing.current.elapsed / travel.duration : 1;
    const yaw = getSceneTitleYaw(travel.direction, progress);

    currentGroup.current.position.x = getSceneTitleTravelX(
      anchor.x,
      travel.direction,
      travelDistance,
      progress,
      "incoming",
    );
    currentGroup.current.rotation.y = yaw;

    if (outgoingGroup.current) {
      outgoingGroup.current.position.x = getSceneTitleTravelX(
        anchor.x,
        travel.direction,
        travelDistance,
        progress,
        "outgoing",
      );
      outgoingGroup.current.rotation.y = yaw;
    }
  });

  const incomingX = travel && !reduceMotion
    ? anchor.x + travel.direction * travelDistance
    : anchor.x;

  return (
    <group position={[0, anchor.y, SCENE_TITLE_DEPTH]}>
      {travel && !reduceMotion ? (
        <group ref={outgoingGroup} position={[anchor.x, 0, 0]}>
          <TitleMesh theme={theme} title={travel.fromTitle} />
        </group>
      ) : null}

      <group ref={currentGroup} position={[incomingX, 0, 0]}>
        <TitleMesh theme={theme} title={travel?.toTitle ?? title} />
      </group>
    </group>
  );
}
