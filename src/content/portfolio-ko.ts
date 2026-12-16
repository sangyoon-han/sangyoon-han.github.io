import type { ExperienceItem, Patent, ProjectItem, Publication } from "./portfolio";

export const profileKo = {
  name: "한상윤",
  nameKorean: "한상윤",
  role: "R&D 소프트웨어 엔지니어",
  company: "삼성전자",
  location: "대한민국 서울",
  headline: "몰입형 경험을 위한 엔지니어링",
  introduction:
    "컴퓨터공학 박사로서 AI, AR/VR, HCI를 중심으로 공간 인터랙션, 아바타와 햅틱 연구를 제품 프로토타입과 통합 시스템으로 구현합니다.",
  email: "sy1201.han@samsung.com",
  linkedin: "https://www.linkedin.com/in/sangyoonhan/",
} as const;

export const experienceKo: ExperienceItem[] = [
  {
    organization: "삼성전자",
    role: "소프트웨어 엔지니어",
    period: "2022.10 - 현재",
    summary:
      "AI 시스템, 공간 인터랙션, 실시간 아바타와 접근성 미디어를 프로토타입 설계부터 제품 통합까지 개발합니다.",
    topics: "AI / AR & VR / HCI",
  },
  {
    organization: "포항공과대학교(POSTECH)",
    role: "연구 및 교육 조교",
    period: "2017.03 - 2022.06",
    summary:
      "햅틱과 몰입형 미디어를 연구하고 객체지향 프로그래밍, 고급 햅틱스, 학부 연구와 학생 지도를 지원했습니다.",
    topics: "HCI / 햅틱 / AR & VR",
  },
  {
    organization: "I3B",
    role: "크리에이티브 엔지니어",
    period: "2018.02 - 2018.06",
    summary: "빔 프로젝터를 활용한 터치 기반 인터랙티브 시스템을 구현했습니다.",
    topics: "인터랙티브 시스템",
  },
  {
    organization: "EN Group Co.",
    role: "테크니컬 디자이너",
    period: "2017.03 - 2018.02",
    summary:
      "예술과 기술을 결합한 협업 프로젝트에서 기술 프로토타이핑과 인터랙션 디자인을 담당했습니다.",
    topics: "예술 / 기술 / 프로토타이핑",
  },
  {
    organization: "SK하이닉스",
    role: "하계 인턴",
    period: "2015.07 - 2015.08",
    summary: "SSD 플래시 변환 계층 시뮬레이터를 개발했습니다.",
    topics: "스토리지 시스템",
  },
];

