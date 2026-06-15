export interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  role: string;
  year: number;
  category: "development" | "music" | "creative" | "sports";
  image?: string;
  caseStudy: {
    problem: string;
    solution: string;
    techUsed: string[];
    challenges: string[];
    outcome: string;
  };
}

export interface NowBuilding {
  project: string;
  description: string;
  learning: string[];
  improving: string[];
}

export interface SkillItem {
  name: string;
  level: "Expert" | "Advanced" | "Intermediate" | "Beginner";
  icon?: string;
}

export interface SkillCategory {
  category: string;
  icon: string;
  color: string;
  items: SkillItem[];
}

export interface Experience {
  id: number;
  title: string;
  company: string;
  period: string;
  problem: string;
  whatBuilt: string;
  thinking: string;
  outcome: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  category: "photography" | "graphics" | "music" | "video" | "sports";
  image: string;
  description?: string;
}

export interface MusicTrack {
  id: number;
  title: string;
  artist: string;
  duration: string;
  cover: string;
  genre: string;
}

export interface CursorPosition {
  x: number;
  y: number;
}

export type SectionName = 
  | "hero"
  | "about"
  | "skills"
  | "projects"
  | "gallery"
  | "music"
  | "experience"
  | "contact"
  | "now-building";

export type Theme = "dark" | "light";
