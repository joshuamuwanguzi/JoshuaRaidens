import { motion } from "framer-motion";
import { useState } from "react";
import { container, item } from "../utils/animations";
import { projects } from "../data";
import { ExternalLink, Code2 } from "lucide-react";

const Projects = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  return (
    <section id="projects" className="section-padding relative">
      <div className="container-narrow">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={container}
        >
          <motion.span className="text-sm uppercase tracking-widest" style={{ color: 'var(--text-muted)' }} variants={item}>
            Featured Work
          </motion.span>
          <motion.h2 className="mt-4 text-4xl md:text-5xl font-bold" variants={item}>
            <span style={{ color: 'var(--text-primary)' }}>Selected </span>
            <span className="gradient-text">Projects</span>
          </motion.h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={container}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="glass-card overflow-hidden group cursor-pointer"
              variants={item}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              whileHover={{ y: -8 }}
            >
              <div className="aspect-video relative overflow-hidden" style={{ 
                background: 'linear-gradient(135deg, var(--accent-primary) 0%, var(--accent-secondary) 100%)'
              }}>
                <div className="absolute inset-0 flex items-center justify-center text-4xl">
                  {project.category === 'development' && '💻'}
                  {project.category === 'music' && '🎸'}
                  {project.category === 'creative' && '🎨'}
                  {project.category === 'sports' && '🏀'}
                </div>
                
                <motion.div
                  className="absolute inset-0 flex items-center justify-center gap-4"
                  style={{ backgroundColor: 'var(--bg-primary)', opacity: hoveredProject === project.id ? 0.8 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.button
                    className="w-12 h-12 rounded-full glass-strong flex items-center justify-center"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ExternalLink className="w-5 h-5" style={{ color: 'var(--text-primary)' }} />
                  </motion.button>
                  <motion.button
                    className="w-12 h-12 rounded-full glass-strong flex items-center justify-center"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Code2 className="w-5 h-5" style={{ color: 'var(--text-primary)' }} />
                  </motion.button>
                </motion.div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                    {project.year}
                  </span>
                  <span className="text-xs px-3 py-1 rounded-full" style={{ 
                    backgroundColor: 'var(--accent-primary)',
                    color: 'var(--bg-primary)'
                  }}>
                    {project.role.split(' ')[0]}
                  </span>
                </div>
                
                <h3 className="text-xl font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                  {project.title}
                </h3>
                
                <p className="text-sm mb-4 line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.techStack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-1 rounded"
                      style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-tertiary)' }}
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 3 && (
                    <span className="text-xs" style={{ color: 'var(--text-tertiary)' }}>
                      +{project.techStack.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
