import { SkillCategory } from "../types";

export const skills: SkillCategory[] = [
  {
    category: "Development",
    icon: "💻",
    color: "violet",
    items: [
      { name: "React / Next.js", level: "Expert" },
      { name: "TypeScript", level: "Expert" },
      { name: "Node.js", level: "Advanced" },
      { name: "PHP", level: "Advanced" },
      { name: "UI/UX Design", level: "Advanced" },
      { name: "Frontend Architecture", level: "Expert" },
      { name: "Systems Design", level: "Advanced" },
      { name: "WebGL / Three.js", level: "Advanced" },
      { name: "Framer Motion", level: "Expert" },
      { name: "TailwindCSS", level: "Expert" }
    ]
  },
  {
    category: "Music",
    icon: "🎸",
    color: "pink",
    items: [
      { name: "Guitar (Lead/Rhythm)", level: "Expert" },
      { name: "Music Production", level: "Advanced" },
      { name: "Band Leadership", level: "Expert" },
      { name: "Audio Engineering", level: "Advanced" },
      { name: "Live Performance", level: "Expert" },
      { name: "Songwriting", level: "Advanced" },
      { name: "Mixing & Mastering", level: "Intermediate" },
      { name: "Music Theory", level: "Advanced" }
    ]
  },
  {
    category: "Creative Media",
    icon: "🎨",
    color: "cyan",
    items: [
      { name: "Video Editing", level: "Advanced" },
      { name: "Photo Editing", level: "Advanced" },
      { name: "Graphics Design", level: "Advanced" },
      { name: "Motion Graphics", level: "Intermediate" },
      { name: "Color Grading", level: "Intermediate" },
      { name: "Visual Storytelling", level: "Advanced" },
      { name: "Adobe Creative Suite", level: "Advanced" },
      { name: "3D Modeling", level: "Beginner" }
    ]
  },
  {
    category: "Sports",
    icon: "🏀",
    color: "orange",
    items: [
      { name: "Basketball", level: "Expert" },
      { name: "Team Leadership", level: "Advanced" },
      { name: "Performance Analysis", level: "Intermediate" },
      { name: "Fitness Training", level: "Advanced" },
      { name: "Strategy & Tactics", level: "Advanced" }
    ]
  }
];