export const projectsKo: ProjectItem[] = [
  {
    title: "C-Lab 사내벤처 테크니컬 리드",
    period: "2026.01 - 현재",
    summary:
      "TV용 AI 큐레이션 사내벤처를 공동 창업하고 제품 전략, UX, 아키텍처와 MVP 개발을 이끌었습니다. 멀티 에이전트 파이프라인은 영화, 스포츠, 미술 콘텐츠를 편당 약 3분 만에 TV용 비주얼 내러티브로 만듭니다.",
    highlights: [
      "1년간의 SW Challenge 프로젝트 이후 경영진의 후원을 받아 사내벤처를 공동 창업했습니다.",
      "영화, 스포츠, 미술 분야의 TV용 비주얼 내러티브를 위해 제품 전략, UX 디자인, 기술 아키텍처와 MVP 전체 개발을 주도했습니다.",
      "조사, 선별, 내러티브 구성, 대본 작성, 시각 구성, 음성, 자막과 자동 평가를 순차 및 병렬 에이전트 워크플로로 구현했습니다.",
      "RAG, 도구 호출, 메모리, 계획과 반복 QA를 13단계 파이프라인으로 결합해, 에이전트가 서로의 결과를 검증하고 근거 없는 표현을 발행 전에 걸러내도록 만들었습니다.",
      "영상, 이미지, 텍스트를 작은 의미 단위로 벡터화해 이야기에 맞는 장면과 정보를 찾고, 행동 로그에서 유추한 자연어 관심사로 맞춤형 콘텐츠를 만들었습니다.",
      "자사 및 OTT 데이터를 자동 재생, 인터랙티브 내비게이션과 맥락형 행동 유도에 연결했습니다.",
      "같은 기술을 영화 큐레이션과 무비 매치, 스포츠 브리핑과 매거진, 미술 컬렉션 소개, AI 도슨트 전시실, 스토리형 앨범으로 넓혔습니다.",
      "초기 MVP에서 20분 이내, 약 2,000원이던 한 편의 제작을 약 3분, 약 500원으로 줄였습니다. 현재 상용화를 검토하고 있습니다.",
    ],
    tools: "Gemini / LangGraph / Vector search / Python / Tizen",
  },
  {
    title: "SW Challenge: AR/AI 글래스와 TV 인터랙션",
    period: "2025.03 - 2026.01",
    summary:
      "3인 팀에서 인터랙션 디자인과 개발을 이끌었습니다. 핸드 트래킹, 머리 움직임과 공간 인터페이스를 이용해 TV와 글래스가 실시간으로 연결되는 프로토타입을 만들었습니다.",
    highlights: [
      "AR/AI 글래스와 TV를 주제로 한 1년 과정의 사내 SW Challenge에 선발됐습니다.",
      "Unity와 Tizen .NET으로 AR 글래스와 Tizen TV가 연결되는 개념검증 앱을 개발했습니다.",
      "카메라 기반 핸드 트래킹과 IMU 기반 머리 움직임을 구현하고, 다단계 제스처 상태 머신과 입력 필터로 정확도와 지연을 조정했습니다.",
      "3D 클라우드와 구형 내비게이션, 방향 제스처, 애니메이션 포인터, 손바닥 터치패드와 TV-AR 혼합 콘텐츠 경험을 프로토타이핑했습니다.",
      "이 작업은 2026년 C-Lab 사내벤처로 이어졌습니다.",
    ],
    tools: "Unity / Tizen .NET / Hand tracking / IMU",
  },
  {
    title: "TV 수어 아바타 접근성",
    period: "2024.09 - 2025.03",
    summary:
      "네이티브 TV 앱에서 3D 아바타 애니메이션을 조합해 텍스트를 수어로 변환하는 제품 지향 개념검증을 개발했습니다.",
    highlights: [
      "수어 사전의 사전 정의된 3D 아바타 애니메이션에 텍스트를 매핑했습니다.",
      "네이티브 Tizen TV 앱에 실시간 아바타 렌더링과 애니메이션 재생을 구현했습니다.",
    ],
    tools: "C / C# / Tizen NUI / 3D animation",
  },
  {
    title: "TV용 실시간 AR 아바타 마스크와 립싱크",
    period: "2022.10 - 2023.08",
    summary:
      "3D 아바타를 실시간 카메라 영상에 정렬하고 표정을 동기화했습니다. 오디오 음소를 비짐으로 변환해 TV 하드웨어에서 실시간으로 재생했습니다.",
    highlights: [
      "컴퓨터 비전 모델의 얼굴 랜드마크를 이용해 삼성 AR Emoji 아바타를 실시간 2D 카메라 영상에 정렬했습니다.",
      "제한된 TV 하드웨어에서 표정이 동기화되는 AR 얼굴 마스크 모드와 전신 아바타 모드를 구현했습니다.",
      "오디오에서 추출한 음소를 아바타 비짐으로 변환하고 TTS 발화에 맞춰 입 모양을 실시간 동기화해 90% 이상의 정확도를 달성했습니다.",
      "두 아바타 기능을 TV 소프트웨어 코드베이스에 통합했습니다.",
    ],
    tools: "Computer vision / TTS / AR Emoji / Real-time rendering",
  },
  {
    title: "시각 정보의 촉각 대체",
    period: "2022.05 - 2022.10",
    summary:
      "촉각 수트의 순차 전신 진동으로 시각 정보를 전달하고 정보 전달량을 측정했습니다.",
    highlights: [
      "순차 전신 진동을 이용해 시각 정보를 촉각으로 대체하는 방법을 연구했습니다.",
      "당시 햅틱 분야에서 발표된 연구 중 가장 높은 정보 전달량을 보고했습니다.",
    ],
    tools: "Haptics / Tactile suit / Perception study",
  },
  {
    title: "VR 모션 이펙트 자동 저작",
    period: "2018.12 - 2022.08",
    summary:
      "영상과 음향을 분석해 몰입형 4D 및 가상현실 경험을 위한 물리적, 지각적, 정서적 모션 이펙트를 생성했습니다.",
    highlights: [
      "시청각 콘텐츠의 음향과 영상을 분석해 모션 정보를 추출했습니다.",
      "몰입형 4D와 VR 경험을 위한 물리적 모션 이펙트를 자동 생성했습니다.",
      "모션 이펙트의 지각 특성을 연구하고 특정한 지각 및 정서 속성을 합성했습니다.",
    ],
    tools: "Computer vision / Signal processing / Motion platforms",
  },
];

