import { useCallback, useEffect, useRef, useState } from "react";

type RobotVoiceOptions = {
  cueKey: string;
  file: string;
  autoPlayDelayMs: number;
  suspended: boolean;
};

function voiceUrl(file: string) {
  return `${import.meta.env.BASE_URL}audio/tts/${file}`;
}

export function useRobotVoice({
  cueKey,
  file,
  autoPlayDelayMs,
  suspended,
}: RobotVoiceOptions) {
  const [enabled, setEnabled] = useState(true);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const cleanupAudioRef = useRef<(() => void) | null>(null);
  const timerRef = useRef<number | null>(null);
  const previousCueRef = useRef(cueKey);
  const enabledRef = useRef(true);
  const suspendedRef = useRef(suspended);
  const fileRef = useRef(file);
  const awaitingGestureRef = useRef(false);

  enabledRef.current = enabled;
  suspendedRef.current = suspended;
  fileRef.current = file;

  const stopPlayback = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    cleanupAudioRef.current?.();
    cleanupAudioRef.current = null;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    setPlaying(false);
  }, []);

  const playFile = useCallback((nextFile: string) => {
    stopPlayback();

    const audio = new Audio(voiceUrl(nextFile));
    audio.preload = "auto";
    const handlePlaying = () => setPlaying(true);
    const handleStopped = () => setPlaying(false);

    audio.addEventListener("playing", handlePlaying);
    audio.addEventListener("ended", handleStopped);
    audio.addEventListener("pause", handleStopped);
    audio.addEventListener("error", handleStopped);
    cleanupAudioRef.current = () => {
      audio.removeEventListener("playing", handlePlaying);
      audio.removeEventListener("ended", handleStopped);
      audio.removeEventListener("pause", handleStopped);
      audio.removeEventListener("error", handleStopped);
    };
    audioRef.current = audio;

    void audio.play().then(() => {
      awaitingGestureRef.current = false;
    }).catch(() => {
      awaitingGestureRef.current = true;
      handleStopped();
    });
  }, [stopPlayback]);

  const playFileRef = useRef(playFile);
  playFileRef.current = playFile;

  const toggle = useCallback(() => {
    if (enabled) {
      enabledRef.current = false;
      awaitingGestureRef.current = false;
      setEnabled(false);
      stopPlayback();
      return;
    }

    enabledRef.current = true;
    setEnabled(true);
    playFile(file);
  }, [enabled, file, playFile, stopPlayback]);

  const replay = useCallback(() => {
    if (suspended) return;
    setEnabled(true);
    playFile(file);
  }, [file, playFile, suspended]);

  const playTransient = useCallback((nextFile: string) => {
    if (!enabled || suspended) return;
    playFile(nextFile);
  }, [enabled, playFile, suspended]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!enabledRef.current || suspendedRef.current) return;
      playFileRef.current(fileRef.current);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const resumeAfterGesture = (event: Event) => {
      if (
        event.target instanceof Element &&
        event.target.closest('[data-audio-action="mute-voice"]')
      ) return;
      if (
        !awaitingGestureRef.current ||
        !enabledRef.current ||
        suspendedRef.current
      ) return;
      playFileRef.current(fileRef.current);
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
    const cueChanged = previousCueRef.current !== cueKey;
    previousCueRef.current = cueKey;

    if (!cueChanged) {
      if (suspended) stopPlayback();
      return;
    }

    stopPlayback();
    if (!enabled || suspended) return;

    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      playFile(file);
    }, autoPlayDelayMs);

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [autoPlayDelayMs, cueKey, enabled, file, playFile, stopPlayback, suspended]);

  useEffect(() => stopPlayback, [stopPlayback]);

  return { enabled, playing, playTransient, replay, toggle };
}

export type RobotVoiceController = ReturnType<typeof useRobotVoice>;
