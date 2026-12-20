export interface NavSection {
  id: string;
  number: string;
  navLabel: string;
  title: string;
  subtitle: string;
}

export interface SkillCategory {
  id: string;
  category: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  tech: string;
  color: string;
  image: string;
  overview: string;
  features: string[];
  github: string;
  demo: string;
  featured?: boolean;
}

export interface EducationItem {
  id: string;
  label: string;
  title: string;
  institutions?: string[];
  period?: string;
  isCurrent?: boolean;
  details: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  kind: "Certification" | "Skill Badge" | "Course Certificate";
  year?: string;
  image?: string;
  suggestedFile: string;
  credentialId?: string;
  credentialUrl?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organizers: string;
  recognition: string;
  year: string;
  description: string;
  image?: string;
}

export const profileInfo = {
  brand: "SHARUN.",
  name: "Sharun S",
  heroHeading: "Hi, I'm Sharun.",
  role: "Full-Stack Developer & AI Enthusiast",
  heroDescription:
    "I build modern web applications and intelligent digital experiences by combining full-stack engineering with AI-powered technologies.",
  location: "Arakkonam, Tamil Nadu, India",
  email: "sharuns184@gmail.com",
  phoneDisplay: "+91 94458 01973",
  phoneHref: "tel:+919445801973",
  github: "https://github.com/sharun1711",
  linkedin: "https://www.linkedin.com/in/sharun-s-54988a382/",
  portraitSrc: "/images/profile.png",
};

export const navSections: NavSection[] = [
  {
    id: "home",
    number: "01",
    navLabel: "Home",
    title: profileInfo.heroHeading,
    subtitle: profileInfo.role,
  },
  {
    id: "about",
    number: "02",
    navLabel: "About",
    title: "About Me",
    subtitle: "Computer Science Engineering student & aspiring Full-Stack Developer",
  },
  {
    id: "skills",
    number: "03",
    navLabel: "Skills",
    title: "Skills & Technologies",
    subtitle: "Tools and technologies I work with across the stack",
  },
  {
    id: "projects",
    number: "04",
    navLabel: "Projects",
    title: "Selected Projects",
    subtitle: "Hands-on applications combining software engineering and AI",
  },
  {
    id: "education",
    number: "05",
    navLabel: "Education",
    title: "Education",
    subtitle: "Academic foundation in Computer Science Engineering",
  },
  {
    id: "certifications",
    number: "06",
    navLabel: "Certifications",
    title: "Certifications",
    subtitle: "Verified courses, skill badges, and foundational credentials",
  },
  {
    id: "achievements",
    number: "07",
    navLabel: "Achievements",
    title: "Achievements",
    subtitle: "Hackathons and technical participation",
  },
  {
    id: "contact",
    number: "08",
    navLabel: "Contact",
    title: "Let's Build Something Meaningful.",
    subtitle:
      "I'm open to software development internships, technical collaboration, developer communities and opportunities to build useful technology.",
  },
];

export const aboutParagraphs: string[] = [
  "I'm Sharun, a Computer Science Engineering student and aspiring Full-Stack Developer passionate about building practical software applications and exploring Artificial Intelligence.",
  "I enjoy transforming ideas into real-world applications, developing user-friendly interfaces, building reliable backend systems and integrating AI-powered capabilities.",
  "My interests include Full-Stack Development, Generative AI, Cloud Computing and modern software engineering.",
  "Through hands-on projects, technical learning and hackathon participation, I'm continuously expanding my skills and exploring new technologies.",
  "I'm always interested in meaningful engineering challenges, developer communities and opportunities to build impactful technology.",
];

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    category: "FRONTEND",
    items: [
      "React",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Responsive Web Development",
    ],
  },
  {
    id: "backend",
    category: "BACKEND",
    items: ["Java", "Spring Boot", "Python", "REST API Development"],
  },
  {
    id: "database",
    category: "DATABASE",
    items: ["PostgreSQL"],
  },
  {
    id: "ai",
    category: "AI AND GENERATIVE AI",
    items: [
      "Google Gemini",
      "Groq",
      "Generative AI",
      "Agentic AI",
      "AI Integration",
    ],
  },
  {
    id: "cloud",
    category: "CLOUD AND DEVELOPMENT",
    items: ["Render", "Google Cloud", "Git", "GitHub"],
  },
];

