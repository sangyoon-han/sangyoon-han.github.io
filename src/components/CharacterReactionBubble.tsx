import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { CharacterReaction } from "../content/character-reactions";

type CharacterReactionBubbleProps = {
  reaction: CharacterReaction | null;
};

export function CharacterReactionBubble({
  reaction,
}: CharacterReactionBubbleProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className="character-reaction-layer"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence mode="wait">
        {reaction && (
          <motion.p
            className={`character-reaction character-reaction--${reaction.command}`}
            key={reaction.sequence}
            role="status"
            initial={
              reduceMotion
                ? false
                : { opacity: 0, scale: 0.52, rotate: -7, y: 10 }
            }
            animate={{ opacity: 1, scale: 1, rotate: -1.5, y: 0 }}
            exit={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.74, rotate: 3, y: -10 }
            }
            transition={
              reduceMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 420, damping: 22, mass: 0.62 }
            }
          >
            {reaction.text}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
