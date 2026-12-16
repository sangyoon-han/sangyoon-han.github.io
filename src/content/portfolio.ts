export const profile = {
  name: "Sangyoon Han",
  nameKorean: "한상윤",
  role: "R&D Software Engineer",
  company: "Samsung Electronics",
  location: "Seoul, Korea",
  headline: "Engineering for immersion.",
  introduction:
    "I have a PhD in Computer Science and work across AI, AR/VR and HCI, turning research in spatial interaction, avatars and haptics into product prototypes and integrated systems.",
  email: "sy1201.han@samsung.com",
  linkedin: "https://www.linkedin.com/in/sangyoonhan/",
} as const;

export type ExperienceItem = {
  organization: string;
  role: string;
  period: string;
  summary: string;
  topics: string;
};

export const experience: ExperienceItem[] = [
  {
    organization: "Samsung Electronics",
    role: "Software Engineer",
    period: "2022.10 - Present",
    summary:
      "Product R&D across AI systems, spatial interaction, real-time avatars and accessible media, from prototype design through integration.",
    topics: "AI / AR & VR / HCI",
  },
  {
    organization: "POSTECH",
    role: "Research & Teaching Assistant",
    period: "2017.03 - 2022.06",
    summary:
      "Research and teaching in haptics and immersive media. Supported Object-Oriented Programming, Advanced Haptics and undergraduate research, including student mentorship.",
    topics: "HCI / Haptics / AR & VR",
  },
  {
    organization: "I3B",
    role: "Creative Engineer",
    period: "2018.02 - 2018.06",
    summary:
      "Implemented a touch-based interactive system using a beam projector.",
    topics: "Interactive systems",
  },
  {
    organization: "EN Group Co.",
    role: "Technical Designer",
    period: "2017.03 - 2018.02",
    summary:
      "Worked on an art and technology collaboration project spanning technical prototyping and interaction design.",
    topics: "Art / Technology / Prototyping",
  },
  {
    organization: "SK hynix",
    role: "Summer Intern",
    period: "2015.07 - 2015.08",
    summary: "Developed an SSD Flash Translation Layer simulator.",
    topics: "Storage systems",
  },
];

export type ProjectItem = {
  title: string;
  period: string;
  summary: string;
  highlights: string[];
  tools: string;
};

export const projectSceneTitles = [
  "AI CURATION",
  "AR GLASSES",
  "SIGN AVATAR",
  "AR AVATAR",
  "TACTILE VISION",
  "MOTION EFFECTS",
] as const;

