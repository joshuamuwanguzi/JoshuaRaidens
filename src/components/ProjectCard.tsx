import { motion } from "framer-motion";
import { useState, useRef } from "react";
import { easing } from "../utils/animations";
import { Project } from "../types";

interface ProjectCardProps {
  project: Project;
  index: number;
  onClick: (project: Project) => void;
}

const ProjectCard = ({ project, index, onClick }: ProjectCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // Calculate rotation based on mouse position
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const relativeX = (e.clientX - centerX) / (rect.width / 2);
    const relativeY = (e.clientY - centerY) / (rect.height / 2);

    // Limit rotation to +/- 10 degrees
    const rotateX = relativeY * -10;
    const rotateY = relativeX * 10;

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (cardRef.current) {
      cardRef.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  return (
    <motion.div
      ref={cardRef}
      className="relative group cursor-pointer"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        delay: index * 0.15,
        ease: easing
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onClick(project)}
      style={{
        transformStyle: "preserve-3d",
        willChange: "transform"
      }}
    >
      {/* Card Background */}
      <div className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 group-hover:border-white/20 transition-colors duration-300">
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent" />

        {/* Content */}
        <div className="relative p-6 md:p-8">
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <motion.h3
                className="text-xl md:text-2xl font-semibold text-white"
                whileHover={{ color: "rgba(255, 255, 255, 0.8)" }}
              >
                {project.title}
              </motion.h3>
              <p className="mt-2 text-sm text-white/50">{project.year}</p>
            </div>
            <span className="text-xs text-white/40 uppercase tracking-wider bg-white/5 px-3 py-1 rounded-full">
              {project.role}
            </span>
          </div>

          {/* Description */}
          <motion.p
            className="mt-4 text-white/70 text-sm md:text-base leading-relaxed"
            initial={{ opacity: 0, y: 10 }}
            animate={isHovered ? { opacity: 1, y: 0 } : { opacity: 0.8, y: 0 }}
            transition={{ duration: 0.3, ease: easing }}
          >
            {project.description}
          </motion.p>

          {/* Tech Stack Tags */}
          <motion.div
            className="mt-6 flex flex-wrap gap-2"
            initial={{ opacity: 0, y: 10 }}
            animate={isHovered ? { opacity: 1, y: 0 } : { opacity: 0.8, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1, ease: easing }}
          >
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="text-xs text-white/60 bg-white/5 px-3 py-1 rounded-full border border-white/10"
              >
                {tech}
              </span>
            ))}
          </motion.div>

          {/* Hover Preview Indicator */}
          <motion.div
            className="absolute bottom-6 right-6 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-white/20"
            initial={{ scale: 0, opacity: 0 }}
            animate={isHovered ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: easing }}
          >
            <motion.span
              className="text-white/80"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            >
              →
            </motion.span>
          </motion.div>
        </div>
      </div>

      {/* Glow Effect on Hover */}
      <motion.div
        className="absolute inset-0 rounded-2xl bg-gradient-to-r from-violet-500/20 to-indigo-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ zIndex: -1 }}
      />
    </motion.div>
  );
};

export default ProjectCard;
