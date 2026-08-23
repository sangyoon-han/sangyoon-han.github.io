import { useCallback, useEffect, useRef, useState } from "react";
import {
  BACKGROUND_MUSIC_CUES,
  type BackgroundMusicCue,
} from "../content/background-music";

export const BACKGROUND_MUSIC_LEVEL = 0.16;
export const BACKGROUND_MUSIC_DUCKED_LEVEL = 0.045;
export const BACKGROUND_MUSIC_CROSSFADE_SECONDS = 2.4;
export const BACKGROUND_MUSIC_SCENE_CROSSFADE_SECONDS = 1.2;
export const BACKGROUND_MUSIC_CUE_LEVELS: Record<BackgroundMusicCue, number> = {
  base: 1,
  motion: 0.82,
  focus: 1,
  end: 1,
};

const DUCK_ATTACK_SECONDS = 0.18;
const DUCK_RELEASE_SECONDS = 0.75;
const FILTER_FLOOR_HZ = 5200;
const FILTER_OPEN_HZ = 12000;
const MOTION_HIGH_SHELF_HZ = 2800;
const MOTION_HIGH_SHELF_DB = -2;
const CROSSFADE_CURVE_STEPS = 64;

type ActiveTrack = {
  cue: BackgroundMusicCue;
  gain: GainNode;
  source: AudioBufferSourceNode;
  tone: BiquadFilterNode;
};

type BackgroundMusicOptions = {
  cue: BackgroundMusicCue;
  ducked: boolean;
};

export function buildEqualPowerCrossfadeCurves(
  requestedSteps = CROSSFADE_CURVE_STEPS,
) {
  const steps = Math.max(2, Math.floor(requestedSteps));
  const fadeIn = new Float32Array(steps);
  const fadeOut = new Float32Array(steps);
  const divisor = steps - 1;

  for (let index = 0; index < steps; index += 1) {
    const angle = (index / divisor) * Math.PI * 0.5;
    fadeIn[index] = Math.sin(angle);
    fadeOut[index] = Math.cos(angle);
  }
  return { fadeIn, fadeOut };
}

const EQUAL_POWER_CROSSFADE = buildEqualPowerCrossfadeCurves();

function musicUrl(cue: BackgroundMusicCue) {
  return `${import.meta.env.BASE_URL}audio/music/${BACKGROUND_MUSIC_CUES[cue].file}`;
}

function isAutoplayBlocked(error: unknown) {
  return error instanceof DOMException && error.name === "NotAllowedError";
}

async function resumeAudioContext(context: AudioContext) {
  if (context.state === "running") return;

  let timeoutId: number | null = null;
  try {
    await Promise.race([
      context.resume(),
      new Promise<never>((_, reject) => {
        timeoutId = window.setTimeout(() => {
          reject(new DOMException("Audio playback needs a user gesture", "NotAllowedError"));
        }, 400);
      }),
    ]);
  } finally {
    if (timeoutId !== null) window.clearTimeout(timeoutId);
  }
}

export function buildCrossfadedLoopChannel(
  source: Float32Array,
  requestedCrossfadeFrames: number,
) {
  if (source.length < 4) return new Float32Array(source);

  const crossfadeFrames = Math.min(
    Math.max(Math.floor(requestedCrossfadeFrames), 1),
    Math.floor(source.length / 3),
  );
  const loopLength = source.length - crossfadeFrames;
  const output = new Float32Array(loopLength);
  const divisor = Math.max(crossfadeFrames - 1, 1);

  for (let index = 0; index < crossfadeFrames; index += 1) {
    const headMix = index / divisor;
    const tailMix = 1 - headMix;
    output[index] =
      source[loopLength + index] * tailMix + source[index] * headMix;
  }

  output.set(source.subarray(crossfadeFrames, loopLength), crossfadeFrames);
  return output;
}

