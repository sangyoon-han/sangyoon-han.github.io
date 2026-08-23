import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { useAnimations, useGLTF } from "@react-three/drei";
import {
  LoopOnce,
  LoopRepeat,
  MathUtils,
  Group,
  type AnimationAction,
  type Mesh,
} from "three";
import type {
  CharacterCommandEvent,
  CharacterPointerState,
} from "./CharacterStage";
import { getStageViewportProfile } from "./stage-viewport";

const MODEL_URL = `${import.meta.env.BASE_URL}models/RobotExpressive.glb`;

const animationMap = {
  idle: "Idle",
  wave: "Wave",
  "react-positive": "ThumbsUp",
  "react-negative": "No",
  affirm: "Yes",
  celebrate: "Dance",
  jump: "Jump",
  dramatic: "Death",
  punch: "Punch",
  sit: "Sitting",
  walk: "Walking",
  run: "Running",
  "walk-jump": "WalkJump",
} as const;

export function resolveAnimationName(command: CharacterCommandEvent["name"]) {
  return animationMap[command];
}

export function resolveAnimationTimeScale(
  command: CharacterCommandEvent["name"],
) {
  return command === "run" ? 1.35 : 1;
}

export function resolveTravelFacingYaw(command: CharacterCommandEvent) {
  if (command.name !== "walk" && command.name !== "run") return 0;
  return (command.direction ?? 0) * 0.72;
}

type RobotExpressiveProps = {
  command: CharacterCommandEvent;
  pointer: React.MutableRefObject<CharacterPointerState>;
  reduceMotion: boolean;
  onActivate: () => void;
  onCommandSettled: () => void;
};

type MorphTarget = {
  mesh: Mesh;
  index: number;
};

type PointerReaction = {
  groupX: number;
  groupY: number;
  groupPitch: number;
  groupYaw: number;
  groupRoll: number;
  headPitch: number;
  headYaw: number;
  headRoll: number;
  surprise: number;
};

const neutralReaction: PointerReaction = {
  groupX: 0,
  groupY: -1.02,
  groupPitch: 0,
  groupYaw: 0,
  groupRoll: 0,
  headPitch: 0,
  headYaw: 0,
  headRoll: 0,
  surprise: 0,
};

export function getPointerReactionTargets(
  pointer: Pick<CharacterPointerState, "x" | "y" | "active" | "motion">,
  reduceMotion: boolean,
  commandName: CharacterCommandEvent["name"],
): PointerReaction {
  const commandYOffset = commandName === "jump" ? -0.42 : 0;
  if (reduceMotion || !pointer.active) {
    return { ...neutralReaction, groupY: neutralReaction.groupY + commandYOffset };
  }

  const x = MathUtils.clamp(pointer.x, -1, 1);
  const y = MathUtils.clamp(pointer.y, -1, 1);
  const motion = MathUtils.clamp(pointer.motion, 0, 1);
  const commandWeight = commandName === "idle" ? 1 : 0.3;

  return {
    groupX: 0,
    groupY: -1.02 + commandYOffset,
    groupPitch: 0,
    groupYaw: 0,
    groupRoll: 0,
    headPitch: y * 0.28 * commandWeight,
    headYaw: x * 0.31 * commandWeight,
    headRoll: -x * 0.035 * commandWeight,
    surprise: (0.05 + motion * 0.68) * commandWeight,
  };
}

export function resolveActiveAnimationName(
  commandName: CharacterCommandEvent["name"],
  reduceMotion: boolean,
) {
  if (reduceMotion) {
    return "Standing";
  }

  return resolveAnimationName(commandName);
}