export const educationKo = [
  {
    degree: "컴퓨터공학 박사",
    detail: "HCI, 햅틱, AR/VR",
    school: "포항공과대학교(POSTECH)",
    period: "2016.03 - 2022.08",
    grade: "GPA 4.00",
  },
  {
    degree: "컴퓨터공학 학사",
    detail: "",
    school: "포항공과대학교(POSTECH)",
    period: "2012.03 - 2016.08",
    grade: "",
  },
] as const;

export const certificationsKo = [
  { name: "AI 전문가", issuer: "삼성전자" },
  { name: "우수 리뷰어", issuer: "삼성전자" },
] as const;

export const skillGroupsKo = [
  {
    category: "AI 및 에이전트 시스템",
    skills: [
      "인공지능", "생성형 AI", "멀티 에이전트 시스템", "검색 증강 생성(RAG)",
      "도구 호출", "에이전트 메모리 및 계획", "자동 평가", "Gemini", "LangGraph", "Python",
    ],
  },
  {
    category: "공간 인터랙션",
    skills: [
      "가상현실", "증강현실", "인간-컴퓨터 상호작용", "공간 인터랙션", "인터랙션 디자인",
      "제스처 인식", "핸드 트래킹", "IMU 기반 인터랙션", "상태 머신", "Unity",
    ],
  },
  {
    category: "아바타 및 실시간 미디어",
    skills: [
      "컴퓨터 비전", "실시간 3D 렌더링", "3D 애니메이션", "아바타 시스템", "얼굴 랜드마크 추적",
      "립싱크", "음소-비짐 매핑", "음성 합성(TTS)", "접근성 미디어",
    ],
  },
  {
    category: "햅틱 및 지각",
    skills: [
      "햅틱", "진동 촉각 피드백", "모션 이펙트", "다감각 미디어", "지각 연구", "신호 처리", "모션 플랫폼",
    ],
  },
  {
    category: "제품 및 플랫폼 엔지니어링",
    skills: [
      "Tizen", "Tizen NUI", "Tizen .NET", "C", "C#", "TV 앱 개발", "소프트웨어 아키텍처",
      "제품 전략", "UX 디자인", "기술 리더십", "코드 리뷰", "프로토타이핑",
    ],
  },
] as const;

