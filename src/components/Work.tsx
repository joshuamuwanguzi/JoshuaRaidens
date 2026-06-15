import { motion } from "framer-motion";
import { useState } from "react";
import { container, item } from "../utils/animations";
import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import CaseStudyModal from "./CaseStudyModal";
import { Project } from "../types";

const Work = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  return (
    <section
      id="work"
      data-section-id="work"
      className="relative py-20 md:py-32 bg-slate-900/50"
    >
      {/* Section Header */}
      <motion.div
        className="text-center mb-16 md:mb-24 px-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={container}
      >
        <motion.span
          className="text-sm text-white/40 uppercase tracking-widest"
          variants={item}
        >
          My Work
        </motion.span>
        <motion.h2
          className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight"
          variants={item}
        >
          Selected <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">Projects</span>
        </motion.h2>
        <motion.p
          className="mt-6 text-lg text-white/50 max-w-2xl mx-auto"
          variants={item}
        >
          A collection of projects that demonstrate my approach to building 
          interactive, performant, and beautiful digital experiences.
        </motion.p>
      </motion.div>

      {/* Projects Grid */}
      <motion.div
        className="px-4 md:px-8 max-w-7xl mx-auto"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={container}
      >
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          variants={container}
        >
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onClick={handleProjectClick}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Case Study Modal */}
      <CaseStudyModal project={selectedProject} onClose={handleCloseModal} />

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-[300px] h-[300px] rounded-full bg-gradient-to-r from-violet-500/10 to-indigo-600/10 blur-2xl"
          style={{ left: "-100px", top: "10%" }}
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full bg-gradient-to-r from-cyan-400/10 to-blue-500/10 blur-2xl"
          style={{ right: "-150px", bottom: "10%" }}
          animate={{
            x: [0, -100, 0],
            y: [0, -50, 0],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>
    </section>
  );
};

export default Work;
