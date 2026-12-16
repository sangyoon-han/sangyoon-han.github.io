import type { Locale } from "./locale";

export type ExplainerVisualKind =
  | "pipeline"
  | "layers"
  | "map"
  | "sequence"
  | "comparison"
  | "spectrum";

export type ExplainerVisual = {
  kind: ExplainerVisualKind;
  label: string;
  nodes: Array<{ title: string; detail: string; value?: string }>;
  axes?: [string, string];
};

export type ExplainerChapter = {
  label: string;
  title: string;
  body: string;
};

export type ExplainerYield = {
  label: string;
  unit: string;
  rows: Array<{ name: string; detail: string; count: number }>;
};

export type ExplainerPage = {
  kicker: string;
  plainTitle: string;
  summary: string;
  question: string;
  answer: string;
  method: string[];
  outcome: string;
  visual: ExplainerVisual;
  chapters?: ExplainerChapter[];
  yield?: ExplainerYield;
  sourceNote?: string;
};

const projectExplainersEn: ExplainerPage[] = [
  {
    kicker: "AI product system",
    plainTitle: "AI curation that shows you why\u00a0to\u00a0watch",
    summary:
      "A system that generates visual narratives for AI TV. It picks content that fits a viewer's interests, then adds storytelling and dynamic staging so the viewer can understand it and get drawn in.",
    question: "Can a title and a synopsis convey what makes a film worth watching?",
    answer:
      "Ask for a large-scale action film and a typical recommendation screen answers with titles and synopses. A visual narrative links the same films into one story built around the viewer's interest, and edits the scenes to match it.",
    method: [
      "Read the viewer's interest from a request or from behavior such as likes",
      "Find matching scenes and facts, and write them into one story",
      "Edit the scenes, voice and subtitles that pass review into a TV screen",
    ],
    outcome:
      "The early MVP took up to 20 minutes and about KRW 2,000 per piece. The final pipeline takes about 3 minutes and KRW 500. Commercialization is under review.",
    visual: {
      kind: "pipeline",
      label: "Multi-agent production pipeline",
      nodes: [
        { title: "Plan", detail: "Topic + titles" },
        { title: "Research", detail: "Facts + scenes" },
        { title: "Produce", detail: "Script · edit · staging" },
        { title: "Review", detail: "Evidence check" },
      ],
    },
    chapters: [
      {
        label: "Agents",
        title: "Agents write, edit and stage, then check each other's work",
        body:
          "The pipeline goes beyond text: it cuts video to the story and stages the screen around it. Planning, research, production and review belong to different agents, which verify each other's work to filter out hallucinations. In one real run, the writer agent said a space station in a film was \"launched to the ground.\" The reviewer found no evidence for that in the source scene, and the line was corrected before it passed. Thirteen steps run as one pipeline, so quality holds as volume grows.",
      },
      {
        label: "Vectors",
        title: "Find scenes by meaning, match content by interest",
        body:
          "Video, images and text are split into small units of meaning and embedded as vectors, so the right scene or fact can be found quickly in a very large catalog. Behavior logs such as likes are turned into interests written in natural language, then embedded in the same way to produce personalized content.",
      },
      {
        label: "Formats",
        title: "One technology, from film to sports and art",
        body:
          "The same approach produced film curations, a match-up that compares two films scene by scene, sports briefings, issue pages and magazines, animated introductions to art collections, a virtual gallery with an AI docent, and story albums made from personal photos.",
      },
    ],
    yield: {
      label: "Pieces made for the same cost",
      unit: "",
      rows: [
        { name: "By hand", detail: "8 hours · KRW 500,000 each", count: 1 },
        { name: "Conversational AI", detail: "1 hour · KRW 50,000 each", count: 10 },
        { name: "Our pipeline", detail: "3 minutes · KRW 500 each", count: 1000 },
      ],
    },
    sourceNote: "Time and cost are the team's estimates from the final C-Lab presentation.",
  },
  {
    kicker: "Spatial interaction",
    plainTitle: "One interaction shared by glasses and a large screen",
    summary:
      "The prototype combines hand tracking, head motion and spatial UI so AR glasses and a TV can act like one connected workspace.",
    question: "How do you point, select and move through content when your input follows your head and hands?",
    answer:
      "Turn noisy sensor signals into stable interaction states, then give each gesture a visible response that works across both displays.",
    method: [
      "Track hands with the camera and head motion with the IMU",
      "Filter noise and recognize gestures with state machines",
      "Map the result to 3D navigation, pointers and a palm touchpad",
    ],
    outcome:
      "A three-person team built connected Unity and Tizen prototypes, and the work later developed into the C-Lab venture.",
    visual: {
      kind: "layers",
      label: "Cross-device interaction loop",
      nodes: [
        { title: "Sense", detail: "Hand camera + head IMU" },
        { title: "Interpret", detail: "Filter + gesture state" },
        { title: "Respond", detail: "AR pointer + TV content" },
      ],
    },
  },
  {
    kicker: "Accessible media",
    plainTitle: "Text becomes a sign-language avatar",
    summary:
      "A native TV app maps text to sign-language entries and plays the matching 3D avatar animations in sequence.",
    question: "Can signed guidance be added to a TV service without recording a new interpreter video for every sentence?",
    answer:
      "Build sentences from a reusable sign dictionary, then render the selected avatar clips directly in the application.",
    method: [
      "Break incoming text into supported sign entries",
      "Match each entry to a prepared 3D animation",
      "Sequence and render the clips in real time",
    ],
    outcome:
      "The proof of concept showed text-to-sign playback inside a native Tizen application using a real-time 3D avatar.",
    visual: {
      kind: "sequence",
      label: "Text-to-sign sequence",
      nodes: [
        { title: "Text", detail: "A short sentence" },
        { title: "Dictionary", detail: "Sign animation lookup" },
        { title: "Avatar", detail: "Ordered 3D playback" },
      ],
    },
  },
  {
    kicker: "Real-time avatar",
    plainTitle: "A face and a voice drive one 3D avatar",
    summary:
      "Camera landmarks position the avatar while audio phonemes select mouth shapes, keeping expression and speech together on constrained hardware.",
    question: "How can a 3D avatar follow a live person and speak in sync without a high-end computer?",
    answer:
      "Use lightweight signals for each job: facial landmarks for pose and expression, and phoneme-to-viseme mapping for the mouth.",
    method: [
      "Detect face landmarks in the live camera feed",
      "Align an AR face mask or full avatar to the viewer",
      "Convert speech phonemes to timed mouth shapes",
    ],
    outcome:
      "The lip-sync path achieved over 90% accuracy and both avatar modes were integrated into the TV software codebase.",
    visual: {
      kind: "comparison",
      label: "Two synchronized signal paths",
      nodes: [
        { title: "Camera", detail: "Landmarks → pose + expression" },
        { title: "Audio", detail: "Phonemes → visemes" },
        { title: "Avatar", detail: "One real-time performance", value: "> 90%" },
      ],
    },
  },
  {
    kicker: "HCI research",
    plainTitle: "Let the body feel information the eyes would normally carry",
    summary:
      "A tactile suit plays short vibration sequences across the body, turning visual symbols into patterns that can be recognized through touch.",
    question: "How much distinct information can a sequence of full-body vibrations carry?",
    answer:
      "Change the location and order of one to three vibrations, then measure which patterns people recognize and confuse.",
    method: [
      "Design spatial vibration patterns on a tactile suit",
      "Play one-, two- and three-step sequences",
      "Measure recognition and information transfer",
    ],
    outcome:
      "The study reported the highest information transfer then published in haptics and identified which pattern pairs need clearer separation.",
    visual: {
      kind: "sequence",
      label: "Sequential full-body vibration",
      nodes: [
        { title: "1 pulse", detail: "One body location" },
        { title: "2 pulses", detail: "Location + order" },
        { title: "3 pulses", detail: "Larger pattern set" },
      ],
    },
  },
  {
    kicker: "Automatic haptics",
    plainTitle: "Turn a video into motion you can feel",
    summary:
      "The research analyzes camera movement, moving objects, sound and surface texture, then turns those signals into commands for motion platforms and VR systems.",
    question: "Can physical effects be authored from the media itself instead of frame by frame?",
    answer:
      "Extract the motion source that matters in each scene, model how people perceive it, and keep the final command within the platform's limits.",
    method: [
      "Read camera, object, audio and texture cues",
      "Generate physical or perceptual motion candidates",
      "Merge and constrain the command for the target platform",
    ],
    outcome:
      "The work produced a family of tested authoring methods for 4D films, VR, games and perceptually styled motion.",
    visual: {
      kind: "layers",
      label: "Automatic motion authoring stack",
      nodes: [
        { title: "Media", detail: "Camera · object · sound · texture" },
        { title: "Perception", detail: "What movement should feel like" },
        { title: "Platform", detail: "Chair · vibration · VR" },
      ],
    },
  },
];