export function RobotExpressive({
  command,
  pointer,
  reduceMotion,
  onActivate,
  onCommandSettled,
}: RobotExpressiveProps) {
  const canvasSize = useThree((state) => state.size);
  const viewportProfile = getStageViewportProfile(
    canvasSize.width,
    canvasSize.height,
  );
  const characterScale =
    viewportProfile === "mobile" ? 0.34 : viewportProfile === "tablet" ? 0.43 : 0.48;
  const characterYOffset = viewportProfile === "mobile" ? 0.58 : 0;
  const group = useRef<Group>(null);
  const headPivot = useRef<Group | null>(null);
  const activeAction = useRef<AnimationAction | null>(null);
  const hovered = useRef(false);
  const reaction = useRef<PointerReaction>({ ...neutralReaction });
  const { scene, animations } = useGLTF(MODEL_URL);
  const { actions, mixer } = useAnimations(animations, group);

  const surpriseTargets = useMemo<MorphTarget[]>(() => {
    const targets: MorphTarget[] = [];

    scene.traverse((object) => {
      const mesh = object as Mesh;
      if (!mesh.isMesh || !mesh.morphTargetDictionary) return;

      const surpriseEntry = Object.entries(mesh.morphTargetDictionary).find(
        ([name]) => name.toLowerCase() === "surprised",
      );

      if (surpriseEntry) {
        targets.push({ mesh, index: surpriseEntry[1] });
      }
    });

    return targets;
  }, [scene]);

  useLayoutEffect(() => {
    const head = scene.getObjectByName("Head");
    const parent = head?.parent;
    if (!head || !parent) return;

    const pivot = new Group();
    pivot.name = "CursorHeadPivot";
    parent.add(pivot);
    pivot.add(head);
    headPivot.current = pivot;

    return () => {
      pivot.rotation.set(0, 0, 0);
      parent.add(head);
      parent.remove(pivot);
      headPivot.current = null;
    };
  }, [scene]);

  useEffect(() => {
    const next = actions[
      resolveActiveAnimationName(command.name, reduceMotion)
    ];
    if (!next) return;

    activeAction.current?.fadeOut(0.22);
    next
      .reset()
      .setEffectiveTimeScale(resolveAnimationTimeScale(command.name))
      .setEffectiveWeight(1)
      .fadeIn(0.2)
      .play();
    activeAction.current = next;

    if (reduceMotion) {
      next.paused = true;
      return () => {
        next.paused = false;
        next.stop();
      };
    }

    if (
      command.name === "idle" ||
      command.name === "walk" ||
      command.name === "run"
    ) {
      next.setLoop(LoopRepeat, Infinity);
      next.clampWhenFinished = false;
      return () => next.fadeOut(0.18);
    }

    next.setLoop(LoopOnce, 1);
    next.clampWhenFinished = true;

    const handleFinished = (event: { action: AnimationAction }) => {
      if (event.action === next) onCommandSettled();
    };

    mixer.addEventListener("finished", handleFinished);
    return () => {
      mixer.removeEventListener("finished", handleFinished);
      next.fadeOut(0.18);
    };
  }, [actions, command, mixer, onCommandSettled, reduceMotion]);

  useFrame((_, delta) => {
    if (!group.current) return;

    const target = getPointerReactionTargets(
      pointer.current,
      reduceMotion,
      command.name,
    );
    target.groupYaw = resolveTravelFacingYaw(command);
    const pose = reaction.current;
    const followSpeed = pointer.current.active ? 7.5 : 4.2;

    (Object.keys(pose) as Array<keyof PointerReaction>).forEach((key) => {
      pose[key] = MathUtils.damp(pose[key], target[key], followSpeed, delta);
    });

    group.current.position.x = pose.groupX;
    group.current.position.y = pose.groupY + characterYOffset;
    group.current.rotation.x = pose.groupPitch;
    group.current.rotation.y = pose.groupYaw;
    group.current.rotation.z = pose.groupRoll;

    if (headPivot.current) {
      headPivot.current.rotation.x = pose.headPitch;
      headPivot.current.rotation.y = pose.headYaw;
      headPivot.current.rotation.z = pose.headRoll;
    }

    const surprise = MathUtils.clamp(
      pose.surprise + (hovered.current && !reduceMotion ? 0.12 : 0),
      0,
      0.78,
    );

    surpriseTargets.forEach(({ mesh, index }) => {
      if (!mesh.morphTargetInfluences) return;
      mesh.morphTargetInfluences[index] = MathUtils.damp(
        mesh.morphTargetInfluences[index] ?? 0,
        surprise,
        8,
        delta,
      );
    });

    pointer.current.motion = MathUtils.damp(
      pointer.current.motion,
      0,
      5.5,
      delta,
    );
  });

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    onActivate();
  };

  return (
    <group
      ref={group}
      position={[0, -1.02 + characterYOffset, 0]}
      scale={characterScale}
    >
      <primitive
        object={scene}
        onClick={handleClick}
        onPointerOver={() => {
          hovered.current = true;
        }}
        onPointerOut={() => {
          hovered.current = false;
        }}
      />
    </group>
  );
}

useGLTF.preload(MODEL_URL);