export const projects: ProjectItem[] = [
  {
    title: "Technical Lead, C-Lab Internal Venture",
    period: "2026.01 - Present",
    summary:
      "Co-founded an AI curation venture for TV and led product strategy, UX, architecture and MVP delivery. Its multi-agent pipeline turns films, sports and art into visual narratives for TV in about 3 minutes each.",
    highlights: [
      "Co-founded the internal venture with executive sponsorship after a year-long SW Challenge project.",
      "Led product strategy, UX design, technical architecture and end-to-end MVP development for TV visual narratives across film, sports and art.",
      "Built sequential and parallel agent workflows for research, selection, narrative planning, scriptwriting, visual composition, voiceover, subtitles and automated evaluation.",
      "Combined RAG, tool calling, memory, planning and iterative QA in a 13-step pipeline where agents verify each other's output and remove unsupported claims before publication.",
      "Embedded video, images and text as small units of meaning to find scenes and facts for a story, and turned behavior logs into natural-language interests for personalized content.",
      "Integrated first-party and OTT data with autoplay, interactive navigation and contextual calls to action in the TV experience.",
      "Extended the same technology to film curation and match-ups, sports briefings and magazines, art collection introductions, an AI docent gallery and story albums.",
      "Reduced generation from up to 20 minutes and about KRW 2,000 per piece in the early MVP to about 3 minutes and KRW 500. Commercialization is under review.",
    ],
    tools: "Gemini / LangGraph / Vector search / Python / Tizen",
  },
  {
    title: "SW Challenge: AR/AI Glass and TV Interaction",
    period: "2025.03 - 2026.01",
    summary:
      "Led interaction design and development in a three-person team. Built real-time TV and glasses prototypes with hand tracking, head movement and spatial interfaces.",
    highlights: [
      "Selected for a year-long internal software challenge focused on AR/AI glasses and TV.",
      "Built connected proof-of-concept applications for AR glasses and Tizen TVs with Unity and Tizen .NET.",
      "Implemented camera-based hand tracking and IMU-based head movement, including multi-step gesture state machines and input filtering for accurate, low-latency interaction.",
      "Prototyped 3D cloud and spherical navigation, gesture direction controls, animated pointers, a palm touchpad and hybrid TV-AR content experiences.",
      "The work developed into the 2026 C-Lab internal venture.",
    ],
    tools: "Unity / Tizen .NET / Hand tracking / IMU",
  },
  {
    title: "Sign Language Avatar Accessibility for TV",
    period: "2024.09 - 2025.03",
    summary:
      "Built a product-focused proof of concept that converts text into sign language by sequencing 3D avatar animations inside a native TV application.",
    highlights: [
      "Mapped text to predefined 3D avatar animations from a sign language dictionary.",
      "Implemented real-time avatar rendering and animation playback inside a native Tizen TV application.",
    ],
    tools: "C / C# / Tizen NUI / 3D animation",
  },
  {
    title: "Real-Time AR Avatar Mask and Lip Sync for TV",
    period: "2022.10 - 2023.08",
    summary:
      "Aligned 3D avatars with live camera footage, synchronized expressions and converted audio phonemes into visemes for real-time playback on TV hardware.",
    highlights: [
      "Aligned Samsung AR Emoji avatars with live 2D camera footage using facial landmarks from computer vision models.",
      "Implemented an AR face-mask mode and a full-avatar mode with synchronized facial expressions on resource-constrained TV hardware.",
      "Converted audio-derived phonemes into avatar visemes and synchronized mouth movement with TTS speech in real time, achieving over 90% accuracy.",
      "Integrated both avatar features into the TV software codebase.",
    ],
    tools: "Computer vision / TTS / AR Emoji / Real-time rendering",
  },
  {
    title: "Tactile Substitution of Visual Information",
    period: "2022.05 - 2022.10",
    summary:
      "Designed sequential full-body vibrotactile patterns to convey visual information through a tactile suit and measured their information transfer.",
    highlights: [
      "Investigated tactile substitution of visual information with sequential full-body vibrations.",
      "The study reported the highest information transfer then published in the haptics field.",
    ],
    tools: "Haptics / Tactile suit / Perception study",
  },
  {
    title: "Automatic Authoring of Motion Effects for VR",
    period: "2018.12 - 2022.08",
    summary:
      "Analyzed audiovisual content to generate physical, perceptual and affective motion effects for immersive 4D and virtual reality experiences.",
    highlights: [
      "Extracted motion information by analyzing sound and images in audiovisual content.",
      "Generated physical motion effects automatically for immersive 4D and VR experiences.",
      "Studied how motion effects are perceived to synthesize specific perceptual and affective properties.",
    ],
    tools: "Computer vision / Signal processing / Motion platforms",
  },
];

export const education = [
  {
    degree: "PhD, Computer Science",
    detail: "HCI, Haptics, AR/VR",
    school: "POSTECH",
    period: "2016.03 - 2022.08",
    grade: "GPA 4.00",
  },
  {
    degree: "BS, Computer Science",
    detail: "",
    school: "POSTECH",
    period: "2012.03 - 2016.08",
    grade: "",
  },
] as const;

export const certifications = [
  {
    name: "AI Specialist",
    issuer: "Samsung Electronics",
  },
  {
    name: "Best Reviewer",
    issuer: "Samsung Electronics",
  },
] as const;

