import { projects, publications } from "./portfolio";
import robotVoiceLines from "./robot-voice.json";
import type { Locale } from "./locale";

export type PortfolioViewId =
  | "home"
  | "projects"
  | "project"
  | "research"
  | "publications"
  | "publication"
  | "patents"
  | "honors"
  | "experience"
  | "about"
  | "contact";

export type PortfolioView = {
  id: PortfolioViewId;
  item?: number;
};

export type DialogueChoice = {
  label: string;
  target: PortfolioView;
};

export type DialogueNode = {
  message: string;
  voiceCue: RobotVoiceCue;
  voiceFile: string;
  choices: DialogueChoice[];
};

export type RobotVoiceCue = keyof typeof robotVoiceLines;

export { robotVoiceLines };

const koreanGuideMessages: Record<RobotVoiceCue, string> = {
  home:
    "AI, AR/VR, HCI를 중심으로 에이전트, 공간 인터페이스, 아바타와 햅틱 시스템을 만듭니다. 프로젝트, 연구, 경력, 간단한 소개 중에서 골라보세요.",
  projects:
    "AI, AR/VR, HCI 연구를 실제 프로토타입과 제품 시스템으로 옮긴 프로젝트입니다. C-Lab부터 보거나 연구와 경력으로 이어갈 수 있어요.",
  "project-0":
    "여러 AI 에이전트가 서로 검증하며 영화, 스포츠, 미술을 TV용 비주얼 내러티브로 만드는 큐레이션 벤처를 이끌었습니다. 다음 프로젝트나 전체 목록으로 이어가 보세요.",
  "project-1":
    "핸드 트래킹, 머리 움직임과 공간 인터페이스로 함께 쓰는 AR 작업 공간을 만들었습니다. 다음 프로젝트나 전체 목록을 볼 수 있어요.",
  "project-2":
    "텍스트를 실시간 3D 아바타 수어로 바꿔 접근성과 아바타 기술을 연결했습니다. 다음 프로젝트나 연구 항목으로 이어가 보세요.",
  "project-3":
    "제약된 하드웨어에서도 실시간 3D 아바타의 얼굴 움직임, 표정과 발화를 동기화했습니다. 다음 프로젝트나 전체 목록을 볼 수 있어요.",
  "project-4":
    "전신 진동으로 시각 정보를 촉각에 전달하는 방법을 연구했습니다. 마지막 프로젝트나 연구 항목으로 이어가 보세요.",
  "project-5":
    "음향과 영상을 분석해 4D와 VR용 모션 이펙트를 생성했습니다. 첫 프로젝트, 전체 목록 또는 연구 항목으로 이동할 수 있어요.",
  research:
    "모션과 촉각이 디지털 미디어를 물리적인 경험으로 만드는 방법을 연구합니다. 논문, 특허, 수상 또는 최근 프로젝트를 둘러보세요.",
  publications:
    "12편의 논문은 햅틱, 몰입형 미디어와 모션 이펙트 자동 생성을 다룹니다. 특허, 연구 개요 또는 최근 프로젝트로 이어갈 수 있어요.",
  "publication-0":
    "빠른 카메라 이동, 느린 카메라 이동과 소리 이벤트를 하나의 모션 파이프라인으로 다뤘습니다. 다음 논문으로 가거나 전체 논문을 둘러보세요.",
  "publication-1":
    "시청각 콘텐츠를 자동으로 햅틱 모션으로 바꾸는 여러 저작 방법을 하나의 실제 데모로 연결했습니다. 다음 논문이나 전체 목록을 살펴보세요.",
  "publication-2":
    "카메라 움직임과 객체 움직임을 합친 뒤 모션 의자에 하나의 일관된 명령으로 보냈습니다. 다음 논문이나 전체 목록으로 이어가세요.",
  "publication-3":
    "한 단계부터 세 단계까지 전신 진동이 얼마나 많은 정보를 전달할 수 있는지 실험했습니다. 다음 논문이나 전체 목록을 살펴보세요.",
  "publication-4":
    "여러 신체 부위의 움직임을 하나의 모션 프록시로 압축해 의자 움직임으로 바꿨습니다. 다음 논문이나 전체 목록으로 이어가세요.",
  "publication-5":
    "의자 모션을 부드러움과 거침, 규칙성과 불규칙성의 두 축에 배치했습니다. 다음 논문이나 전체 목록을 살펴보세요.",
  "publication-6":
    "도로 질감 이미지를 미세한 의자 진동으로 바꾸고 큰 카메라 움직임과 합쳤습니다. 다음 논문이나 전체 목록으로 이어가세요.",
  "publication-7":
    "객체의 3D 이동, 회전과 보이는 크기를 하나의 모션 프록시로 결합했습니다. 다음 논문이나 전체 목록을 살펴보세요.",
  "publication-8":
    "FPS의 카메라 움직임과 총격음을 실시간 의자 모션으로 바꿨습니다. 다음 논문이나 전체 목록으로 이어가세요.",
  "publication-9":
    "머신러닝으로 음악의 분위기를 읽고 그에 맞게 가상세계를 다시 스타일링했습니다. 다음 논문이나 전체 목록을 살펴보세요.",
  "publication-10":
    "영화의 의자 움직임과 전신 진동이라는 두 물리 효과를 자동화했습니다. 다음 논문이나 전체 목록으로 이어가세요.",
  "publication-11":
    "제스처 제어와 진동 피드백을 사무 환경 인터랙션에 적용했습니다. 공개 초록이 없어 확인된 범위만 설명하며, 전체 논문 목록으로 돌아갈 수 있어요.",
  patents:
    "5건의 특허는 모션 이펙트, 다감각 미디어와 가상환경을 다룹니다. 논문, 수상 또는 연구 개요를 볼 수 있어요.",
  honors:
    "연구와 제품 엔지니어링으로 받은 수상 내역입니다. 논문, 특허 또는 최근 프로젝트로 이어가 보세요.",
  experience:
    "스토리지 시스템과 인터랙티브 아트에서 시작해 햅틱 연구와 삼성전자 제품 R&D로 이어졌습니다. 프로젝트, 학력과 기술, 연락처를 볼 수 있어요.",
  about:
    "POSTECH에서 컴퓨터공학을 공부했고 AI, AR/VR, HCI를 중심으로 공간 인터랙션, 아바타와 햅틱을 다룹니다. 경력, 연구 또는 연락처로 이어가 보세요.",
  contact:
    "LinkedIn이나 이메일로 연락할 수 있습니다. 프로젝트, 연구 또는 간단한 소개도 더 둘러보세요.",
};