const publicationExplainersEn: ExplainerPage[] = [
  {
    kicker: "ISMAR 2024",
    plainTitle: "One motion pipeline for very different scenes",
    summary:
      "The system handles fast camera motion, slow camera motion and sound-driven events with separate rules, then turns each into a suitable chair command.",
    question: "How can one authoring system cover a chase, a slow pan and an explosion?",
    answer:
      "Treat them as different motion classes. Fast movement needs dynamic feedback, slow movement needs a stable viewpoint illusion, and sound events need short impulses or vibration.",
    method: ["Estimate camera motion", "Detect the scene's motion class", "Map it to a constrained platform command"],
    outcome: "User experiments found that the automatically generated effects provided compelling motion experiences.",
    visual: {
      kind: "layers",
      label: "Three scene classes, one output",
      nodes: [
        { title: "Fast camera", detail: "Dynamic movement" },
        { title: "Slow camera", detail: "Distant-view illusion" },
        { title: "Sound event", detail: "Impulse + vibration" },
        { title: "Motion chair", detail: "Constrained command" },
      ],
    },
  },
  {
    kicker: "World Haptics 2025 demo",
    plainTitle: "Audiovisual content becomes haptic motion",
    summary:
      "This hands-on demonstration presents a working system that generates haptic motion effects from the video and audio already present in media.",
    question: "Can several automatic authoring ideas run together as one usable demonstration?",
    answer:
      "Analyze audiovisual cues, translate meaningful events into motion, and send the result to a haptic output without manual frame-by-frame authoring.",
    method: ["Read video and audio", "Select a matching haptic response", "Render the generated motion"],
    outcome: "The public proceedings verify the WHC 2025 hands-on demo and its authors, but do not publish a full abstract or numerical evaluation.",
    visual: {
      kind: "pipeline",
      label: "Demo flow",
      nodes: [
        { title: "Watch", detail: "Audiovisual stream" },
        { title: "Translate", detail: "Event → haptic motion" },
        { title: "Feel", detail: "Working haptic demo" },
      ],
    },
    sourceNote: "Public proceedings metadata only; no public abstract was available on the linked page.",
  },
  {
    kicker: "ISMAR 2023",
    plainTitle: "Blend camera movement and object movement",
    summary:
      "A scene can move because the camera moves, because an object moves, or both. This work combines those two haptic motion sources into one coherent result.",
    question: "What should a motion chair do when the viewpoint and the main object move at the same time?",
    answer:
      "Generate camera-based and object-based effects separately, then merge them so neither source overwhelms the other or exceeds the platform's limits.",
    method: ["Create the camera-motion command", "Create the object-motion command", "Merge both into one feasible trajectory"],
    outcome: "The work makes mixed scenes an explicit authoring problem instead of simply adding two strong motion signals together.",
    visual: {
      kind: "comparison",
      label: "Two sources, one chair",
      nodes: [
        { title: "Camera path", detail: "How the viewpoint moves" },
        { title: "Object path", detail: "How the subject moves" },
        { title: "Merged effect", detail: "Balanced chair motion" },
      ],
    },
  },
  {
    kicker: "World Haptics 2023",
    plainTitle: "Measure how much a vibration sequence can say",
    summary:
      "The study tests one-, two- and three-step vibrations across the body and measures both recognition errors and information transfer.",
    question: "Does adding steps let a tactile suit communicate more distinct messages?",
    answer:
      "Use the order and body location of each pulse to create a larger vocabulary, then measure which patterns remain easy to tell apart.",
    method: ["Build spatial vibration sequences", "Run recognition experiments", "Estimate information transfer from confusion data"],
    outcome: "It was the first full-body vibration information-transfer estimate and reported the highest transfer then published in haptics.",
    visual: {
      kind: "sequence",
      label: "Pattern vocabulary grows with sequence length",
      nodes: [
        { title: "1 step", detail: "Location" },
        { title: "2 steps", detail: "Location + order" },
        { title: "3 steps", detail: "More distinct patterns", value: "highest then reported" },
      ],
    },
  },
  {
    kicker: "CHI 2023",
    plainTitle: "Compress a moving body into one motion signal",
    summary:
      "The method looks at the speed and visible size of many articulated body parts, combines them into a motion proxy, and drives a chair from that proxy.",
    question: "How can a chair express a dancer or fighter when every joint moves differently?",
    answer:
      "Weight the visible motion of each body part, combine the parts into one representative point, then convert that point into platform movement.",
    method: ["Track body-part motion in camera space", "Combine velocity and visual size", "Feed one proxy to the motion-cueing algorithm"],
    outcome: "User studies selected the best combination rule and found that the generated effects improved the multisensory experience.",
    visual: {
      kind: "pipeline",
      label: "Many joints become one motion proxy",
      nodes: [
        { title: "Body parts", detail: "Arms · legs · torso" },
        { title: "Motion proxy", detail: "Weighted visual velocity" },
        { title: "Chair", detail: "One coherent effect" },
      ],
    },
  },
  {
    kicker: "IEEE Transactions on Haptics 2022",
    plainTitle: "A map of how chair motion feels",
    summary:
      "People judged the similarity of many motion effects. The main perceptual map formed around two axes: smooth to rough, and regular to irregular.",
    question: "Can a designer ask for a feeling, such as rough and irregular, instead of tuning raw motion numbers?",
    answer:
      "Build a perceptual map from human ratings, then synthesize a new signal that lands near the desired point on that map.",
    method: ["Collect perceptual distance ratings", "Find the main perceptual dimensions", "Generate motion for a chosen location"],
    outcome: "The paper provides both a perceptual vocabulary and the first design methods for motion with specified perceptual properties.",
    visual: {
      kind: "map",
      label: "Perceptual authoring space",
      axes: ["smooth ↔ rough", "regular ↔ irregular"],
      nodes: [
        { title: "Target feel", detail: "Choose a point" },
        { title: "Synthesis", detail: "Find matching parameters" },
        { title: "Motion", detail: "Render the intended feel" },
      ],
    },
  },
  {
    kicker: "VRST 2021",
    plainTitle: "Make a road texture visible to a motion chair",
    summary:
      "The algorithm turns a texture image into fine, high-frequency chair motion and blends it with the larger movement caused by the camera path.",
    question: "A chair can follow a turn, but can it also make gravel feel different from a smooth road?",
    answer:
      "Read the texture's spatial frequencies, scale them with camera speed and human sensitivity, then merge them without exceeding the chair's limits.",
    method: ["Convert the texture image to a style signal", "Compensate for perceptual masking", "Merge style and camera motion"],
    outcome: "Viewers rated the styled motion higher for immersion, realism and harmony than camera motion alone.",
    visual: {
      kind: "spectrum",
      label: "Large movement plus fine texture",
      nodes: [
        { title: "Camera motion", detail: "Low-frequency movement" },
        { title: "Road texture", detail: "High-frequency detail" },
        { title: "Styled motion", detail: "Both scales together" },
      ],
    },
  },
  {
    kicker: "IEEE VR 2021",
    plainTitle: "Move the chair with the object, not its flat screen position",
    summary:
      "The method uses an object's 3D translation, rotation and visible size to estimate how strongly its movement should be felt.",
    question: "What motion should represent a flying object that turns, grows on screen and passes the viewer?",
    answer:
      "Compute a camera-space motion proxy that combines translation and rotation, scaled by how large the object appears to the viewer.",
    method: ["Read 3D position and orientation", "Build a perception-weighted motion proxy", "Choose and run a motion-cueing algorithm"],
    outcome: "A user study found the method more compelling and better for the 4D viewing experience than earlier 2D-position approaches.",
    visual: {
      kind: "pipeline",
      label: "Camera-space object motion",
      nodes: [
        { title: "3D object", detail: "Translation + rotation" },
        { title: "Visual weight", detail: "Size in the viewer's eye" },
        { title: "Motion proxy", detail: "Chair command" },
      ],
    },
  },
  {
    kicker: "CHI 2021",
    plainTitle: "Let spectators feel movement and gunfire",
    summary:
      "Computer vision estimates first-person camera motion while a learned audio detector finds gunfire. A motion chair renders both during gameplay viewing.",
    question: "Can a viewer feel more present in an FPS match without controlling the game?",
    answer:
      "Generate motion from the player's viewpoint and short recoil effects from detected gunshots, then synchronize both with the live audiovisual stream.",
    method: ["Estimate camera motion", "Detect gunfire from audio", "Render movement and recoil together"],
    outcome: "The user study found that automatically generated motion significantly improved the FPS viewing experience.",
    visual: {
      kind: "layers",
      label: "Two real-time gameplay signals",
      nodes: [
        { title: "Camera", detail: "Character movement" },
        { title: "Gunfire", detail: "Audio event → recoil" },
        { title: "Spectator", detail: "Synchronized chair motion" },
      ],
    },
  },
  {
    kicker: "VRST 2018",
    plainTitle: "Restyle a virtual world to match a song",
    summary:
      "Machine learning estimates the music's mood, finds images with a similar mood, and transfers their visual style to objects in a virtual environment.",
    question: "Can a VR world change its look automatically when the emotional tone of the music changes?",
    answer:
      "Predict mood from the song, retrieve matching visual references, and apply their style to the environment either realistically or artistically.",
    method: ["Classify the music's mood", "Retrieve mood-matched images", "Transfer their style to the virtual scene"],
    outcome: "The study transferred valence-related mood effectively, but not arousal-related mood, revealing a clear boundary of the method.",
    visual: {
      kind: "pipeline",
      label: "Cross-modal mood transfer",
      nodes: [
        { title: "Music", detail: "Mood estimate" },
        { title: "Images", detail: "Matching visual references" },
        { title: "VR world", detail: "Restyled textures", value: "valence ✓ / arousal △" },
      ],
    },
  },
  {
    kicker: "CHI Extended Abstracts 2018",
    plainTitle: "Generate chair motion and vibration from a movie",
    summary:
      "This demonstration combines two automatic authoring methods: one produces motion-platform effects and the other produces body vibration from audiovisual content.",
    question: "Can 4D content production avoid manually scripting every physical effect?",
    answer:
      "Use the movie's own visual and audio signals to generate synchronized movement and vibration, then play both beside the original media.",
    method: ["Analyze audiovisual content", "Synthesize motion and vibration", "Play the effects in sync"],
    outcome: "The demonstration showed compelling 4D experiences while greatly reducing the labor needed to author physical effects.",
    visual: {
      kind: "comparison",
      label: "Two physical output layers",
      nodes: [
        { title: "Motion", detail: "Vestibular chair movement" },
        { title: "Vibration", detail: "Body-level tactile events" },
        { title: "4D experience", detail: "Synchronized output" },
      ],
    },
  },
  {
    kicker: "Korea Computer Congress 2016",
    plainTitle: "Gesture control with vibration as feedback",
    summary:
      "The paper explores gesture input and vibration feedback as an office interaction pair: act without touching a control, then feel the system's response.",
    question: "Can office controls work when hands are away from a mouse or keyboard?",
    answer:
      "Recognize a gesture as a command and answer with a distinct vibration so the user knows the system received it.",
    method: ["Observe a gesture", "Map it to an office command", "Return a vibration cue"],
    outcome: "The linked public source verifies the paper title, authors, venue and pages, but does not expose an abstract or evaluation result.",
    visual: {
      kind: "sequence",
      label: "Closed interaction loop",
      nodes: [
        { title: "Gesture", detail: "Touch-free input" },
        { title: "Command", detail: "Office action" },
        { title: "Vibration", detail: "Private confirmation" },
      ],
    },
    sourceNote: "Bibliographic metadata only; claims beyond the title's verified scope are intentionally omitted.",
  },
];