function createCrossfadedLoopBuffer(
  context: AudioContext,
  decoded: AudioBuffer,
) {
  const crossfadeFrames = Math.round(
    decoded.sampleRate * BACKGROUND_MUSIC_CROSSFADE_SECONDS,
  );
  const channels = Array.from({ length: decoded.numberOfChannels }, (_, index) =>
    buildCrossfadedLoopChannel(decoded.getChannelData(index), crossfadeFrames),
  );
  const loopBuffer = context.createBuffer(
    decoded.numberOfChannels,
    channels[0].length,
    decoded.sampleRate,
  );

  channels.forEach((channel, index) => loopBuffer.copyToChannel(channel, index));
  return loopBuffer;
}

async function loadCueBuffers(context: AudioContext) {
  const entries = await Promise.all(
    (Object.keys(BACKGROUND_MUSIC_CUES) as BackgroundMusicCue[]).map(
      async (cue) => {
        const response = await fetch(musicUrl(cue));
        if (!response.ok) {
          throw new Error(`Background music HTTP ${response.status}: ${cue}`);
        }
        const encoded = await response.arrayBuffer();
        const decoded = await context.decodeAudioData(encoded.slice(0));
        return [cue, createCrossfadedLoopBuffer(context, decoded)] as const;
      },
    ),
  );

  return Object.fromEntries(entries) as Record<BackgroundMusicCue, AudioBuffer>;
}