const projectVoiceCues = [
  "project-0",
  "project-1",
  "project-2",
  "project-3",
  "project-4",
  "project-5",
] as const satisfies readonly RobotVoiceCue[];

const publicationVoiceCues = [
  "publication-0",
  "publication-1",
  "publication-2",
  "publication-3",
  "publication-4",
  "publication-5",
  "publication-6",
  "publication-7",
  "publication-8",
  "publication-9",
  "publication-10",
  "publication-11",
] as const satisfies readonly RobotVoiceCue[];

function dialogueNode(
  voiceCue: RobotVoiceCue,
  choices: DialogueChoice[],
  locale: Locale,
): DialogueNode {
  const voice = robotVoiceLines[voiceCue];
  return {
    message: locale === "ko" ? koreanGuideMessages[voiceCue] : voice.transcript,
    voiceCue,
    voiceFile: voice.file,
    choices,
  };
}

const homeView: PortfolioView = { id: "home" };

export function serializePortfolioView(view: PortfolioView) {
  switch (view.id) {
    case "project":
      return `#projects/${view.item ?? 0}`;
    case "publication":
      return `#research/publications/${view.item ?? 0}`;
    case "publications":
    case "patents":
    case "honors":
      return `#research/${view.id}`;
    default:
      return `#${view.id}`;
  }
}

