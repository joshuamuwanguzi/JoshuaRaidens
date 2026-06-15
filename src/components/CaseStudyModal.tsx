import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";
import { easing, modalAnimation, container, item } from "../utils/animations";
import { Project } from "../types";

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

const CaseStudyModal = ({ project, onClose }: CaseStudyModalProps) => {
  // Lock body scroll when modal is open
  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [project]);

  // Close on escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  if (!project) return null;

  return (
    <AnimatePresence mode="wait">
      {project && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/80 backdrop-blur-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />

          {/* Modal Container */}
          <motion.div
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/20"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={modalAnimation}
          >
            {/* Close Button */}
            <motion.button
              className="fixed top-6 right-6 z-10 w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white/80 hover:bg-white/20 transition-colors"
              onClick={onClose}
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.2, ease: easing }}
            >
              <motion.span
                className="text-2xl"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              >
                ×
              </motion.span>
            </motion.button>

            {/* Modal Content */}
            <motion.div
              className="relative bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10 p-8 md:p-12"
              variants={container}
            >
              {/* Header */}
              <motion.div className="text-center" variants={item}>
                <motion.h2
                  className="text-3xl md:text-4xl font-bold text-white"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5, ease: easing }}
                >
                  {project.title}
                </motion.h2>
                <motion.p
                  className="mt-2 text-white/50 text-sm uppercase tracking-wider"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.5, ease: easing }}
                >
                  Case Study
                </motion.p>
              </motion.div>

              {/* Divider */}
              <motion.div
                className="my-8 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.4, duration: 0.6, ease: easing }}
              />

              {/* Content Sections */}
              <motion.div className="space-y-8" variants={container}>
                {/* Problem */}
                <motion.div className="space-y-4" variants={item}>
                  <motion.h3
                    className="text-sm font-medium text-violet-400 uppercase tracking-wider flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease: easing }}
                  >
                    <span className="w-2 h-2 rounded-full bg-violet-400" />
                    Problem
                  </motion.h3>
                  <motion.p
                    className="text-white/80 text-base md:text-lg leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1, duration: 0.5, ease: easing }}
                  >
                    {project.caseStudy.problem}
                  </motion.p>
                </motion.div>

                {/* Solution */}
                <motion.div className="space-y-4" variants={item}>
                  <motion.h3
                    className="text-sm font-medium text-cyan-400 uppercase tracking-wider flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease: easing }}
                  >
                    <span className="w-2 h-2 rounded-full bg-cyan-400" />
                    Solution
                  </motion.h3>
                  <motion.p
                    className="text-white/80 text-base md:text-lg leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1, duration: 0.5, ease: easing }}
                  >
                    {project.caseStudy.solution}
                  </motion.p>
                </motion.div>

                {/* Tech Used */}
                <motion.div className="space-y-4" variants={item}>
                  <motion.h3
                    className="text-sm font-medium text-green-400 uppercase tracking-wider flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease: easing }}
                  >
                    <span className="w-2 h-2 rounded-full bg-green-400" />
                    Technology
                  </motion.h3>
                  <motion.div
                    className="flex flex-wrap gap-2"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1, duration: 0.5, ease: easing }}
                  >
                    {project.caseStudy.techUsed.map((tech) => (
                      <span
                        key={tech}
                        className="text-sm text-white/70 bg-white/5 px-4 py-2 rounded-lg border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </motion.div>
                </motion.div>

                {/* Challenges */}
                <motion.div className="space-y-4" variants={item}>
                  <motion.h3
                    className="text-sm font-medium text-amber-400 uppercase tracking-wider flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease: easing }}
                  >
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    Challenges
                  </motion.h3>
                  <motion.ul
                    className="space-y-3 text-white/80 text-base leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1, duration: 0.5, ease: easing }}
                  >
                    {project.caseStudy.challenges.map((challenge, index) => (
                      <motion.li
                        key={index}
                        className="flex items-start gap-3"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 + index * 0.1, duration: 0.5, ease: easing }}
                      >
                        <span className="text-amber-400 mt-1">•</span>
                        <span>{challenge}</span>
                      </motion.li>
                    ))}
                  </motion.ul>
                </motion.div>

                {/* Outcome */}
                <motion.div className="space-y-4" variants={item}>
                  <motion.h3
                    className="text-sm font-medium text-emerald-400 uppercase tracking-wider flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease: easing }}
                  >
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    Outcome
                  </motion.h3>
                  <motion.p
                    className="text-white/80 text-base md:text-lg leading-relaxed font-medium"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1, duration: 0.5, ease: easing }}
                  >
                    {project.caseStudy.outcome}
                  </motion.p>
                </motion.div>
              </motion.div>

              {/* Footer */}
              <motion.div
                className="mt-12 pt-8 border-t border-white/10 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.5, ease: easing }}
              >
                <motion.p
                  className="text-white/40 text-sm"
                  whileHover={{ color: "rgba(255, 255, 255, 0.8)" }}
                >
                  Click anywhere outside or press ESC to close
                </motion.p>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CaseStudyModal;