export function useBackgroundMusic({ cue, ducked }: BackgroundMusicOptions) {
  const [enabled, setEnabled] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const contextRef = useRef<AudioContext | null>(null);
  const buffersRef = useRef<Record<BackgroundMusicCue, AudioBuffer> | null>(null);
  const activeTrackRef = useRef<ActiveTrack | null>(null);
  const retiringTracksRef = useRef(new Set<ActiveTrack>());
  const masterGainRef = useRef<GainNode | null>(null);
  const filterRef = useRef<BiquadFilterNode | null>(null);
  const transportStartedAtRef = useRef<number | null>(null);
  const fallbackAudioRef = useRef<HTMLAudioElement | null>(null);
  const cueRef = useRef(cue);
  const duckedRef = useRef(ducked);
  const mountedRef = useRef(true);
  const requestedEnabledRef = useRef(true);

  const disposeTrack = useCallback((track: ActiveTrack) => {
    try {
      track.source.stop();
    } catch {
      // The track may already have reached its scheduled stop time.
    }
    track.source.disconnect();
    track.tone.disconnect();
    track.gain.disconnect();
    retiringTracksRef.current.delete(track);
  }, []);

  const stopNodes = useCallback(() => {
    if (activeTrackRef.current) {
      disposeTrack(activeTrackRef.current);
      activeTrackRef.current = null;
    }
    retiringTracksRef.current.forEach(disposeTrack);
    retiringTracksRef.current.clear();

    filterRef.current?.disconnect();
    filterRef.current = null;
    masterGainRef.current?.disconnect();
    masterGainRef.current = null;

    if (fallbackAudioRef.current) {
      fallbackAudioRef.current.pause();
      fallbackAudioRef.current.currentTime = 0;
      fallbackAudioRef.current = null;
    }
  }, [disposeTrack]);

  const stopPlayback = useCallback(() => {
    requestedEnabledRef.current = false;
    stopNodes();
    setEnabled(false);
  }, [stopNodes]);

  const startTrack = useCallback(
    (nextCue: BackgroundMusicCue, fadeIn: boolean) => {
      const context = contextRef.current;
      const buffers = buffersRef.current;
      const filter = filterRef.current;
      if (!context || !buffers || !filter) return;
      if (activeTrackRef.current?.cue === nextCue) return;

      const now = context.currentTime;
      const nextGain = context.createGain();
      const nextSource = context.createBufferSource();
      const nextTone = context.createBiquadFilter();
      const nextLevel = BACKGROUND_MUSIC_CUE_LEVELS[nextCue];
      const nextTrack: ActiveTrack = {
        cue: nextCue,
        gain: nextGain,
        source: nextSource,
        tone: nextTone,
      };
      const previous = activeTrackRef.current;

      nextSource.buffer = buffers[nextCue];
      nextSource.loop = true;
      nextTone.type = "highshelf";
      nextTone.frequency.value = MOTION_HIGH_SHELF_HZ;
      nextTone.gain.value = nextCue === "motion" ? MOTION_HIGH_SHELF_DB : 0;
      nextGain.gain.value = fadeIn ? 0 : nextLevel;
      nextSource.connect(nextTone);
      nextTone.connect(nextGain);
      nextGain.connect(filter);
      const elapsed = Math.max(now - (transportStartedAtRef.current ?? now), 0);
      const offset = elapsed % buffers[nextCue].duration;
      nextSource.start(0, offset);
      activeTrackRef.current = nextTrack;

      if (!fadeIn) return;

      const fadeInCurve = EQUAL_POWER_CROSSFADE.fadeIn.map(
        (value) => value * nextLevel,
      );
      nextGain.gain.setValueCurveAtTime(
        fadeInCurve,
        now,
        BACKGROUND_MUSIC_SCENE_CROSSFADE_SECONDS,
      );
      filter.frequency.cancelScheduledValues(now);
      filter.frequency.setValueAtTime(filter.frequency.value, now);
      filter.frequency.linearRampToValueAtTime(
        FILTER_FLOOR_HZ,
        now + BACKGROUND_MUSIC_SCENE_CROSSFADE_SECONDS * 0.42,
      );
      filter.frequency.exponentialRampToValueAtTime(
        FILTER_OPEN_HZ,
        now + BACKGROUND_MUSIC_SCENE_CROSSFADE_SECONDS,
      );

      if (previous) {
        const previousLevel = Math.max(
          0,
          Math.min(previous.gain.gain.value, 1),
        );
        const fadeOut = EQUAL_POWER_CROSSFADE.fadeOut.map(
          (value) => value * previousLevel,
        );
        previous.gain.gain.cancelScheduledValues(now);
        previous.gain.gain.setValueCurveAtTime(
          fadeOut,
          now,
          BACKGROUND_MUSIC_SCENE_CROSSFADE_SECONDS,
        );
        retiringTracksRef.current.add(previous);
        previous.source.onended = () => disposeTrack(previous);
        previous.source.stop(
          now + BACKGROUND_MUSIC_SCENE_CROSSFADE_SECONDS + 0.04,
        );
      }
    },
    [disposeTrack],
  );

  const switchFallbackCue = useCallback(async (nextCue: BackgroundMusicCue) => {
    const previous = fallbackAudioRef.current;
    if (previous?.dataset.cue === nextCue) return;

    const audio = new Audio(musicUrl(nextCue));
    audio.dataset.cue = nextCue;
    audio.loop = true;
    audio.preload = "auto";
    audio.volume =
      (duckedRef.current
        ? BACKGROUND_MUSIC_DUCKED_LEVEL
        : BACKGROUND_MUSIC_LEVEL) * BACKGROUND_MUSIC_CUE_LEVELS[nextCue];
    await audio.play();
    fallbackAudioRef.current = audio;
    if (previous) {
      previous.pause();
      previous.currentTime = 0;
    }
  }, []);

  const startPlayback = useCallback(async () => {
    if (loading) return;
    setLoading(true);
    setError(false);

    try {
      if (typeof window.AudioContext !== "function") {
        await switchFallbackCue(cueRef.current);
      } else {
        let context = contextRef.current;
        if (!context || context.state === "closed") {
          context = new window.AudioContext();
          contextRef.current = context;
          buffersRef.current = null;
        }
        await resumeAudioContext(context);

        if (!buffersRef.current) {
          buffersRef.current = await loadCueBuffers(context);
        }

        stopNodes();
        const filter = context.createBiquadFilter();
        const masterGain = context.createGain();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(FILTER_OPEN_HZ, context.currentTime);
        filter.Q.setValueAtTime(0.2, context.currentTime);
        masterGain.gain.setValueAtTime(0, context.currentTime);
        masterGain.gain.linearRampToValueAtTime(
          duckedRef.current
            ? BACKGROUND_MUSIC_DUCKED_LEVEL
            : BACKGROUND_MUSIC_LEVEL,
          context.currentTime + 1.2,
        );
        filter.connect(masterGain);
        masterGain.connect(context.destination);
        filterRef.current = filter;
        masterGainRef.current = masterGain;
        transportStartedAtRef.current = context.currentTime;
        startTrack(cueRef.current, false);
      }

      if (mountedRef.current) setEnabled(true);
    } catch (playbackError) {
      stopNodes();
      if (mountedRef.current) {
        if (isAutoplayBlocked(playbackError) && requestedEnabledRef.current) {
          setEnabled(true);
          setError(false);
        } else {
          requestedEnabledRef.current = false;
          setEnabled(false);
          setError(true);
        }
      }
    } finally {
      if (mountedRef.current) setLoading(false);
    }
  }, [loading, startTrack, stopNodes, switchFallbackCue]);

  const toggle = useCallback(() => {
    if (loading) return;
    if (enabled) {
      stopPlayback();
      return;
    }
    requestedEnabledRef.current = true;
    setEnabled(true);
    void startPlayback();
  }, [enabled, loading, startPlayback, stopPlayback]);

  const startPlaybackRef = useRef(startPlayback);
  startPlaybackRef.current = startPlayback;

  useEffect(() => {
    cueRef.current = cue;
    if (!enabled || loading) return;

    if (typeof window.AudioContext === "function") {
      if (!activeTrackRef.current) return;
      startTrack(cue, true);
    } else {
      if (!fallbackAudioRef.current) return;
      void switchFallbackCue(cue).catch(() => {
        if (mountedRef.current) setError(true);
      });
    }
  }, [cue, enabled, loading, startTrack, switchFallbackCue]);

  useEffect(() => {
    duckedRef.current = ducked;
    const targetLevel = ducked
      ? BACKGROUND_MUSIC_DUCKED_LEVEL
      : BACKGROUND_MUSIC_LEVEL;
    const gain = masterGainRef.current;
    const context = contextRef.current;

    if (gain && context) {
      const now = context.currentTime;
      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(gain.gain.value, now);
      gain.gain.linearRampToValueAtTime(
        targetLevel,
        now + (ducked ? DUCK_ATTACK_SECONDS : DUCK_RELEASE_SECONDS),
      );
    }
    if (fallbackAudioRef.current) {
      const fallbackCue = fallbackAudioRef.current.dataset
        .cue as BackgroundMusicCue;
      fallbackAudioRef.current.volume =
        targetLevel * BACKGROUND_MUSIC_CUE_LEVELS[fallbackCue];
    }
  }, [ducked]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (requestedEnabledRef.current) void startPlaybackRef.current();
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const resumeAfterGesture = (event: Event) => {
      if (
        event.target instanceof Element &&
        event.target.closest('[data-audio-action="mute-music"]')
      ) return;
      if (!requestedEnabledRef.current) return;
      const context = contextRef.current;
      const hasActiveTrack = Boolean(
        activeTrackRef.current || fallbackAudioRef.current,
      );
      if (hasActiveTrack && (!context || context.state === "running")) return;
      void startPlaybackRef.current();
    };

    window.addEventListener("pointerdown", resumeAfterGesture);
    window.addEventListener("keydown", resumeAfterGesture);
    window.addEventListener("touchstart", resumeAfterGesture, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", resumeAfterGesture);
      window.removeEventListener("keydown", resumeAfterGesture);
      window.removeEventListener("touchstart", resumeAfterGesture);
    };
  }, []);

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;
      stopNodes();
      if (contextRef.current?.state !== "closed") {
        void contextRef.current?.close();
      }
      contextRef.current = null;
      buffersRef.current = null;
      transportStartedAtRef.current = null;
    };
  }, [stopNodes]);

  return { cue, enabled, error, loading, toggle };
}

export type BackgroundMusicController = ReturnType<typeof useBackgroundMusic>;