export const projects: ProjectItem[] = [
  {
    id: "exammate-ai",
    name: "ExamMate AI",
    category: "AI-Powered Learning Platform",
    tech: "React · Vite · Java · Spring Boot · PostgreSQL · Google Gemini · Groq",
    color: "#dce7e8",
    image: "/projects/exammate.png",
    overview:
      "An AI-powered examination preparation platform designed to help students work with question papers and generate structured, exam-oriented answers.",
    features: [
      "Upload PDF question papers and extract structured question-paper content",
      "Generate AI-powered, exam-oriented answers with Google Gemini and Groq",
      "Automatic AI provider fallback on rate-limit or quota errors",
      "User authentication via Google Sign-In and email/password accounts",
      "PostgreSQL-backed application data with production deployment on Render",
    ],
    github: "",
    demo: "https://exammate-frontend.onrender.com",
    featured: true,
  },
  {
    id: "jarvis-ai",
    name: "Jarvis AI",
    category: "Intelligent AI Assistant",
    tech: "Python · AI · FastAPI",
    color: "#e7e1d8",
    image: "/projects/jarvis.png",
    overview:
      "An AI assistant project focused on answering user questions and exploring intelligent application and website interactions.",
    features: [
      "Natural-language question answering powered by Python and AI workflows",
      "FastAPI backend service structure for responsive prompt handling",
      "Exploring intelligent application and website interaction patterns",
    ],
    github: "",
    demo: "",
  },
  {
    id: "livekit-agent",
    name: "LiveKit Agent",
    category: "Real-Time Voice AI",
    tech: "Python · LiveKit · Google RealtimeModel",
    color: "#e5e0ec",
    image: "/projects/livekit.png",
    overview:
      "A project exploring real-time voice-based AI interaction and conversational agent experiences.",
    features: [
      "Real-time WebRTC room sessions using LiveKit AgentServer and AgentSession",
      "Low-latency conversational audio via Google RealtimeModel integration",
      "Audio input noise cancellation using LiveKit BVC plugin",
    ],
    github: "",
    demo: "",
  },
  {
    id: "birthday-experience",
    name: "Birthday Experience",
    category: "Interactive Web Design",
    tech: "HTML · CSS · JavaScript",
    color: "#eee0e0",
    image: "/projects/birthday.png",
    overview:
      "An interactive web experience focused on creative frontend development and engaging digital presentation.",
    features: [
      "Custom visual layout and interactive page transitions",
      "Responsive frontend styling built with vanilla HTML, CSS, and JavaScript",
      "Interactive presentation designed for celebration and storytelling",
    ],
    github: "",
    demo: "https://a-wish-for-her.vercel.app/",
  },
];

export const educationList: EducationItem[] = [
  {
    id: "undergraduate",
    label: "Current Undergraduate Education",
    title: "GRT Institute of Engineering and Technology",
    period: "2024–2028",
    isCurrent: true,
    details: [
      "Computer Science and Engineering (CSE)",
      "CGPA 8.5",
      "Arakkonam, Tamil Nadu, India",
    ],
  },
  {
    id: "higher-secondary",
    label: "Higher Secondary Education",
    title: "Dr. V. Genguswamy Naidu Matriculation Higher Secondary School",
    details: [
      "Classes 11th and 12th",
      "Group: Computer Science",
      "Cut-off Mark: 142.5",
    ],
  },
  {
    id: "earlier-schooling",
    label: "Earlier School Education",
    title: "Previous School Institutions",
    institutions: [
      "T.V.K. Matriculation Higher Secondary School",
      "Government Boys Higher Secondary School",
    ],
    details: [
      "Earlier school education completed prior to higher secondary studies",
    ],
  },
];

export const certifications: CertificationItem[] = [
  {
    id: "oracle-agentic-ai",
    title: "Agentic AI Certified Foundations Associate",
    issuer: "Oracle",
    kind: "Certification",
    year: "2026",
    image: "/certificates/oracle-agentic-ai.png",
    suggestedFile: "public/certificates/oracle-agentic-ai.png",
  },
  {
    id: "gcp-genai-streamlit",
    title: "Develop GenAI Apps with Gemini and Streamlit",
    issuer: "Google Cloud",
    kind: "Skill Badge",
    image: "/certificates/google-cloud-genai-streamlit1.png",
    suggestedFile: "public/certificates/google-cloud-genai-streamlit1.png",
  },
  {
    id: "ibm-web-dev",
    title: "Web Development Fundamentals",
    issuer: "IBM SkillsBuild",
    kind: "Course Certificate",
    year: "2026",
    image: "/certificates/ibm-web-development.png",
    suggestedFile: "public/certificates/ibm-web-development.png",
  },
  {
    id: "ms-linkedin-genai",
    title: "Career Essentials in Generative AI",
    issuer: "Microsoft and LinkedIn",
    kind: "Course Certificate",
    year: "2026",
    image: "/certificates/microsoft-linkedin-genai.png",
    suggestedFile: "public/certificates/microsoft-linkedin-genai.png",
  },
  {
    id: "google-analytics-2026",
    title: "Google Analytics Certification",
    issuer: "Google",
    kind: "Certification",
    year: "2026",
    image: "/certificates/google-analytics-2026.png",
    suggestedFile: "public/certificates/google-analytics-2026.png",
  },
  {
    id: "hp-effective-leadership",
    title: "Effective Leadership",
    issuer: "HP LIFE",
    kind: "Course Certificate",
    year: "2026",
    image: "/certificates/hp-effective-leadership.png",
    suggestedFile: "public/certificates/hp-effective-leadership.png",
  },
  {
    id: "aws-academy-genai",
    title: "AWS Academy Graduate — Generative AI Foundations",
    issuer: "AWS Academy",
    kind: "Course Certificate",
    year: "2025",
    image: "/certificates/aws-academy-genai.png",
    suggestedFile: "public/certificates/aws-academy-genai.png",
  },
  {
    id: "redhat-linux-rh104",
    title: "Getting Started with Linux Fundamentals (RH104)",
    issuer: "Red Hat",
    kind: "Course Certificate",
    year: "2025",
    image: "/certificates/1769256837696.png",
    suggestedFile: "public/certificates/1769256837696.png",
  },
];

export const achievements: AchievementItem[] = [
  {
    id: "bharatiya-antariksh-hackathon-2026",
    title: "Bharatiya Antariksh Hackathon 2026",
    organizers: "ISRO and Hack2skill",
    recognition: "Certificate of Participation",
    year: "2026",
    description:
      "Participated in brainstorming and submitting ideas addressing real-world aerospace challenges, exploring the intersection of computer science and space technology.",
  },
];