export function parsePortfolioHash(hash: string): PortfolioView {
  const [section, detail, itemParam] = hash.replace(/^#/, "").split("/");

  if (section === "projects" && detail !== undefined) {
    const item = Number(detail);
    if (Number.isInteger(item) && item >= 0 && item < projects.length) {
      return { id: "project", item };
    }
  }

  if (section === "research") {
    if (detail === "publications" && itemParam !== undefined) {
      const item = Number(itemParam);
      if (Number.isInteger(item) && item >= 0 && item < publications.length) {
        return { id: "publication", item };
      }
      return { id: "publications" };
    }
    if (detail === "publications" || detail === "patents" || detail === "honors") {
      return { id: detail };
    }
    return { id: "research" };
  }

  if (
    section === "projects" ||
    section === "experience" ||
    section === "about" ||
    section === "contact"
  ) {
    return { id: section };
  }

  return homeView;
}

export function getParentView(view: PortfolioView): PortfolioView {
  if (view.id === "project") return { id: "projects" };
  if (view.id === "publication") return { id: "publications" };
  if (view.id === "publications" || view.id === "patents" || view.id === "honors") {
    return { id: "research" };
  }
  return homeView;
}

export function getDialogueNode(
  view: PortfolioView,
  locale: Locale = "en",
): DialogueNode {
  const choice = (
    english: string,
    _korean: string,
    target: PortfolioView,
  ): DialogueChoice => ({ label: english, target });

  switch (view.id) {
    case "projects":
      return dialogueNode("projects", [
        choice("Start with C-Lab", "C-Lab부터 보기", { id: "project", item: 0 }),
        choice("Explore research", "연구 둘러보기", { id: "research" }),
        choice("See the experience", "경력 보기", { id: "experience" }),
        choice("Back home", "홈으로", homeView),
      ], locale);
    case "project": {
      const current = view.item ?? 0;
      const next = (current + 1) % projects.length;
      const voiceCue = projectVoiceCues[current] ?? projectVoiceCues[0];
      return dialogueNode(voiceCue, [
        choice(
          current === projects.length - 1 ? "First project" : "Next project",
          current === projects.length - 1 ? "첫 프로젝트" : "다음 프로젝트",
          { id: "project", item: next },
        ),
        choice("All projects", "전체 프로젝트", { id: "projects" }),
        choice("Research", "연구", { id: "research" }),
        choice("Back home", "홈으로", homeView),
      ], locale);
    }
    case "research":
      return dialogueNode("research", [
        choice("Publications", "논문", { id: "publications" }),
        choice("Patents", "특허", { id: "patents" }),
        choice("Honors & awards", "수상", { id: "honors" }),
        choice("Recent projects", "최근 프로젝트", { id: "projects" }),
      ], locale);
    case "publications":
      return dialogueNode("publications", [
        choice("Research overview", "연구 개요", { id: "research" }),
        choice("Patents", "특허", { id: "patents" }),
        choice("Recent projects", "최근 프로젝트", { id: "projects" }),
        choice("Back home", "홈으로", homeView),
      ], locale);
    case "publication": {
      const current = view.item ?? 0;
      const next = (current + 1) % publications.length;
      const voiceCue = publicationVoiceCues[current] ?? publicationVoiceCues[0];
      return dialogueNode(voiceCue, [
        choice(
          current === publications.length - 1 ? "First paper" : "Next paper",
          current === publications.length - 1 ? "첫 논문" : "다음 논문",
          { id: "publication", item: next },
        ),
        choice("All papers", "전체 논문", { id: "publications" }),
        choice("Research", "연구", { id: "research" }),
        choice("Back home", "홈으로", homeView),
      ], locale);
    }
    case "patents":
      return dialogueNode("patents", [
        choice("Publications", "논문", { id: "publications" }),
        choice("Honors & awards", "수상", { id: "honors" }),
        choice("Research overview", "연구 개요", { id: "research" }),
        choice("Back home", "홈으로", homeView),
      ], locale);
    case "honors":
      return dialogueNode("honors", [
        choice("Publications", "논문", { id: "publications" }),
        choice("Patents", "특허", { id: "patents" }),
        choice("Recent projects", "최근 프로젝트", { id: "projects" }),
        choice("Back home", "홈으로", homeView),
      ], locale);
    case "experience":
      return dialogueNode("experience", [
        choice("Current projects", "현재 프로젝트", { id: "projects" }),
        choice("Education & skills", "학력과 기술", { id: "about" }),
        choice("Contact", "연락처", { id: "contact" }),
        choice("Back home", "홈으로", homeView),
      ], locale);
    case "about":
      return dialogueNode("about", [
        choice("Experience", "경력", { id: "experience" }),
        choice("Research", "연구", { id: "research" }),
        choice("Contact", "연락처", { id: "contact" }),
        choice("Back home", "홈으로", homeView),
      ], locale);
    case "contact":
      return dialogueNode("contact", [
        choice("Recent projects", "최근 프로젝트", { id: "projects" }),
        choice("Research", "연구", { id: "research" }),
        choice("About", "소개", { id: "about" }),
        choice("Back home", "홈으로", homeView),
      ], locale);
    case "home":
    default:
      return dialogueNode("home", [
        choice("Recent projects", "최근 프로젝트", { id: "projects" }),
        choice("Research", "연구", { id: "research" }),
        choice("Experience", "경력", { id: "experience" }),
        choice("About Sangyoon", "소개", { id: "about" }),
      ], locale);
  }
}

const englishIndexItems = [
  {
    title: "Projects",
    description: "AI, AR/VR, HCI, avatars and haptics",
    target: { id: "projects" } as PortfolioView,
  },
  {
    title: "Research",
    description: "Publications, patents and recognition",
    target: { id: "research" } as PortfolioView,
  },
  {
    title: "Experience",
    description: "Samsung Electronics, POSTECH and earlier roles",
    target: { id: "experience" } as PortfolioView,
  },
  {
    title: "About",
    description: "Education, certifications and skills",
    target: { id: "about" } as PortfolioView,
  },
  {
    title: "Contact",
    description: "LinkedIn and email",
    target: { id: "contact" } as PortfolioView,
  },
] as const;

const koreanIndexItems = [
  {
    title: "Projects",
    description: "AI, AR/VR, HCI, 아바타와 햅틱",
    target: { id: "projects" } as PortfolioView,
  },
  {
    title: "Research",
    description: "논문, 특허와 수상",
    target: { id: "research" } as PortfolioView,
  },
  {
    title: "Experience",
    description: "삼성전자, POSTECH과 이전 경력",
    target: { id: "experience" } as PortfolioView,
  },
  {
    title: "About",
    description: "학력, 자격과 기술 역량",
    target: { id: "about" } as PortfolioView,
  },
  {
    title: "Contact",
    description: "LinkedIn과 이메일",
    target: { id: "contact" } as PortfolioView,
  },
] as const;

export function getIndexItems(locale: Locale) {
  return locale === "ko" ? koreanIndexItems : englishIndexItems;
}

export const indexItems = englishIndexItems;
