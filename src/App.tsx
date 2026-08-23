import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ArrowLeft, List, MoonStars, Sun, X } from "@phosphor-icons/react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import type {
  CharacterCommandEvent,
  CharacterCommandName,
} from "./components/CharacterStage";
import { CharacterReactionBubble } from "./components/CharacterReactionBubble";
import { DialogueDock } from "./components/DialogueDock";
import { IndexOverlay } from "./components/IndexOverlay";
import { PortfolioPanel } from "./components/PortfolioPanel";
import {
  getDialogueNode,
  getParentView,
  parsePortfolioHash,
  serializePortfolioView,
  type PortfolioView,
} from "./content/conversation";
import {
  getCharacterReactionFile,
  getCharacterReactionLine,
  type CharacterReaction,
  type CharacterReactionCommand,
} from "./content/character-reactions";
import { getBackgroundMusicCue } from "./content/background-music";
import {
  getInitialLocale,
  LOCALE_STORAGE_KEY,
  localeCopy,
  type Locale,
} from "./content/locale";
import {
  SCENE_TRAVEL_DURATION,
  SCENE_TRAVEL_EASE,
} from "./content/scene-motion";
import { profile } from "./content/portfolio";
import { profileKo } from "./content/portfolio-ko";
import {
  getInitialTheme,
  THEME_STORAGE_KEY,
  type Theme,
} from "./content/theme";
import { useBackgroundMusic } from "./hooks/useBackgroundMusic";
import { useRobotVoice } from "./hooks/useRobotVoice";

const CharacterStage = lazy(() =>
  import("./components/CharacterStage").then((module) => ({
    default: module.CharacterStage,
  })),
);

function viewKey(view: PortfolioView) {
  return `${view.id}-${view.item ?? ""}`;
}

export function getSceneTitle(view: PortfolioView) {
  switch (getSceneSection(view)) {
    case "projects":
      return "Projects";
    case "research":
      return "Research";
    case "experience":
      return "Experience";
    case "about":
      return "About";
    case "contact":
      return "Contact";
    case "research":
      return "Research";
    case "home":
    default:
      return "Sangyoon";
  }
}

export function getSceneSection(view: PortfolioView) {
  if (view.id === "projects" || view.id === "project") return "projects";
  if (
    view.id === "research" ||
    view.id === "publications" ||
    view.id === "publication" ||
    view.id === "patents" ||
    view.id === "honors"
  ) return "research";
  return view.id;
}

export function isSameSceneSection(from: PortfolioView, to: PortfolioView) {
  return getSceneSection(from) === getSceneSection(to);
}

type SceneTravel = {
  sequence: number;
  direction: -1 | 1;
  locomotion: "run";
  duration: number;
  titleDistance: number;
  fromTitle: string;
  toTitle: string;
};

type SceneMotionContext = {
  direction: -1 | 1;
  duration: number;
  titleDistance: number;
  reduced: boolean;
  navigationMotion: "idle" | "travel" | "jump";
};

const SCENE_EASE = [0.16, 1, 0.3, 1] as const;

function getViewPosition(view: PortfolioView) {
  switch (view.id) {
    case "projects":
      return 1;
    case "project":
      return 1.1 + (view.item ?? 0) * 0.015;
    case "research":
      return 2;
    case "publications":
      return 2.1;
    case "publication":
      return 2.11 + (view.item ?? 0) * 0.006;
    case "patents":
      return 2.2;
    case "honors":
      return 2.3;
    case "experience":
      return 3;
    case "about":
      return 4;
    case "contact":
      return 5;
    case "home":
    default:
      return 0;
  }
}

export function getSceneTravel(
  from: PortfolioView,
  to: PortfolioView,
  sequence = 0,
): SceneTravel {
  const delta = getViewPosition(to) - getViewPosition(from);
  const direction = delta < 0 ? -1 : 1;

  return {
    sequence,
    direction,
    locomotion: "run",
    duration: SCENE_TRAVEL_DURATION,
    titleDistance: 136,
    fromTitle: getSceneTitle(from),
    toTitle: getSceneTitle(to),
  };
}