export const skillGroups = [
  {
    category: "AI & agent systems",
    skills: [
      "Artificial intelligence",
      "Generative AI",
      "Multi-agent systems",
      "Retrieval-Augmented Generation (RAG)",
      "Tool calling",
      "Agent memory & planning",
      "Automated evaluation",
      "Gemini",
      "LangGraph",
      "Python",
    ],
  },
  {
    category: "Spatial interaction",
    skills: [
      "Virtual reality",
      "Augmented reality",
      "Human-Computer Interaction",
      "Spatial interaction",
      "Interaction design",
      "Gesture recognition",
      "Hand tracking",
      "IMU-based interaction",
      "State machines",
      "Unity",
    ],
  },
  {
    category: "Avatars & real-time media",
    skills: [
      "Computer vision",
      "Real-time 3D rendering",
      "3D animation",
      "Avatar systems",
      "Facial landmark tracking",
      "Lip sync",
      "Phoneme-to-viseme mapping",
      "Text-to-Speech",
      "Accessible media",
    ],
  },
  {
    category: "Haptics & perception",
    skills: [
      "Haptics",
      "Vibrotactile feedback",
      "Motion effects",
      "Multisensory media",
      "Perception research",
      "Signal processing",
      "Motion platforms",
    ],
  },
  {
    category: "Product & platform engineering",
    skills: [
      "Tizen",
      "Tizen NUI",
      "Tizen .NET",
      "C",
      "C#",
      "TV application development",
      "Software architecture",
      "Product strategy",
      "UX design",
      "Technical leadership",
      "Code review",
      "Prototyping",
    ],
  },
] as const;

export const skills = skillGroups.flatMap((group) => group.skills);

export type Publication = {
  title: string;
  authors: string;
  venue: string;
  year: string;
  url: string;
};

export const publicationSceneTitles = [
  "SCENE MOTION",
  "AUTO HAPTICS",
  "MERGED MOTION",
  "TACTILE INFO",
  "BODY PROXY",
  "MOTION MAP",
  "TEXTURE RIDE",
  "OBJECT MOTION",
  "FPS MOTION",
  "MUSICAL MOOD",
  "4D SYNTHESIS",
  "GESTURE OFFICE",
] as const;