export const publicationsKo: Publication[] = [
  { title: "Generating Haptic Motion Effects for General Scenes to Improve 4D Experiences", authors: "Sangyoon Han, Jaehyeok Ahn, Seungmoon Choi", venue: "IEEE ISMAR", year: "2024", url: "https://doi.org/10.1109/ISMAR62088.2024.00019" },
  { title: "Automatic Generation of Haptic Motion Effects from Audiovisual Content", authors: "Jaejun Park, Jiwan Lee, Jaehyeok Ahn, Sangyoon Han, Gyeore Yun, Jaebong Lee, Beomsu Lim, Seungmoon Choi", venue: "IEEE World Haptics Conference", year: "2025", url: "https://www.manuscriptlink.com/society/khc/conference/whc/proceedings2" },
  { title: "Merging Camera- and Object-based Motion Effects for Improved 4D Experiences", authors: "Jaejun Park, Sangyoon Han, Seungmoon Choi", venue: "IEEE ISMAR", year: "2023", url: "https://doi.org/10.1109/ISMAR59233.2023.00120" },
  { title: "Information Transfer of Full-Body Vibrotactile Stimuli: An Initial Study with One to Three Sequential Vibrations", authors: "Jaejun Park, Junwoo Kim, Sangyoon Han, Chaeyong Park, Junseok Park, Seungmoon Choi", venue: "IEEE World Haptics Conference", year: "2023", url: "https://doi.org/10.1109/WHC56415.2023.10224391" },
  { title: "Generating Haptic Motion Effects for Multiple Articulated Bodies for Improved 4D Experiences: A Camera Space Approach", authors: "Sangyoon Han, Jaejun Park, Seungmoon Choi", venue: "ACM CHI", year: "2023", url: "https://doi.org/10.1145/3544548.3580727" },
  { title: "Motion Effects: Perceptual Space and Synthesis for Specific Perceptual Properties", authors: "Sangyoon Han, Jiwan Lee, Gyeore Yun, Sung H. Han, Seungmoon Choi", venue: "IEEE Transactions on Haptics", year: "2022", url: "https://doi.org/10.1109/TOH.2022.3196950" },
  { title: "Image-Based Texture Styling for Motion Effect Rendering", authors: "Beomsu Lim, Sangyoon Han, Seungmoon Choi", venue: "ACM VRST", year: "2021", url: "https://doi.org/10.1145/3489849.3489854" },
  { title: "Camera Space Synthesis of Motion Effects Emphasizing a Moving Object in 4D Films", authors: "Sangyoon Han, Gyeore Yun, Seungmoon Choi", venue: "IEEE VR", year: "2021", url: "https://doi.org/10.1109/VR50410.2021.00093" },
  { title: "Improving Viewing Experiences of First-Person Shooter Gameplays with Automatically Generated Motion Effects", authors: "Gyeore Yun, Hyoseung Lee, Sangyoon Han, Seungmoon Choi", venue: "ACM CHI", year: "2021", url: "https://doi.org/10.1145/3411764.3445358" },
  { title: "Automatic Transfer of Musical Mood into Virtual Environments", authors: "Sangyoon Han, Amit Bhardwaj, Seungmoon Choi", venue: "ACM VRST", year: "2018", url: "https://doi.org/10.1145/3281505.3281534" },
  { title: "4D Experiences Enabled by Automatic Synthesis of Motion and Vibrotactile Effects", authors: "Sangyoon Han, Sunung Mun, Jongman Seo, Jaebong Lee, Seungmoon Choi", venue: "ACM CHI Extended Abstracts", year: "2018", url: "https://doi.org/10.1145/3170427.3186516" },
  { title: "Gesture Interface and Vibration Feedback for Improvement of Office Environment", authors: "Sangyoon Han, Yongjae Yoo, Seungmoon Choi", venue: "Korea Computer Congress", year: "2016", url: "https://milab.hanyang.ac.kr/publications" },
];

export const patentsKo: Patent[] = [
  { title: "4D 콘텐츠 영상의 객체 움직임에 기반한 모션 이펙트 자동 생성", registration: "KR 10-2023-0049380" },
  { title: "이미지 기반 텍스처 모션의 생성 및 병합 방법과 장치", registration: "US 12,067,168 B2", url: "https://patents.google.com/patent/US12067168B2/en" },
  { title: "다감각 미디어 시스템의 자유도 변환 방법", registration: "KR 10-2022-0037252", url: "https://patents.google.com/patent/KR102806247B1/ko" },
  { title: "다감각 미디어 시스템의 자유도 변환 방법과 장치", registration: "US 11,989,356 B2", url: "https://patents.google.com/patent/US11989356B2/en" },
  { title: "사용자 또는 차량 움직임에 기반한 가상환경 생성 장치와 방법", registration: "KR 10-2017-0047498" },
];

export const honorsKo = [
  { name: "People's Choice Award", organization: "IEEE World Haptics Conference", year: "2025" },
  { name: "최우수 논문상", organization: "HCI Korea", year: "2023" },
  { name: "Program Directors' Award", organization: "Samsung Global Technology Symposium", year: "2023" },
  { name: "결선 진출, 상위 8개 팀", organization: "AsiaHaptics", year: "2018" },
  { name: "수상, 상위 2-4개 팀", organization: "무한상상 MAKERS 경진대회", year: "2018" },
  { name: "수상, 상위 3개 팀", organization: "자동차 햅틱 기술 아이디어 공모전", year: "2017" },
] as const;
