import type { ExpertiseCardItem, ProfileData } from "@/types/portfolio";

export const profileData: ProfileData = {
  name: "Anushka Shinde",
  wordmark: "anushka.",
  designation: "AI Engineer & Full-Stack Developer",
  eyebrow: "HELLO THERE, NICE TO MEET YOU ♡",
  taglinePrefix: "Turning ideas into intelligent",
  taglineAccent: "experiences",
  taglineSuffix: ".",
  heroBio:
    "I'm an MCA student passionate about Artificial Intelligence, Generative AI and Full-Stack Development — building intelligent systems, scalable backend applications and meaningful digital experiences.",
  availabilityText: "Open to full-time opportunities and internships",
  available: true,
  email: "anushkashinde1504@gmail.com",
  emailIsPlaceholder: false,
  location: "Nashik, Maharashtra, India",
  portraitPath: "/images/profile/anushka_portrait.jpg",
  resumePath: "/resume/Anushka_Shinde_Resume.pdf",
  social: {
    github: {
      label: "GitHub",
      href: null,
    },
    linkedin: {
      label: "LinkedIn",
      href: null,
    },
  },
  about: {
    eyebrow: "01 / GET TO KNOW ME",
    headingLead: "A little",
    headingAccent: "about me.",
    paragraphs: [
      "I am an MCA student passionate about Artificial Intelligence, Generative AI and Full-Stack Development. I enjoy building intelligent systems, scalable backend applications and meaningful digital experiences.",
      "My experience includes RAG applications, multi-agent AI systems, REST APIs and modern web development — backed by hands-on internship work in full-stack engineering and AI/ML fundamentals.",
      "I am a published researcher and hackathon leader who enjoys learning, innovation and solving real-world problems.",
    ],
    highlights: [
      { label: "Location", value: "Nashik, Maharashtra" },
      { label: "Education", value: "MCA · BCA (8.32 CGPA)" },
      { label: "Core Focus", value: "AI, RAG & Full-Stack" },
    ],
  },
};

export const heroExpertiseCards: ExpertiseCardItem[] = [
  {
    id: "ai",
    title: "Artificial Intelligence",
    description: "Building intelligent systems and AI-powered applications.",
    icon: "brain",
    surface: "lavender",
  },
  {
    id: "genai",
    title: "Generative AI",
    description: "Exploring multi-agent systems and RAG architectures.",
    icon: "sparkles",
    surface: "blush",
  },
  {
    id: "fullstack",
    title: "Full-Stack Development",
    description: "Creating modern and scalable web experiences.",
    icon: "code",
    surface: "blue",
  },
];

export const navLinks = [
  { label: "Home", href: "#home", id: "home" },
  { label: "About", href: "#about", id: "about" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Journey", href: "#journey", id: "journey" },
] as const;
