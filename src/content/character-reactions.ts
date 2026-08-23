import reactionVoice from "./character-reaction-voice.json";
import type { Locale } from "./locale";

export type CharacterReactionCommand = keyof typeof reactionVoice;

export type CharacterReaction = {
  command: CharacterReactionCommand;
  text: string;
  file: string;
  sequence: number;
};

export const CHARACTER_REACTION_VOICE = reactionVoice;

const koreanReactionLines: Record<CharacterReactionCommand, string> = {
  wave: "어, 안녕!",
  "react-positive": "좋은데!",
  "react-negative": "아니지!",
  affirm: "바로 그거야!",
  celebrate: "작은 승리!",
  jump: "와아!",
  dramatic: "이런!!",
  punch: "얍!",
  sit: "잠깐 쉴게.",
};

export function getCharacterReactionLine(
  command: CharacterReactionCommand,
  locale: Locale = "en",
) {
  return locale === "ko"
    ? koreanReactionLines[command]
    : CHARACTER_REACTION_VOICE[command].transcript;
}

export function getCharacterReactionFile(command: CharacterReactionCommand) {
  return CHARACTER_REACTION_VOICE[command].file;
}
