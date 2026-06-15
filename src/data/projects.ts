import { Project } from "../types";

export const projects: Project[] = [
  {
    id: 1,
    title: "SonicWave - Music Production Platform",
    description: "A collaborative music production platform with real-time audio processing and AI-assisted mixing tools.",
    techStack: ["React", "Web Audio API", "TypeScript", "Node.js", "WebRTC"],
    role: "Full Stack Developer & Music Producer",
    year: 2024,
    category: "music",
    image: "/projects/sonicwave.jpg",
    caseStudy: {
      problem: "Musicians and producers lacked an accessible platform for real-time collaboration on music projects without latency issues.",
      solution: "Built a WebRTC-powered platform with low-latency audio streaming, collaborative editing, and AI-assisted mixing suggestions.",
      techUsed: ["React", "Web Audio API", "TypeScript", "Node.js", "WebRTC", "Socket.io", "MongoDB", "TensorFlow.js"],
      challenges: [
        "Achieving sub-50ms audio latency for real-time collaboration",
        "Implementing AI-powered mixing suggestions",
        "Building intuitive audio visualization",
        "Handling multiple audio streams simultaneously"
      ],
      outcome: "Over 5,000 active musicians, 500+ collaborations completed, featured in Music Tech Magazine."
    }
  },
  {
    id: 2,
    title: "VisualFlow - Creative Editor Suite",
    description: "Browser-based video and photo editing suite with real-time collaboration and cloud rendering.",
    techStack: ["React", "WebGL", "TypeScript", "FFmpeg.wasm", "Three.js"],
    role: "Lead Frontend Developer",
    year: 2024,
    category: "creative",
    image: "/projects/visualflow.jpg",
    caseStudy: {
      problem: "Professional video editors needed a lightweight, browser-based solution for quick edits without installing heavy software.",
      solution: "Created a WebGL-powered editing suite with timeline-based editing, real-time previews, and cloud-based rendering.",
      techUsed: ["React", "WebGL", "TypeScript", "FFmpeg.wasm", "Three.js", "Web Workers", "AWS S3", "CloudFront"],
      challenges: [
        "Implementing GPU-accelerated video processing in browser",
        "Building performant timeline with 100+ layers",
        "Creating intuitive drag-and-drop interface",
        "Optimizing large file uploads and downloads"
      ],
      outcome: "10,000+ monthly active users, 50,000+ videos edited, 99.9% uptime."
    }
  },
  {
    id: 3,
    title: "CodeCanvas - Interactive Learning Platform",
    description: "An interactive coding education platform with live code execution and gamified learning paths.",
    techStack: ["React", "Monaco Editor", "TypeScript", "Docker", "PostgreSQL"],
    role: "Frontend Architect",
    year: 2023,
    category: "development",
    image: "/projects/codecanvas.jpg",
    caseStudy: {
      problem: "Traditional coding tutorials lack interactivity and real-world practice opportunities.",
      solution: "Built an interactive platform with live code execution, instant feedback, and gamified progress tracking.",
      techUsed: ["React", "Monaco Editor", "TypeScript", "Docker", "PostgreSQL", "Redis", "Jest", "Cypress"],
      challenges: [
        "Sandboxing code execution securely",
        "Providing instant feedback on code quality",
        "Creating engaging gamification mechanics",
        "Scaling to thousands of concurrent users"
      ],
      outcome: "25,000+ students enrolled, 85% course completion rate, partnered with 50+ companies."
    }
  },
  {
    id: 4,
    title: "AthleteHub - Sports Performance Tracker",
    description: "A comprehensive sports analytics platform for basketball players to track performance and improve skills.",
    techStack: ["React", "React Native", "TypeScript", "Python", "TensorFlow"],
    role: "Full Stack Developer & Athlete",
    year: 2023,
    category: "sports",
    image: "/projects/athletehub.jpg",
    caseStudy: {
      problem: "Basketball players lacked accessible tools to track and analyze their performance data systematically.",
      solution: "Developed a mobile-first platform with video analysis, stat tracking, and AI-powered improvement suggestions.",
      techUsed: ["React", "React Native", "TypeScript", "Python", "TensorFlow", "PostgreSQL", "AWS", "Computer Vision"],
      challenges: [
        "Implementing accurate shot detection from video",
        "Creating intuitive performance visualizations",
        "Building social features for team collaboration",
        "Ensuring offline functionality for gym use"
      ],
      outcome: "2,000+ athletes using platform, featured in Sports Tech Weekly, 40% average improvement in tracked metrics."
    }
  },
  {
    id: 5,
    title: "DesignSystem Pro - Component Library",
    description: "A comprehensive design system with 100+ accessible, customizable components for enterprise applications.",
    techStack: ["React", "TypeScript", "Storybook", "TailwindCSS", "Radix UI"],
    role: "UI/UX Engineer & Architect",
    year: 2024,
    category: "development",
    image: "/projects/designsystem.jpg",
    caseStudy: {
      problem: "Enterprise teams struggled with inconsistent UI across products and slow development cycles.",
      solution: "Created a comprehensive design system with accessible components, documentation, and automated testing.",
      techUsed: ["React", "TypeScript", "Storybook", "TailwindCSS", "Radix UI", "Jest", "Testing Library", "Chromatic"],
      challenges: [
        "Ensuring WCAG 2.1 AA compliance across all components",
        "Creating flexible theming system",
        "Building comprehensive documentation",
        "Maintaining backward compatibility"
      ],
      outcome: "Adopted by 15+ enterprise teams, 60% reduction in UI development time, 100% accessibility compliance."
    }
  },
  {
    id: 6,
    title: "BandManager - Music Band Platform",
    description: "A comprehensive platform for bands to manage gigs, setlists, rehearsals, and fan engagement.",
    techStack: ["React", "TypeScript", "Node.js", "MongoDB", "Stripe"],
    role: "Full Stack Developer & Band Leader",
    year: 2023,
    category: "music",
    image: "/projects/bandmanager.jpg",
    caseStudy: {
      problem: "Bands struggled with organizing gigs, managing setlists, and engaging with fans across multiple platforms.",
      solution: "Built an all-in-one platform for band management with gig calendar, setlist builder, and fan community features.",
      techUsed: ["React", "TypeScript", "Node.js", "MongoDB", "Stripe", "Socket.io", "SendGrid", "Cloudinary"],
      challenges: [
        "Creating intuitive setlist builder with timing",
        "Building real-time collaboration for band members",
        "Integrating payment processing for merch and tickets",
        "Designing mobile-first experience for on-the-go use"
      ],
      outcome: "500+ bands using platform, $100K+ in gig bookings facilitated, 4.8/5 user satisfaction."
    }
  }
];

export const nowBuilding = {
  project: "Harmony AI - Music Composition Assistant",
  description: "An AI-powered music composition tool that helps musicians create, arrange, and produce original compositions.",
  learning: ["Advanced Music Theory AI", "Web Audio API Deep Dive", "Real-time Audio Processing", "ML for Music Generation"],
  improving: ["Performance Optimization", "Audio Latency Reduction", "Cross-platform Compatibility", "Developer Experience"]
};