const clabDetailKo: Pick<ExplainerPage, "chapters" | "yield" | "sourceNote"> = {
  chapters: [
    {
      label: "Agents",
      title: "서로 검증하는 에이전트가 글, 편집, 연출까지 맡습니다",
      body:
        "텍스트 생성에 그치지 않고 스토리에 맞게 영상을 편집하고 화면을 동적으로 연출합니다. 기획, 조사, 제작, 검수를 나눠 맡은 에이전트가 서로의 결과를 확인해 할루시네이션을 걸러냅니다. 실제 제작에서는 영화 속 우주정거장을 ‘지상으로 출격시킨다’고 쓴 문장을 검수 에이전트가 근거 없는 표현으로 판정했고, ‘동원한다’로 고친 뒤에야 통과시켰습니다. 이 과정을 13단계 파이프라인 하나로 엮어 품질을 지키면서 대량으로 만듭니다.",
    },
    {
      label: "Vectors",
      title: "의미로 장면을 찾고, 관심사로 콘텐츠를 맞춥니다",
      body:
        "영상, 이미지, 텍스트를 작은 의미 단위로 나눠 벡터화해, 방대한 콘텐츠에서 이야기에 맞는 장면과 정보를 빠르게 찾아 엮습니다. 좋아요 같은 행동 로그에서는 관심사를 자연어로 유추하고, 이를 다시 벡터화해 취향에 맞는 콘텐츠를 만듭니다.",
    },
    {
      label: "Formats",
      title: "같은 기술로 영화에서 스포츠와 미술까지 넓혔습니다",
      body:
        "영화 큐레이션, 두 영화를 장면으로 비교하는 무비 매치, 스포츠 브리핑과 이슈, 매거진, 움직이는 화면으로 소개하는 미술 컬렉션, AI 도슨트가 해설하는 가상 전시실, 개인 사진으로 만드는 스토리형 앨범을 만들었습니다.",
    },
  ],
  yield: {
    label: "같은 비용으로 만드는 콘텐츠",
    unit: "편",
    rows: [
      { name: "사람이 직접", detail: "한 편 8시간 · 500,000원", count: 1 },
      { name: "대화형 AI", detail: "한 편 1시간 · 50,000원", count: 10 },
      { name: "이 파이프라인", detail: "한 편 3분 · 500원", count: 1000 },
    ],
  },
  sourceNote: "시간과 비용은 C-Lab 최종 발표 자료의 팀 추정치입니다.",
};