const sceneTitleVariants: Variants = {
  initial: ({ direction, titleDistance, reduced }: SceneMotionContext) =>
    reduced
      ? { x: 0 }
      : { x: `${direction * titleDistance}vw` },
  animate: ({ duration, reduced }: SceneMotionContext) => ({
    x: 0,
    transition: { duration: reduced ? 0 : duration, ease: SCENE_TRAVEL_EASE },
  }),
  exit: ({ direction, duration, titleDistance, reduced }: SceneMotionContext) => ({
    x: reduced ? 0 : `${direction * -titleDistance}vw`,
    transition: { duration: reduced ? 0 : duration, ease: SCENE_TRAVEL_EASE },
  }),
};

const panelVariants: Variants = {
  initial: ({ direction, reduced, navigationMotion }: SceneMotionContext) =>
    reduced || navigationMotion === "jump"
      ? { opacity: 1, x: 0 }
      : { opacity: 0, x: direction * 34 },
  animate: ({ duration, reduced, navigationMotion }: SceneMotionContext) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration:
        reduced || navigationMotion === "jump"
          ? 0
          : Math.min(duration * 0.14, 0.4),
      delay:
        reduced || navigationMotion === "jump"
          ? 0
          : Math.max(duration - 0.48, 0),
      ease: SCENE_EASE,
    },
  }),
  exit: ({ direction, duration, reduced, navigationMotion }: SceneMotionContext) => ({
    opacity: reduced || navigationMotion === "jump" ? 1 : 0,
    x: reduced || navigationMotion === "jump" ? 0 : direction * -24,
    transition: {
      duration:
        reduced || navigationMotion === "jump"
          ? 0
          : Math.min(duration * 0.12, 0.32),
      ease: [0.4, 0, 1, 1],
    },
  }),
};

export const CHARACTER_CLICK_COMMANDS = [
  "wave",
  "react-positive",
  "react-negative",
  "affirm",
  "celebrate",
  "jump",
  "dramatic",
  "punch",
  "sit",
] as const satisfies readonly CharacterReactionCommand[];

export function pickRandomClickCommand(
  previous: CharacterReactionCommand | null,
  random: () => number = Math.random,
): CharacterReactionCommand {
  const candidates = CHARACTER_CLICK_COMMANDS.filter(
    (command) => command !== previous,
  );
  const normalizedRandom = Math.min(Math.max(random(), 0), 0.999999999);
  return candidates[Math.floor(normalizedRandom * candidates.length)];
}

