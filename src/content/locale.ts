export type Locale = "en" | "ko";

export const LOCALE_STORAGE_KEY = "portfolio-locale";

export function getInitialLocale(): Locale {
  try {
    return window.localStorage.getItem(LOCALE_STORAGE_KEY) === "ko" ? "ko" : "en";
  } catch {
    return "en";
  }
}

export const localeCopy = {
  en: {
    document: {
      title: "Sangyoon Han | R&D Software Engineer",
      description:
        "Sangyoon Han is an R&D software engineer working across AI, AR/VR and HCI, with projects in spatial interaction, avatars and haptics.",
    },
    language: {
      group: "Language",
      english: "Use English",
      korean: "한국어로 보기",
    },
    theme: {
      dark: "Use dark mode",
      light: "Use light mode",
    },
    navigation: {
      skip: "Skip to guide choices",
      primary: "Primary navigation",
      back: "Back",
      backLabel: "Go back one level",
      home: "Home",
      index: "Index",
      contact: "Contact",
      homeLabel: "Sangyoon Han, home",
    },
    stage: {
      guide: "Interactive 3D guide",
      preparing: "Preparing character",
      previewUnavailable: "3D preview unavailable",
      webglUnsupported: "WebGL is not supported",
      remainsUsable: "The portfolio remains fully usable.",
      loading: "Loading character",
    },
    guide: {
      region: "Portfolio guide",
      robot: "Robot",
      audioControls: "Robot audio controls",
      replies: "Suggested replies",
      replayVoice: "Replay robot voice",
      muteVoice: "Mute robot voice",
      enableVoice: "Enable robot voice",
      loadingMusic: "Loading background music",
      retryMusic: "Retry background music",
      muteMusic: "Mute background music",
      enableMusic: "Enable background music",
    },
    index: {
      eyebrow: "Everything in one place",
      title: "Index",
      close: "Close index",
      navigation: "Portfolio index",
    },
    home: {
      roleConnector: "at",
      name: "Name",
      focus: "Focus",
      focusValue: "AI, AR/VR, HCI",
    },
    panels: {
      projects: {
        title: "Projects",
        description:
          "Product and research work across AI, AR/VR, HCI, avatars and haptics.",
        timeline: "Project timeline",
      },
      project: {
        eyebrow: "Selected project",
        builtWith: "Built with",
        method: "How it works",
        result: "Result",
      },
      research: {
        title: "Research",
        description:
          "How motion and touch can make digital media feel more physical, useful and immersive.",
        navigation: "Research categories",
        publications: "Publications",
        patents: "Patents",
        honors: "Honors & awards",
      },
      publications: {
        title: "Publications",
        description:
          "Peer-reviewed work in haptics, immersive media and automatic motion-effect authoring.",
        timeline: "Publication timeline",
        openPaper: "Open paper",
        method: "Method",
        result: "What it showed",
      },
      patents: {
        title: "Patents",
        description:
          "Registered systems for motion effects, multisensory media and virtual environments.",
      },
      honors: {
        title: "Honors & awards",
        description:
          "Recognition for research, product engineering and haptic technology.",
        timeline: "Honors timeline",
      },
      experience: {
        title: "Experience",
        description:
          "A path from computer systems and interaction research to product R&D.",
        timeline: "Experience timeline",
      },
      about: {
        title: "About",
        description:
          "Education, Samsung qualifications and capabilities demonstrated across the work listed here.",
        current: "Current",
        basedIn: "Based in",
        education: "Education",
        educationTimeline: "Education timeline",
        certifications: "Licenses & certifications",
        skills: "Skills",
      },
      contact: {
        title: "Contact",
        description: "LinkedIn and email are the fastest ways to reach me.",
        email: "Email",
        linkedin: "LinkedIn",
        profile: "View public profile",
      },
    },
  },
  ko: {
    document: {
      title: "한상윤 | R&D 소프트웨어 엔지니어",
      description:
        "한상윤은 AI, AR/VR, HCI를 중심으로 공간 인터랙션, 아바타와 햅틱 시스템을 개발하는 R&D 소프트웨어 엔지니어입니다.",
    },
    language: {
      group: "언어 선택",
      english: "View in English",
      korean: "한국어 사용 중",
    },
    theme: {
      dark: "다크 모드로 보기",
      light: "라이트 모드로 보기",
    },
    navigation: {
      skip: "가이드 선택지로 이동",
      primary: "주요 내비게이션",
      back: "Back",
      backLabel: "이전 단계로 이동",
      home: "Home",
      index: "Index",
      contact: "Contact",
      homeLabel: "한상윤, 홈으로 이동",
    },
    stage: {
      guide: "인터랙티브 3D 가이드",
      preparing: "캐릭터 준비 중",
      previewUnavailable: "3D 미리보기를 불러올 수 없습니다",
      webglUnsupported: "WebGL을 지원하지 않는 환경입니다",
      remainsUsable: "포트폴리오의 다른 기능은 계속 사용할 수 있습니다.",
      loading: "캐릭터 불러오는 중",
    },
    guide: {
      region: "포트폴리오 가이드",
      robot: "Robot",
      audioControls: "로봇 오디오 제어",
      replies: "추천 답변",
      replayVoice: "로봇 음성 다시 듣기",
      muteVoice: "로봇 음성 끄기",
      enableVoice: "로봇 음성 켜기",
      loadingMusic: "배경음악 불러오는 중",
      retryMusic: "배경음악 다시 불러오기",
      muteMusic: "배경음악 끄기",
      enableMusic: "배경음악 켜기",
    },
    index: {
      eyebrow: "Everything in one place",
      title: "Index",
      close: "목차 닫기",
      navigation: "포트폴리오 목차",
    },
    home: {
      roleConnector: "@",
      name: "Name",
      focus: "Focus",
      focusValue: "AI, AR/VR, HCI",
    },
    panels: {
      projects: {
        title: "Projects",
        description:
          "AI, AR/VR, HCI를 중심으로 아바타와 햅틱을 제품과 연구로 구현한 작업입니다.",
        timeline: "프로젝트 타임라인",
      },
      project: {
        eyebrow: "Selected project",
        builtWith: "Built with",
        method: "작동 방식",
        result: "결과",
      },
      research: {
        title: "Research",
        description:
          "모션과 촉각이 디지털 미디어를 더 물리적이고 유용한 경험으로 만드는 방법을 연구합니다.",
        navigation: "연구 카테고리",
        publications: "Publications",
        patents: "Patents",
        honors: "Honors & awards",
      },
      publications: {
        title: "Publications",
        description:
          "햅틱, 몰입형 미디어와 모션 이펙트 자동 생성에 관한 동료 심사 논문입니다.",
        timeline: "논문 타임라인",
        openPaper: "원문 보기",
        method: "연구 방법",
        result: "확인한 것",
      },
      patents: {
        title: "Patents",
        description:
          "모션 이펙트, 다감각 미디어와 가상환경 생성 기술에 관한 등록 특허입니다.",
      },
      honors: {
        title: "Honors & awards",
        description: "연구, 제품 엔지니어링과 햅틱 기술로 받은 수상 내역입니다.",
        timeline: "수상 타임라인",
      },
      experience: {
        title: "Experience",
        description:
          "컴퓨터 시스템과 인터랙티브 아트에서 시작해 햅틱 연구와 제품 R&D로 이어진 경력입니다.",
        timeline: "경력 타임라인",
      },
      about: {
        title: "About",
        description:
          "학력, 삼성전자 사내 자격과 프로젝트에서 검증한 기술 역량을 정리했습니다.",
        current: "Current",
        basedIn: "Based in",
        education: "Education",
        educationTimeline: "학력 타임라인",
        certifications: "Licenses & certifications",
        skills: "Skills",
      },
      contact: {
        title: "Contact",
        description: "LinkedIn이나 이메일로 연락할 수 있습니다.",
        email: "Email",
        linkedin: "LinkedIn",
        profile: "공개 프로필 보기",
      },
    },
  },
} as const;