const projectExplainersKo: ExplainerPage[] = projectExplainersEn.map((item, index) => ({
  ...item,
  ...(index === 0 ? clabDetailKo : {}),
  kicker: ["AI 제품 시스템", "공간 인터랙션", "접근성 미디어", "실시간 아바타", "HCI 연구", "햅틱 자동 저작"][index],
  plainTitle: [
    "볼 이유를 이야기로 보여주는 AI\u00a0큐레이션",
    "글래스와 대형 화면을 하나의 공간처럼 연결하기",
    "텍스트를 수어 아바타로 바꾸기",
    "얼굴과 목소리로 하나의 3D 아바타 구동하기",
    "눈으로 보던 정보를 몸으로 느끼게 하기",
    "영상을 느낄 수 있는 움직임으로 바꾸기",
  ][index],
  summary: [
    "AI TV를 위한 비주얼 내러티브 생성 솔루션입니다. 관심에 맞는 콘텐츠를 골라 스토리텔링과 동적인 화면 연출을 더해, 사용자의 이해와 몰입을 돕습니다.",
    "핸드 트래킹, 머리 움직임과 공간 UI를 결합해 AR 글래스와 TV가 하나의 연결된 작업 공간처럼 동작합니다.",
    "네이티브 TV 앱이 텍스트를 수어 사전과 연결하고 해당 3D 아바타 애니메이션을 순서대로 재생합니다.",
    "카메라 랜드마크로 아바타를 맞추고 음성의 음소로 입 모양을 선택해 제한된 하드웨어에서도 표정과 발화를 동기화합니다.",
    "촉각 수트가 전신에 짧은 진동 순서를 재생해 시각 기호를 촉각으로 구분할 수 있는 패턴으로 바꿉니다.",
    "카메라, 객체, 소리와 표면 질감을 분석해 모션 플랫폼과 VR에서 재생할 움직임 명령으로 바꿉니다.",
  ][index],
  question: [
    "제목과 줄거리만으로 작품의 매력을 전할 수 있을까요?",
    "머리와 손이 입력 장치가 될 때 콘텐츠를 어떻게 가리키고 선택하며 이동할까요?",
    "문장마다 통역 영상을 새로 촬영하지 않고 TV 서비스에 수어 안내를 넣을 수 있을까요?",
    "고성능 PC 없이 3D 아바타가 실시간 사람을 따라 하고 말하게 만들 수 있을까요?",
    "연속된 전신 진동은 얼마나 많은 서로 다른 정보를 전달할 수 있을까요?",
    "물리 효과를 장면마다 수동으로 만드는 대신 미디어 자체에서 자동 생성할 수 있을까요?",
  ][index],
  answer: [
    "‘스케일 큰 액션 영화 추천해 줘’라는 요청에 기존 추천 화면은 제목과 줄거리로 답합니다. 비주얼 내러티브는 같은 영화들을 관심사에 맞는 이야기 하나로 엮고, 그 이야기에 맞춰 장면을 편집해 보여줍니다.",
    "불안정한 센서 신호를 안정된 상태로 바꾸고, 두 화면에서 같은 의미를 갖는 시각 피드백을 제공합니다.",
    "재사용 가능한 수어 사전에서 문장을 조합하고 선택한 아바타 클립을 앱에서 바로 렌더링합니다.",
    "얼굴 랜드마크는 자세와 표정을, 음소-비짐 매핑은 입 모양을 담당하게 해 신호를 가볍게 유지합니다.",
    "한 번에서 세 번까지 진동의 위치와 순서를 바꾸고 어떤 패턴을 잘 구분하거나 혼동하는지 측정합니다.",
    "장면에서 중요한 움직임 신호를 추출하고 사람이 느끼는 방식을 모델링한 뒤 장치 한계 안에서 재생합니다.",
  ][index],
  method: [
    ["요청이나 좋아요 같은 행동에서 관심사를 읽습니다", "의미가 맞는 장면과 정보를 찾아 이야기로 엮습니다", "검수를 통과한 장면, 음성, 자막을 TV 화면으로 연출합니다"],
    ["카메라로 손을, IMU로 머리 움직임을 읽습니다", "필터와 상태 머신으로 제스처를 구분합니다", "3D 내비게이션과 포인터에 연결합니다"],
    ["텍스트를 지원되는 수어 단위로 나눕니다", "각 단위를 3D 애니메이션과 연결합니다", "클립을 순서대로 실시간 재생합니다"],
    ["실시간 영상에서 얼굴 랜드마크를 찾습니다", "AR 마스크 또는 전신 아바타를 정렬합니다", "음소를 시간에 맞는 입 모양으로 바꿉니다"],
    ["촉각 수트에 공간 진동 패턴을 설계합니다", "1·2·3단계 순서를 재생합니다", "인식률과 정보 전달량을 측정합니다"],
    ["카메라, 객체, 소리와 질감 단서를 읽습니다", "물리 또는 지각 모션 후보를 만듭니다", "대상 플랫폼에 맞게 병합하고 제한합니다"],
  ][index],
  outcome: [
    "초기 MVP에서 20분 이내, 약 2,000원이던 한 편의 제작을 약 3분, 약 500원으로 줄였습니다. 현재 상용화를 검토하고 있습니다.",
    "3인 팀이 Unity와 Tizen으로 연결형 프로토타입을 만들었고, 이후 C-Lab 사내벤처로 이어졌습니다.",
    "네이티브 Tizen 앱 안에서 실시간 3D 아바타로 텍스트-수어 재생이 가능함을 확인했습니다.",
    "립싱크 경로는 90% 이상의 정확도를 달성했고 두 아바타 모드를 TV 소프트웨어에 통합했습니다.",
    "당시 햅틱 분야에서 발표된 연구 중 가장 높은 정보 전달량을 보고하고 혼동하기 쉬운 패턴 쌍을 찾았습니다.",
    "4D 영화, VR, 게임과 지각 스타일 모션을 위한 여러 자동 저작 방법을 만들고 사용자 실험으로 검증했습니다.",
  ][index],
}));