export function App() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [view, setView] = useState<PortfolioView>(() =>
    parsePortfolioHash(window.location.hash),
  );
  const [indexOpen, setIndexOpen] = useState(false);
  const [travel, setTravel] = useState<SceneTravel | null>(null);
  const [navigationMotion, setNavigationMotion] = useState<
    "idle" | "travel" | "jump"
  >("idle");
  const [command, setCommand] = useState<CharacterCommandEvent>({
    name: "idle",
    sequence: 0,
    direction: 0,
  });
  const [reaction, setReaction] = useState<CharacterReaction | null>(null);
  const lastClickCommandRef = useRef<CharacterReactionCommand | null>(null);
  const viewRef = useRef(view);
  const travelRef = useRef<SceneTravel | null>(null);
  const navigationMotionRef = useRef<"idle" | "travel" | "jump">("idle");
  const travelSequenceRef = useRef(0);
  const indexButtonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();
  const dialogue = useMemo(() => getDialogueNode(view, locale), [locale, view]);
  const copy = localeCopy[locale];
  const localizedProfile = locale === "ko" ? profileKo : profile;
  const sceneTitle = getSceneTitle(view);
  const voice = useRobotVoice({
    cueKey: dialogue.voiceCue,
    file: dialogue.voiceFile,
    autoPlayDelayMs:
      travel && !reduceMotion
        ? Math.max(travel.duration * 1000 - 350, 0)
        : 0,
    suspended: indexOpen,
  });
  const music = useBackgroundMusic({
    cue: getBackgroundMusicCue(view, Boolean(travel)),
    ducked: voice.playing,
  });

  const triggerCharacter = useCallback((
    name: CharacterCommandName,
    direction: -1 | 0 | 1 = 0,
  ) => {
    setCommand((current) => ({
      name,
      sequence: current.sequence + 1,
      direction,
    }));
  }, []);

  const settleCharacter = useCallback(() => {
    setReaction(null);
    if (navigationMotionRef.current === "jump") {
      navigationMotionRef.current = "idle";
      setNavigationMotion("idle");
    }
    setCommand((current) =>
      current.name === "idle"
        ? current
        : { name: "idle", sequence: current.sequence + 1, direction: 0 },
    );
  }, []);

  const activateCharacter = useCallback(() => {
    if (travelRef.current || navigationMotionRef.current !== "idle") return;
    const next = pickRandomClickCommand(lastClickCommandRef.current);
    lastClickCommandRef.current = next;
    const file = getCharacterReactionFile(next);
    setReaction((current) => ({
      command: next,
      text: getCharacterReactionLine(next, locale),
      file,
      sequence: (current?.sequence ?? 0) + 1,
    }));
    voice.playTransient(file);
    triggerCharacter(next);
  }, [locale, triggerCharacter, voice]);

  const changeLocale = useCallback((nextLocale: Locale) => {
    if (nextLocale === locale) return;

    setReaction(null);
    setLocale(nextLocale);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // The language still changes for this session when storage is unavailable.
    }
  }, [locale]);

  const toggleTheme = useCallback(() => {
    setTheme((currentTheme) => {
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      } catch {
        // The theme still changes for this session when storage is unavailable.
      }
      return nextTheme;
    });
  }, []);

  const transitionTo = useCallback(
    (target: PortfolioView, animate = true) => {
      const current = viewRef.current;
      setReaction(null);
      if (viewKey(current) === viewKey(target)) {
        setIndexOpen(false);
        return;
      }

      viewRef.current = target;
      setView(target);
      setIndexOpen(false);

      if (!animate || reduceMotion) {
        travelRef.current = null;
        navigationMotionRef.current = "idle";
        setTravel(null);
        setNavigationMotion("idle");
        settleCharacter();
        return;
      }

      if (isSameSceneSection(current, target)) {
        travelRef.current = null;
        navigationMotionRef.current = "jump";
        setTravel(null);
        setNavigationMotion("jump");
        triggerCharacter("jump");
        return;
      }

      const nextTravel = getSceneTravel(
        current,
        target,
        travelSequenceRef.current + 1,
      );
      travelSequenceRef.current = nextTravel.sequence;
      travelRef.current = nextTravel;
      navigationMotionRef.current = "travel";
      setTravel(nextTravel);
      setNavigationMotion("travel");
      triggerCharacter(nextTravel.locomotion, nextTravel.direction);
    },
    [reduceMotion, settleCharacter, triggerCharacter],
  );

  const navigate = useCallback(
    (target: PortfolioView, options?: { replace?: boolean; silent?: boolean }) => {
      const hash = serializePortfolioView(target);
      const currentHash = window.location.hash || "#home";

      if (options?.replace) {
        window.history.replaceState({}, "", hash);
      } else if (currentHash !== hash) {
        window.history.pushState({}, "", hash);
      }

      transitionTo(target, !options?.silent);
    },
    [transitionTo],
  );

  const closeIndex = useCallback(() => {
    setIndexOpen(false);
    window.requestAnimationFrame(() => indexButtonRef.current?.focus());
  }, []);

  useLayoutEffect(() => {
    document.documentElement.lang = locale;
    document.title = copy.document.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", copy.document.description);
  }, [copy.document.description, copy.document.title, locale]);

  useEffect(() => {
    const syncLocation = () => {
      transitionTo(parsePortfolioHash(window.location.hash));
    };

    window.addEventListener("popstate", syncLocation);
    window.addEventListener("hashchange", syncLocation);
    return () => {
      window.removeEventListener("popstate", syncLocation);
      window.removeEventListener("hashchange", syncLocation);
    };
  }, [transitionTo]);

  useEffect(() => {
    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape") return;
      if (indexOpen) {
        closeIndex();
      } else if (view.id !== "home") {
        navigate(getParentView(view));
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [closeIndex, indexOpen, navigate, view]);

  const sceneMotionContext: SceneMotionContext = {
    direction: travel?.direction ?? 1,
    duration: travel?.duration ?? 0.55,
    titleDistance: travel?.titleDistance ?? 136,
    reduced: Boolean(reduceMotion),
    navigationMotion,
  };

  useEffect(() => {
    if (!reaction) return;
    const sequence = reaction.sequence;
    const timer = window.setTimeout(() => {
      setReaction((current) =>
        current?.sequence === sequence ? null : current,
      );
    }, 2300);

    return () => window.clearTimeout(timer);
  }, [reaction]);

  useEffect(() => {
    if (!travel || reduceMotion) return;
    const sequence = travel.sequence;
    const settleTimer = window.setTimeout(
      settleCharacter,
      Math.max(travel.duration * 1000 - 450, 0),
    );
    const completeTimer = window.setTimeout(() => {
      setTravel((current) => {
        if (!current || current.sequence !== sequence) return current;
        travelRef.current = null;
        navigationMotionRef.current = "idle";
        setNavigationMotion("idle");
        return null;
      });
    }, travel.duration * 1000);

    return () => {
      window.clearTimeout(settleTimer);
      window.clearTimeout(completeTimer);
    };
  }, [reduceMotion, settleCharacter, travel]);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#121416" : "#edf2f0");
  }, [theme]);

  return (
    <div
      className={`portfolio-shell portfolio-shell--${view.id}`}
      data-locale={locale}
      data-theme={theme}
    >
      <a className="skip-link" href="#dialogue-controls">{copy.navigation.skip}</a>

      <header className="portfolio-header">
        <button
          className="wordmark"
          type="button"
          onClick={() => navigate({ id: "home" })}
          aria-label={copy.navigation.homeLabel}
        >
          <span className="wordmark__copy">
            <span>{localizedProfile.name}</span>
            <small>{localizedProfile.role}</small>
          </span>
        </button>

        <nav className="capsule-nav" aria-label={copy.navigation.primary}>
          {view.id !== "home" && (
            <button
              className="capsule-nav__back"
              type="button"
              onClick={() => navigate(getParentView(view))}
              aria-label={copy.navigation.backLabel}
            >
              <ArrowLeft aria-hidden="true" weight="bold" />
              <span>{copy.navigation.back}</span>
            </button>
          )}
          <button
            type="button"
            className={view.id === "home" ? "is-active" : ""}
            onClick={() => navigate({ id: "home" })}
          >
            {copy.navigation.home}
          </button>
          <button
            type="button"
            ref={indexButtonRef}
            aria-expanded={indexOpen}
            onClick={() => setIndexOpen((open) => !open)}
          >
            {indexOpen ? <X aria-hidden="true" /> : <List aria-hidden="true" />}
            {copy.navigation.index}
          </button>
          <button
            type="button"
            className={view.id === "contact" ? "is-active" : ""}
            onClick={() => navigate({ id: "contact" })}
          >
            {copy.navigation.contact}
          </button>
        </nav>
      </header>

      <div className="viewport-controls">
        <button
          type="button"
          className="theme-switch"
          aria-label={theme === "dark" ? copy.theme.light : copy.theme.dark}
          aria-pressed={theme === "dark"}
          onClick={toggleTheme}
        >
          {theme === "dark" ? (
            <Sun aria-hidden="true" weight="bold" />
          ) : (
            <MoonStars aria-hidden="true" weight="bold" />
          )}
        </button>
        <div className="language-switch">
          <span
            className="language-switch__label language-switch__label--en"
            aria-hidden="true"
          >EN</span>
          <button
            type="button"
            className="language-switch__control"
            role="switch"
            aria-label={locale === "ko" ? copy.language.english : copy.language.korean}
            aria-checked={locale === "ko"}
            onClick={() => changeLocale(locale === "ko" ? "en" : "ko")}
          >
            <span className="language-switch__knob" aria-hidden="true" />
          </button>
          <span
            className="language-switch__label language-switch__label--ko"
            aria-hidden="true"
          >KO</span>
        </div>
      </div>

      <main
        className="interactive-world"
        id="main-content"
        aria-busy={Boolean(travel) || navigationMotion === "jump"}
      >
        <AnimatePresence
          mode="sync"
          initial={false}
          custom={sceneMotionContext}
        >
          <motion.div
            className={`scene-title scene-title--${view.id}`}
            key={`title-${sceneTitle}`}
            aria-hidden="true"
            custom={sceneMotionContext}
            variants={sceneTitleVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {sceneTitle}
          </motion.div>
        </AnimatePresence>

        <section
          className={travel ? "character-zone is-travelling" : "character-zone"}
          aria-label={copy.stage.guide}
        >
          <Suspense
            fallback={
              <div className="character-stage lazy-stage" role="status">
                <div className="lazy-stage__figure" aria-hidden="true" />
                <span>{copy.stage.preparing}</span>
              </div>
            }
          >
            <CharacterStage
              command={command}
              locale={locale}
              theme={theme}
              title={sceneTitle}
              travel={travel}
              onActivate={activateCharacter}
              onCommandSettled={settleCharacter}
            />
          </Suspense>

        </section>

        <CharacterReactionBubble reaction={reaction} />

        <section className="interface-zone" aria-label={copy.guide.region}>
          <AnimatePresence
            mode="wait"
            initial={false}
            custom={sceneMotionContext}
          >
            <motion.div
              className={view.id === "home" ? "welcome-panel" : "content-panel"}
              key={viewKey(view)}
              custom={sceneMotionContext}
              variants={panelVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              {view.id === "home" ? (
                <div className="welcome-panel__inner">
                  <h1 className="sr-only">{localizedProfile.headline}</h1>
                  <p className="profile-role">
                    {localizedProfile.role} {copy.home.roleConnector} {localizedProfile.company}
                  </p>
                  <p>{localizedProfile.introduction}</p>
                  <dl className="identity-line">
                    <div>
                      <dt>{copy.home.name}</dt>
                      <dd>
                        {locale === "ko"
                          ? `${profileKo.name} / ${profile.name}`
                          : `${profile.name} / ${profile.nameKorean}`}
                      </dd>
                    </div>
                    <div>
                      <dt>{copy.home.focus}</dt>
                      <dd>{copy.home.focusValue}</dd>
                    </div>
                  </dl>
                </div>
              ) : (
                <PortfolioPanel view={view} locale={locale} onNavigate={navigate} />
              )}
            </motion.div>
          </AnimatePresence>

          <DialogueDock
            locale={locale}
            node={dialogue}
            onNavigate={navigate}
            suspended={indexOpen}
            music={music}
            voice={voice}
          />
        </section>
      </main>

      <AnimatePresence>
        {indexOpen && (
          <motion.div
            className="index-motion-layer"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.22 }}
          >
            <IndexOverlay
              locale={locale}
              onClose={closeIndex}
              onNavigate={navigate}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
