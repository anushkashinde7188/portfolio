export type PastelSurface =
  | "lavender"
  | "blush"
  | "blue"
  | "mint"
  | "ivory"
  | "peach";

export interface SocialLink {
  label: string;
  href: string | null;
  handle?: string;
  isPlaceholder?: boolean;
}

export interface ProfileData {
  name: string;
  wordmark: string;
  designation: string;
  eyebrow: string;
  taglinePrefix: string;
  taglineAccent: string;
  taglineSuffix: string;
  heroBio: string;
  availabilityText: string;
  available: boolean;
  email: string | null;
  emailIsPlaceholder: boolean;
  location: string;
  portraitPath: string;
  resumePath: string;
  social: {
    github: SocialLink;
    linkedin: SocialLink;
    x?: SocialLink;
  };
  about: {
    eyebrow: string;
    headingLead: string;
    headingAccent: string;
    paragraphs: string[];
    highlights: {
      label: string;
      value: string;
    }[];
  };
}

export interface ExpertiseCardItem {
  id: string;
  title: string;
  description: string;
  icon: "brain" | "sparkles" | "code";
  surface: PastelSurface;
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  technologies: string[];
  surface: PastelSurface;
  size: "large" | "medium" | "wide";
  imagePath: string;
  imageAlt: string;
  githubUrl: string | null;
  liveUrl: string | null;
  isPlaceholder: boolean;
  details: {
    overview: string;
    problemStatement: string;
    solution: string;
    features: string[];
    architectureSummary: string;
    challengesAndLearnings: string[];
  };
}

export interface SkillItem {
  name: string;
  iconKey: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  surface: PastelSurface;
  span: "wide" | "standard";
  skills: SkillItem[];
}

export interface EducationItem {
  id: string;
  degree: string;
  shortCode: string;
  institution: string;
  period: string;
  status: string;
  focus: string;
  isPlaceholderMeta?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: "Internship" | "Full-Time" | "Project Experience" | "Research";
  highlights: string[];
  isPlaceholderMeta?: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  description: string;
  verificationUrl?: string;
}