export const publications: Publication[] = [
  {
    title: "Generating Haptic Motion Effects for General Scenes to Improve 4D Experiences",
    authors: "Sangyoon Han, Jaehyeok Ahn, Seungmoon Choi",
    venue: "IEEE ISMAR",
    year: "2024",
    url: "https://doi.org/10.1109/ISMAR62088.2024.00019",
  },
  {
    title: "Automatic Generation of Haptic Motion Effects from Audiovisual Content",
    authors: "Jaejun Park, Jiwan Lee, Jaehyeok Ahn, Sangyoon Han, Gyeore Yun, Jaebong Lee, Beomsu Lim, Seungmoon Choi",
    venue: "IEEE World Haptics Conference",
    year: "2025",
    url: "https://www.manuscriptlink.com/society/khc/conference/whc/proceedings2",
  },
  {
    title: "Merging Camera- and Object-based Motion Effects for Improved 4D Experiences",
    authors: "Jaejun Park, Sangyoon Han, Seungmoon Choi",
    venue: "IEEE ISMAR",
    year: "2023",
    url: "https://doi.org/10.1109/ISMAR59233.2023.00120",
  },
  {
    title: "Information Transfer of Full-Body Vibrotactile Stimuli: An Initial Study with One to Three Sequential Vibrations",
    authors: "Jaejun Park, Junwoo Kim, Sangyoon Han, Chaeyong Park, Junseok Park, Seungmoon Choi",
    venue: "IEEE World Haptics Conference",
    year: "2023",
    url: "https://doi.org/10.1109/WHC56415.2023.10224391",
  },
  {
    title: "Generating Haptic Motion Effects for Multiple Articulated Bodies for Improved 4D Experiences: A Camera Space Approach",
    authors: "Sangyoon Han, Jaejun Park, Seungmoon Choi",
    venue: "ACM CHI",
    year: "2023",
    url: "https://doi.org/10.1145/3544548.3580727",
  },
  {
    title: "Motion Effects: Perceptual Space and Synthesis for Specific Perceptual Properties",
    authors: "Sangyoon Han, Jiwan Lee, Gyeore Yun, Sung H. Han, Seungmoon Choi",
    venue: "IEEE Transactions on Haptics",
    year: "2022",
    url: "https://doi.org/10.1109/TOH.2022.3196950",
  },
  {
    title: "Image-Based Texture Styling for Motion Effect Rendering",
    authors: "Beomsu Lim, Sangyoon Han, Seungmoon Choi",
    venue: "ACM VRST",
    year: "2021",
    url: "https://doi.org/10.1145/3489849.3489854",
  },
  {
    title: "Camera Space Synthesis of Motion Effects Emphasizing a Moving Object in 4D Films",
    authors: "Sangyoon Han, Gyeore Yun, Seungmoon Choi",
    venue: "IEEE VR",
    year: "2021",
    url: "https://doi.org/10.1109/VR50410.2021.00093",
  },
  {
    title: "Improving Viewing Experiences of First-Person Shooter Gameplays with Automatically Generated Motion Effects",
    authors: "Gyeore Yun, Hyoseung Lee, Sangyoon Han, Seungmoon Choi",
    venue: "ACM CHI",
    year: "2021",
    url: "https://doi.org/10.1145/3411764.3445358",
  },
  {
    title: "Automatic Transfer of Musical Mood into Virtual Environments",
    authors: "Sangyoon Han, Amit Bhardwaj, Seungmoon Choi",
    venue: "ACM VRST",
    year: "2018",
    url: "https://doi.org/10.1145/3281505.3281534",
  },
  {
    title: "4D Experiences Enabled by Automatic Synthesis of Motion and Vibrotactile Effects",
    authors: "Sangyoon Han, Sunung Mun, Jongman Seo, Jaebong Lee, Seungmoon Choi",
    venue: "ACM CHI Extended Abstracts",
    year: "2018",
    url: "https://doi.org/10.1145/3170427.3186516",
  },
  {
    title: "Gesture Interface and Vibration Feedback for Improvement of Office Environment",
    authors: "Sangyoon Han, Yongjae Yoo, Seungmoon Choi",
    venue: "Korea Computer Congress",
    year: "2016",
    url: "https://milab.hanyang.ac.kr/publications",
  },
];

export type Patent = {
  title: string;
  registration: string;
  url?: string;
};

export const patents: Patent[] = [
  {
    title: "Automatic generation of motion effects based on object motion in video for 4D content",
    registration: "KR 10-2023-0049380",
  },
  {
    title: "Method and apparatus for generating and merging image-based texture motion",
    registration: "US 12,067,168 B2",
    url: "https://patents.google.com/patent/US12067168B2/en",
  },
  {
    title: "Method for transforming degrees of freedom in a multisensory media system",
    registration: "KR 10-2022-0037252",
    url: "https://patents.google.com/patent/KR102806247B1/ko",
  },
  {
    title: "Method and device for transforming degrees of freedom in a multisensory media system",
    registration: "US 11,989,356 B2",
    url: "https://patents.google.com/patent/US11989356B2/en",
  },
  {
    title: "Device and method for generating a virtual environment based on user or vehicle motion",
    registration: "KR 10-2017-0047498",
  },
];

export const honors = [
  {
    name: "People's Choice Award",
    organization: "IEEE World Haptics Conference",
    year: "2025",
  },
  {
    name: "Best Paper Award",
    organization: "HCI Korea",
    year: "2023",
  },
  {
    name: "Program Directors' Award",
    organization: "Samsung Global Technology Symposium",
    year: "2023",
  },
  {
    name: "Finalist, Top 8 Teams",
    organization: "AsiaHaptics",
    year: "2018",
  },
  {
    name: "Prize, Top 2-4 Teams",
    organization: "Infinite Imagination MAKERS Contest",
    year: "2018",
  },
  {
    name: "Prize, Top 3 Teams",
    organization: "Automobile Haptic Technology Idea Contest",
    year: "2017",
  },
] as const;
