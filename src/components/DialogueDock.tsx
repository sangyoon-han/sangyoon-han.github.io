import {
  ArrowCounterClockwise,
  ArrowRight,
  MusicNotesSimple,
  SpeakerHigh,
  SpeakerSlash,
} from "@phosphor-icons/react";
import type { DialogueNode, PortfolioView } from "../content/conversation";
import { localeCopy, type Locale } from "../content/locale";
import type { BackgroundMusicController } from "../hooks/useBackgroundMusic";
import type { RobotVoiceController } from "../hooks/useRobotVoice";

type DialogueDockProps = {
  node: DialogueNode;
  onNavigate: (target: PortfolioView) => void;
  suspended: boolean;
  music: BackgroundMusicController;
  voice: RobotVoiceController;
  locale: Locale;
};

export function DialogueDock({
  node,
  onNavigate,
  suspended,
  music,
  voice,
  locale,
}: DialogueDockProps) {
  const copy = localeCopy[locale].guide;
  const musicLabel = music.loading
    ? copy.loadingMusic
    : music.error
      ? copy.retryMusic
      : music.enabled
        ? copy.muteMusic
        : copy.enableMusic;

  return (
    <section className="dialogue-dock" id="dialogue-controls" aria-labelledby="guide-prompt">
      <div className="dialogue-dock__prompt">
        <div>
          <div className="dialogue-dock__label-row">
            <span className="dialogue-dock__label">{copy.robot}</span>
            <div className="robot-audio-controls" aria-label={copy.audioControls}>
              <button
                type="button"
                onClick={voice.replay}
                disabled={suspended}
                aria-label={copy.replayVoice}
                title={copy.replayVoice}
              >
                <ArrowCounterClockwise aria-hidden="true" />
              </button>
              <button
                type="button"
                className={voice.playing ? "is-speaking" : ""}
                onClick={voice.toggle}
                data-audio-action={voice.enabled ? "mute-voice" : "enable-voice"}
                aria-label={voice.enabled ? copy.muteVoice : copy.enableVoice}
                aria-pressed={voice.enabled}
                title={voice.enabled ? copy.muteVoice : copy.enableVoice}
              >
                {voice.enabled ? (
                  <SpeakerHigh aria-hidden="true" weight="fill" />
                ) : (
                  <SpeakerSlash aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                className="background-music-toggle"
                onClick={music.toggle}
                disabled={music.loading}
                data-audio-action={music.enabled ? "mute-music" : "enable-music"}
                data-music-cue={music.cue}
                aria-label={musicLabel}
                aria-pressed={music.enabled}
                aria-busy={music.loading}
                title={musicLabel}
              >
                <span
                  className={`background-music-icon${music.enabled ? "" : " is-off"}`}
                  aria-hidden="true"
                >
                  <MusicNotesSimple
                    weight={music.enabled ? "fill" : "regular"}
                  />
                </span>
              </button>
            </div>
          </div>
          <p id="guide-prompt" aria-live="polite">
            {node.message}
            <i aria-hidden="true" />
          </p>
        </div>
      </div>
      <div className="dialogue-choices" role="group" aria-label={copy.replies}>
        {node.choices.map((choice) => (
          <button
            type="button"
            key={`${choice.label}-${choice.target.id}-${choice.target.item ?? ""}`}
            onClick={() => onNavigate(choice.target)}
          >
            <span>{choice.label}</span>
            <ArrowRight aria-hidden="true" weight="bold" />
          </button>
        ))}
      </div>
    </section>
  );
}
