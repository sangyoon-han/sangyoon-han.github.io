import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { StrictMode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  App,
  CHARACTER_CLICK_COMMANDS,
  getSceneTravel,
  getSceneTitle,
  isSameSceneSection,
  pickRandomClickCommand,
} from "./App";

vi.mock("./components/CharacterStage", () => ({
  CharacterStage: ({
    command,
    onActivate,
  }: {
    command: { name: string };
    onActivate: () => void;
  }) => (
    <button
      type="button"
      data-testid="character-stage"
      data-command={command.name}
      onClick={onActivate}
    >
      Character stage
    </button>
  ),
}));

describe("App", () => {
  beforeEach(() => {
    window.history.replaceState({}, "", "/");
    window.localStorage.clear();
  });

  it("keeps locomotion out of the random click pool and avoids repeats", () => {
    expect(CHARACTER_CLICK_COMMANDS).not.toContain("walk");
    expect(CHARACTER_CLICK_COMMANDS).not.toContain("run");
    expect(CHARACTER_CLICK_COMMANDS).not.toContain("walk-jump");
    expect(pickRandomClickCommand(null, () => 0)).toBe("wave");
    expect(pickRandomClickCommand("wave", () => 0)).not.toBe("wave");
  });

  it("runs between different top-level sections regardless of distance", () => {
    expect(getSceneTravel({ id: "home" }, { id: "projects" })).toMatchObject({
      direction: 1,
      locomotion: "run",
      duration: 3,
      titleDistance: 136,
    });
    expect(getSceneTravel({ id: "about" }, { id: "research" })).toMatchObject({
      direction: -1,
      locomotion: "run",
      duration: 3,
      titleDistance: 136,
    });
  });

  it("keeps every project detail inside the Projects scene", () => {
    expect(
      Array.from({ length: 6 }, (_, item) =>
        getSceneTitle({ id: "project", item }),
      ),
    ).toEqual(Array(6).fill("Projects"));
    expect(
      getSceneTravel({ id: "projects" }, { id: "project", item: 0 }),
    ).toMatchObject({
      fromTitle: "Projects",
      toTitle: "Projects",
    });
    expect(
      getSceneTravel(
        { id: "project", item: 0 },
        { id: "project", item: 1 },
      ),
    ).toMatchObject({
      fromTitle: "Projects",
      toTitle: "Projects",
    });
    expect(
      isSameSceneSection(
        { id: "projects" },
        { id: "project", item: 0 },
      ),
    ).toBe(true);
  });

  it("keeps every research detail inside the Research scene", () => {
    expect(
      Array.from({ length: 12 }, (_, item) =>
        getSceneTitle({ id: "publication", item }),
      ),
    ).toEqual(Array(12).fill("Research"));
    expect(getSceneTitle({ id: "publications" })).toBe("Research");
    expect(getSceneTitle({ id: "patents" })).toBe("Research");
    expect(getSceneTitle({ id: "honors" })).toBe("Research");
    expect(
      isSameSceneSection(
        { id: "research" },
        { id: "publication", item: 7 },
      ),
    ).toBe(true);
  });

  it("uses random expressions on character clicks and locomotion on navigation", async () => {
    const random = vi.spyOn(Math, "random").mockReturnValue(0.5);
    render(<App />);

    const character = await screen.findByTestId("character-stage");
    expect(character).toHaveAttribute("data-command", "idle");

    fireEvent.click(character);
    expect(character).toHaveAttribute("data-command", "celebrate");
    expect(screen.getByRole("status")).toHaveTextContent("Tiny victory!");

    fireEvent.click(screen.getByRole("button", { name: "Recent projects" }));
    expect(character).toHaveAttribute("data-command", "run");
    await waitFor(() => {
      expect(screen.queryByText("Tiny victory!")).not.toBeInTheDocument();
    });
    random.mockRestore();
  });

  it("opens as a fullscreen guided portfolio with four suggested replies", async () => {
    render(<App />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Engineering for immersion.",
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Samsung Electronics/)).toBeInTheDocument();
    expect(
      screen.getByText(
        "I work across AI, AR and VR, and human-computer interaction, building agents, spatial interfaces, avatars, and haptics. Start with projects, research, experience, or a quick introduction.",
      ),
    ).toBeInTheDocument();
    expect(
      screen
        .getByRole("group", { name: "Suggested replies" })
        .querySelectorAll("button"),
    ).toHaveLength(4);
    expect(await screen.findByTestId("character-stage")).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Wave hello" }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Mute robot voice" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Replay robot voice" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Mute background music" }),
    ).toBeInTheDocument();
  });

  it("switches the interface and portfolio content to Korean without replacing TTS", async () => {
    render(<App />);

    fireEvent.click(screen.getByRole("switch", { name: "한국어로 보기" }));

    expect(document.documentElement).toHaveAttribute("lang", "ko");
    expect(document.title).toBe("한상윤 | R&D 소프트웨어 엔지니어");
    expect(screen.getByRole("navigation", { name: "주요 내비게이션" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Index" })).toBeInTheDocument();
    expect(screen.getByText("AI, AR/VR, HCI")).toBeInTheDocument();
    expect(
      screen.getByText(
        "AI, AR/VR, HCI를 중심으로 에이전트, 공간 인터페이스, 아바타와 햅틱 시스템을 만듭니다. 프로젝트, 연구, 경력, 간단한 소개 중에서 골라보세요.",
      ),
    ).toBeInTheDocument();
    expect(window.localStorage.getItem("portfolio-locale")).toBe("ko");

    fireEvent.click(screen.getByRole("button", { name: "Recent projects" }));
    expect(
      await screen.findByRole("heading", { level: 2, name: "Projects" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("list", { name: "프로젝트 타임라인" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "C-Lab 사내벤처 테크니컬 리드" }),
    ).toBeInTheDocument();

    expect(screen.getByRole("button", { name: "로봇 음성 끄기" })).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "로봇 음성 끄기" }));
    expect(screen.getByRole("button", { name: "로봇 음성 켜기" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("switch", { name: "View in English" }));
    expect(document.documentElement).toHaveAttribute("lang", "en");
    expect(screen.getByRole("button", { name: "Index" })).toBeInTheDocument();
  });

  it("switches between light and dark themes and remembers the selection", () => {
    render(<App />);

    const darkModeButton = screen.getByRole("button", { name: "Use dark mode" });
    expect(document.documentElement).toHaveAttribute("data-theme", "light");

    fireEvent.click(darkModeButton);
    expect(document.documentElement).toHaveAttribute("data-theme", "dark");
    expect(window.localStorage.getItem("portfolio-theme")).toBe("dark");
    expect(screen.getByRole("button", { name: "Use light mode" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("starts with background music enabled and supports muting and replay", async () => {
    const play = vi.spyOn(window.HTMLMediaElement.prototype, "play");
    const pause = vi.spyOn(window.HTMLMediaElement.prototype, "pause");
    render(<App />);

    const enabledButton = screen.getByRole("button", {
      name: "Mute background music",
    });
    expect(
      enabledButton.querySelector(".background-music-icon"),
    ).not.toHaveClass("is-off");
    expect(enabledButton).toHaveAttribute("aria-pressed", "true");
    await waitFor(() => expect(play).toHaveBeenCalledTimes(2));

    fireEvent.click(enabledButton);
    expect(pause).toHaveBeenCalled();
    const disabledButton = screen.getByRole("button", {
      name: "Enable background music",
    });
    expect(disabledButton.querySelector(".background-music-icon")).toHaveClass("is-off");

    fireEvent.click(disabledButton);
    await waitFor(() => expect(play).toHaveBeenCalledTimes(3));
    play.mockRestore();
    pause.mockRestore();
  });

  it("finishes loading background music after the Strict Mode lifecycle check", async () => {
    const play = vi.spyOn(window.HTMLMediaElement.prototype, "play");
    render(
      <StrictMode>
        <App />
      </StrictMode>,
    );

    expect(
      await screen.findByRole("button", { name: "Mute background music" }),
    ).toHaveAttribute("aria-pressed", "true");
    await waitFor(() => expect(play).toHaveBeenCalledTimes(2));
    play.mockRestore();
  });

  it("starts with robot voice enabled, then replays and mutes it", async () => {
    const play = vi.spyOn(window.HTMLMediaElement.prototype, "play");
    const pause = vi.spyOn(window.HTMLMediaElement.prototype, "pause");
    render(<App />);

    expect(
      screen.getByRole("button", { name: "Mute robot voice" }),
    ).toHaveAttribute("aria-pressed", "true");
    await waitFor(() => expect(play).toHaveBeenCalledTimes(2));

    fireEvent.click(await screen.findByTestId("character-stage"));
    expect(play).toHaveBeenCalledTimes(3);

    fireEvent.click(screen.getByRole("button", { name: "Replay robot voice" }));
    expect(play).toHaveBeenCalledTimes(4);

    fireEvent.click(screen.getByRole("button", { name: "Mute robot voice" }));
    expect(pause).toHaveBeenCalled();
    play.mockRestore();
    pause.mockRestore();
  });

  it("presents experience as a chronological timeline", async () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Experience" }));
    expect(
      await screen.findByRole("heading", { level: 2, name: "Experience" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("list", { name: "Experience timeline" }),
    ).toHaveClass("timeline--experience");
    expect(screen.getAllByRole("listitem")).toHaveLength(5);
  });

  it("navigates from the guide to research and publications", async () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Research" }));
    expect(
      await screen.findByRole("heading", { level: 2, name: "Research" }),
    ).toBeInTheDocument();
    expect(window.location.hash).toBe("#research");

    const categories = screen.getByRole("navigation", {
      name: "Research categories",
    });
    expect(within(categories).getAllByRole("button")).toHaveLength(3);
    fireEvent.click(
      within(categories).getByRole("button", { name: "Publications, 12" }),
    );
    expect(
      await screen.findByRole("heading", { level: 2, name: "Publications" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("list", { name: "Publication timeline" }),
    ).toHaveClass("timeline--publications");
    expect(
      screen.getByRole("button", {
        name: "Generating Haptic Motion Effects for General Scenes to Improve 4D Experiences",
      }),
    ).toHaveTextContent("SCENE MOTION");
    expect(window.location.hash).toBe("#research/publications");
  });

  it("jumps without spatial travel inside one top-level section", async () => {
    window.history.replaceState({}, "", "/#research");
    render(<App />);

    const character = await screen.findByTestId("character-stage");
    expect(character).toHaveAttribute("data-command", "idle");

    fireEvent.click(
      screen.getByRole("button", { name: "Publications, 12" }),
    );

    expect(character).toHaveAttribute("data-command", "jump");
    expect(document.querySelector(".character-zone")).not.toHaveClass("is-travelling");
    expect(document.querySelector(".scene-title")).toHaveTextContent("Research");
  });

  it.each([
    ["Patents, 5", "Patents", "#research/patents"],
    ["Honors & awards, 6", "Honors & awards", "#research/honors"],
  ])("opens the %s research category", async (categoryName, heading, hash) => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Research" }));
    const categories = await screen.findByRole("navigation", {
      name: "Research categories",
    });
    fireEvent.click(
      within(categories).getByRole("button", { name: categoryName }),
    );

    expect(
      await screen.findByRole("heading", { level: 2, name: heading }),
    ).toBeInTheDocument();
    expect(window.location.hash).toBe(hash);
  });

  it.each([
    ["#research/patents", null, 3],
  ])("provides external source links throughout %s", async (hash, timelineName, linkCount) => {
    window.history.replaceState({}, "", `/${hash}`);
    render(<App />);

    const region = timelineName
      ? await screen.findByRole("list", { name: timelineName })
      : await screen.findByText("US 12,067,168 B2").then((registration) =>
          registration.closest(".patent-index"),
        );
    expect(region).not.toBeNull();
    const links = within(region as HTMLElement).getAllByRole("link");
    expect(links).toHaveLength(linkCount);
    links.forEach((link) => {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noreferrer");
      expect(link.getAttribute("href")).toMatch(/^https:\/\//);
    });
  });

  it("opens a paper explainer before offering its verified external source", async () => {
    window.history.replaceState({}, "", "/#research/publications");
    render(<App />);

    fireEvent.click(await screen.findByRole("button", {
      name: /Generating Haptic Motion Effects for General Scenes/,
    }));

    expect(window.location.hash).toBe("#research/publications/0");
    expect(await screen.findByText("One motion pipeline for very different scenes")).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Three scene classes, one output" })).toBeInTheDocument();
    const source = screen.getByRole("link", { name: /Open paper/ });
    expect(source).toHaveAttribute("target", "_blank");
    expect(source).toHaveAttribute("rel", "noreferrer");
    expect(source.getAttribute("href")).toMatch(/^https:\/\//);
  });

  it("renders unresolved patent records without dead links", async () => {
    window.history.replaceState({}, "", "/#research/patents");
    render(<App />);

    for (const registration of ["KR 10-2023-0049380", "KR 10-2017-0047498"]) {
      const record = await screen.findByText(registration);
      expect(record.closest("article")?.querySelector("a")).toBeNull();
    }
  });

  it("opens a selected project and keeps the full project summary available", async () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Recent projects" }));
    expect(
      await screen.findByRole("heading", { level: 2, name: "Projects" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("list", { name: "Project timeline" }),
    ).toHaveClass("timeline--projects");

    fireEvent.click(
      screen.getByRole("button", {
        name: /Technical Lead, C-Lab Internal Venture/,
      }),
    );
    expect(
      await screen.findByRole("heading", {
        level: 2,
        name: /AI curation that shows you why\sto\swatch/,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Technical Lead, C-Lab Internal Venture"),
    ).toHaveClass("explainer-page__canonical-title");
    expect(
      screen.getByText(
        /generates visual narratives for AI TV/i,
      ),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "Multi-agent production pipeline" }),
    ).toBeInTheDocument();
    for (const chapter of [
      "Agents write, edit and stage, then check each other's work",
      "Find scenes by meaning, match content by interest",
      "One technology, from film to sports and art",
    ]) {
      expect(screen.getByRole("heading", { name: chapter })).toBeInTheDocument();
    }
    expect(
      screen.getByText("Pieces made for the same cost").closest("figure"),
    ).toHaveTextContent("1,000");
    expect(window.location.hash).toBe("#projects/0");
  });

  it("groups honors and education along their own time axes", async () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: "Research" }));
    fireEvent.click(
      await screen.findByRole("button", { name: "Honors & awards" }),
    );
    const honorsTimeline = await screen.findByRole("list", {
      name: "Honors timeline",
    });
    expect(honorsTimeline).toHaveClass("timeline--honors");
    expect(honorsTimeline.children).toHaveLength(4);

    fireEvent.click(screen.getByRole("button", { name: "Home" }));
    fireEvent.click(
      await screen.findByRole("button", { name: "About Sangyoon" }),
    );
    const educationTimeline = await screen.findByRole("list", {
      name: "Education timeline",
    });
    expect(educationTimeline).toHaveClass("timeline--education");
    expect(educationTimeline.children).toHaveLength(2);
    expect(screen.getByText("GPA 4.00")).toBeInTheDocument();
    expect(screen.getByText("AI & agent systems")).toBeInTheDocument();
    expect(screen.getByText("Multi-agent systems")).toBeInTheDocument();
    expect(screen.getByText("Phoneme-to-viseme mapping")).toBeInTheDocument();
    expect(screen.getByText("Tizen .NET")).toBeInTheDocument();

    const skillGroups = document.querySelectorAll<HTMLDetailsElement>(
      "details.skill-group",
    );
    expect(skillGroups).toHaveLength(5);
    expect(skillGroups[0]).not.toHaveAttribute("open");
    fireEvent.click(skillGroups[0].querySelector("summary")!);
    expect(skillGroups[0]).toHaveAttribute("open");
  });

  it("uses the Index dialog to reach the approved contact links", async () => {
    render(<App />);

    fireEvent.click(screen.getByRole("button", { name: /Index/ }));
    expect(screen.getByRole("dialog", { name: "Index" })).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole("button", { name: /ContactLinkedIn and email/ }),
    );

    expect(
      await screen.findByRole("heading", { level: 2, name: "Contact" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Email/ })).toHaveAttribute(
      "href",
      "mailto:sy1201.han@samsung.com",
    );
    const linkedin = screen.getByRole("link", { name: /LinkedIn/ });
    expect(linkedin).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/sangyoonhan/",
    );
    expect(linkedin).toHaveAttribute("target", "_blank");
  });
});
