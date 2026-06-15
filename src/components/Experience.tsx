import { motion } from "framer-motion";
import { container, item } from "../utils/animations";
import { experience } from "../data";
import { Target, Lightbulb, Briefcase, Trophy } from "lucide-react";

const Experience = () => {
  return (
    <section id="experience" className="section-padding relative" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container-narrow">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={container}
        >
          <motion.span className="text-sm uppercase tracking-widest" style={{ color: 'var(--text-muted)' }} variants={item}>
            Journey
          </motion.span>
          <motion.h2 className="mt-4 text-4xl md:text-5xl font-bold" variants={item}>
            <span style={{ color: 'var(--text-primary)' }}>Experience & </span>
            <span className="gradient-text-cyan">Growth</span>
          </motion.h2>
        </motion.div>

        <motion.div className="space-y-8" variants={container}>
          {experience.map((exp, index) => (
            <motion.div
              key={exp.id}
              className="relative"
              variants={item}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <div className="absolute left-4 md:left-8 top-0 bottom-0 w-px" style={{
                background: 'linear-gradient(to bottom, var(--accent-primary), var(--accent-secondary), transparent)'
              }} />

              <motion.div
                className="glass-card p-6 md:p-8 ml-10 md:ml-16"
                whileHover={{ scale: 1.01 }}
              >
                <motion.div
                  className="absolute -left-3 md:-left-5 top-8 w-4 h-4 rounded-full"
                  style={{ background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))' }}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 + 0.3 }}
                />

                <div className="mb-6">
                  <h3 className="text-xl md:text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>{exp.title}</h3>
                  <div className="flex items-center gap-4 text-sm">
                    <span style={{ color: 'var(--text-secondary)' }}>{exp.company}</span>
                    <span className="w-1 h-1 rounded-full" style={{ backgroundColor: 'var(--text-tertiary)' }} />
                    <span style={{ color: 'var(--text-secondary)' }}>{exp.period}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { icon: Target, color: '#f43f5e', label: 'The Challenge', content: exp.problem },
                    { icon: Lightbulb, color: '#10b981', label: 'What I Built', content: exp.whatBuilt },
                    { icon: Briefcase, color: '#06b6d4', label: 'My Approach', content: exp.thinking },
                    { icon: Trophy, color: '#f59e0b', label: 'The Result', content: exp.outcome }
                  ].map((section, sectionIndex) => (
                    <motion.div
                      key={section.label}
                      className="space-y-2"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.15 + sectionIndex * 0.1 }}
                    >
                      <div className="flex items-center gap-2">
                        <section.icon className="w-4 h-4" style={{ color: section.color }} />
                        <span className="text-xs font-medium uppercase tracking-wider" style={{ color: section.color }}>
                          {section.label}
                        </span>
                      </div>
                      <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{section.content}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