const publicationExplainersKo: ExplainerPage[] = publicationExplainersEn.map((item, index) => ({
  ...item,
  plainTitle: [
    "서로 다른 장면을 하나의 모션 파이프라인으로 다루기",
    "시청각 콘텐츠를 햅틱 모션으로 바꾸기",
    "카메라 움직임과 객체 움직임을 함께 표현하기",
    "진동 순서가 전달할 수 있는 정보량 측정하기",
    "움직이는 전신을 하나의 모션 신호로 압축하기",
    "의자가 주는 움직임의 느낌을 지도로 만들기",
    "도로 질감을 모션 의자가 느끼게 하기",
    "화면 좌표가 아닌 3D 객체 움직임으로 의자 구동하기",
    "관전자가 이동과 총격을 몸으로 느끼게 하기",
    "음악 분위기에 맞춰 가상 세계 바꾸기",
    "영화에서 의자 모션과 진동을 자동 생성하기",
    "제스처 입력에 진동으로 응답하기",
  ][index],
  summary: [
    "빠른 카메라 이동, 느린 카메라 이동, 소리 이벤트를 서로 다른 규칙으로 처리한 뒤 알맞은 의자 명령으로 바꿉니다.",
    "미디어에 이미 들어 있는 영상과 소리에서 햅틱 모션을 자동 생성하는 실제 동작 시스템을 선보인 데모입니다.",
    "장면은 카메라가 움직일 수도 있고 객체가 움직일 수도 있습니다. 두 햅틱 신호를 하나의 결과로 합칩니다.",
    "전신의 1·2·3단계 진동을 실험해 인식 오류와 실제 정보 전달량을 함께 측정합니다.",
    "여러 관절의 속도와 화면상 크기를 하나의 모션 프록시로 모아 의자 움직임으로 바꿉니다.",
    "사람들이 여러 모션 효과의 유사성을 평가한 결과, 부드러움-거침과 규칙-불규칙의 두 축이 나타났습니다.",
    "질감 이미지를 세밀한 고주파 의자 모션으로 바꾸고 카메라 경로의 큰 움직임과 합칩니다.",
    "객체의 3D 이동, 회전과 화면상 크기를 이용해 그 움직임을 얼마나 강하게 느껴야 하는지 계산합니다.",
    "컴퓨터 비전으로 1인칭 카메라 이동을 찾고 학습된 오디오 검출기로 총격을 찾아 모션 의자에서 함께 재생합니다.",
    "머신러닝으로 음악 분위기를 추정하고 비슷한 분위기의 이미지를 찾아 가상환경 객체의 스타일을 바꿉니다.",
    "시청각 콘텐츠에서 모션 플랫폼 효과와 전신 진동을 자동 생성하는 두 방법을 한 데모로 보여줍니다.",
    "제스처를 사무 환경의 명령으로 쓰고, 시스템이 명령을 받았다는 사실을 진동으로 알려주는 인터랙션을 다룹니다.",
  ][index],
  question: [
    "추격 장면, 느린 팬과 폭발을 하나의 자동 저작 시스템이 어떻게 다룰까요?",
    "여러 자동 저작 방법을 하나의 실제 데모로 함께 실행할 수 있을까요?",
    "시점과 주요 객체가 동시에 움직일 때 모션 의자는 무엇을 따라야 할까요?",
    "단계를 늘리면 촉각 수트가 더 많은 메시지를 구분해 전달할 수 있을까요?",
    "모든 관절이 다르게 움직이는 사람을 의자 하나로 어떻게 표현할까요?",
    "원시 모션 수치 대신 '거칠고 불규칙한 느낌'처럼 요청할 수 있을까요?",
    "의자가 회전뿐 아니라 자갈길과 매끈한 길의 차이도 표현할 수 있을까요?",
    "회전하며 가까워지는 비행 물체를 어떤 의자 모션으로 표현해야 할까요?",
    "게임을 직접 조작하지 않는 관전자도 FPS 경기 안에 더 들어간 느낌을 받을 수 있을까요?",
    "음악의 정서가 바뀔 때 VR 세계의 모습도 자동으로 바뀔 수 있을까요?",
    "4D 콘텐츠의 물리 효과를 장면마다 수동으로 작성하지 않을 수 있을까요?",
    "마우스나 키보드에서 손이 떨어진 상황에도 사무 기기를 제어할 수 있을까요?",
  ][index],
  answer: [
    "세 가지 모션 종류로 나눕니다. 빠른 이동, 느린 이동, 소리 이벤트에는 각각 다른 움직임 규칙을 적용합니다.",
    "시청각 단서를 분석하고 중요한 이벤트를 햅틱 모션으로 바꿔 수동 프레임 작업 없이 출력 장치로 보냅니다.",
    "카메라 기반 효과와 객체 기반 효과를 따로 만든 뒤 어느 하나가 압도하거나 장치 한계를 넘지 않도록 합칩니다.",
    "각 진동의 위치와 순서로 더 큰 어휘를 만들고 실제로 잘 구분되는 패턴을 측정합니다.",
    "각 신체 부위의 보이는 움직임에 가중치를 주고 하나의 대표 지점으로 합친 뒤 플랫폼을 움직입니다.",
    "사람의 평가로 지각 지도를 만들고 원하는 위치에 맞는 새 모션 신호를 합성합니다.",
    "질감의 공간 주파수를 읽고 카메라 속도와 사람의 민감도에 맞춰 장치 한계 안에서 합칩니다.",
    "객체의 이동과 회전을 화면에서 차지하는 크기로 보정해 카메라 공간의 모션 프록시를 만듭니다.",
    "플레이어 시점의 이동과 총격 반동을 각각 생성해 실시간 시청각 스트림에 맞춰 재생합니다.",
    "음악의 분위기를 예측하고 비슷한 시각 자료를 찾은 뒤 그 스타일을 환경에 적용합니다.",
    "영화의 영상과 소리에서 움직임과 진동을 만들고 원본 미디어와 시간에 맞춰 재생합니다.",
    "제스처를 명령으로 인식하고 서로 다른 진동으로 시스템의 응답을 확인하게 합니다.",
  ][index],
  outcome: [
    "사용자 실험에서 자동 생성한 효과가 설득력 있는 모션 경험을 제공한 것으로 나타났습니다.",
    "공개 프로시딩은 WHC 2025 데모와 저자를 확인해 주지만 전체 초록이나 정량 평가 결과는 제공하지 않습니다.",
    "두 강한 모션을 단순히 더하지 않고 혼합 장면 자체를 별도의 자동 저작 문제로 다뤘습니다.",
    "전신 진동 정보량을 처음 추정했고 당시 햅틱 분야에서 가장 높은 정보 전달량을 보고했습니다.",
    "사용자 실험으로 최적 조합을 고르고 생성 모션이 다감각 경험을 향상함을 확인했습니다.",
    "모션을 설명하는 지각 어휘와 원하는 지각 특성의 모션을 만드는 첫 설계 방법을 함께 제시했습니다.",
    "카메라 모션만 사용했을 때보다 몰입감, 사실감과 조화가 높게 평가됐습니다.",
    "이전 2D 화면 좌표 방식보다 더 설득력 있고 4D 시청 경험을 잘 높였다는 사용자 평가를 받았습니다.",
    "사용자 실험에서 자동 생성 모션이 FPS 시청 경험을 유의미하게 높였습니다.",
    "정서의 긍정-부정 정도는 잘 전달했지만 각성도는 잘 전달하지 못해 방법의 한계도 확인했습니다.",
    "수동 제작량을 크게 줄이면서도 설득력 있는 4D 경험을 제공할 수 있음을 데모로 보였습니다.",
    "연결된 공개 자료에는 논문 제목, 저자, 학회와 페이지만 있으며 초록이나 평가 결과는 공개되지 않았습니다.",
  ][index],
}));

export function getProjectExplainer(index: number, locale: Locale) {
  const collection = locale === "ko" ? projectExplainersKo : projectExplainersEn;
  return collection[index] ?? collection[0];
}

export function getPublicationExplainer(index: number, locale: Locale) {
  const collection = locale === "ko" ? publicationExplainersKo : publicationExplainersEn;
  return collection[index] ?? collection[0];
}

export const publicationExplainerCount = publicationExplainersEn.length;
