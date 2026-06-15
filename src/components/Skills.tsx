import { motion } from "framer-motion";
import { container, item } from "../utils/animations";
import { skills } from "../data";

const colorMap: Record<string, string> = {
  violet: "from-violet-500 to-purple-600",
  pink: "from-pink-500 to-rose-600",
  cyan: "from-cyan-500 to-blue-600",
  orange: "from-orange-500 to-amber-600"
};

const Skills = () => {
  return (
    <section id="skills" className="section-padding relative" style={{ backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container-narrow">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={container}
        >
          <motion.span className="text-sm uppercase tracking-widest" style={{ color: 'var(--text-muted)' }} variants={item}>
            Skills & Expertise
          </motion.span>
          <motion.h2 className="mt-4 text-4xl md:text-5xl font-bold" variants={item}>
            <span style={{ color: 'var(--text-primary)' }}>My </span>
            <span className="gradient-text">Toolkit</span>
          </motion.h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={container}
        >
          {skills.map((category, categoryIndex) => (
            <motion.div
              key={category.category}
              className="glass-card p-6"
              variants={item}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${colorMap[category.color]} flex items-center justify-center text-xl`}>
                  {category.icon}
                </div>
                <h3 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>{category.category}</h3>
              </div>

              <ul className="space-y-3">
                {category.items.map((skill, skillIndex) => (
                  <motion.li
                    key={skill.name}
                    className="flex items-center justify-between text-sm"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                  >
                    <span style={{ color: 'var(--text-secondary)' }}>{skill.name}</span>
                    <span className="text-xs px-2 py-1 rounded-full" style={{ 
                      backgroundColor: `${getComputedStyle(document.documentElement).getPropertyValue('--accent-primary')}20`,
                      color: 'var(--accent-primary)'
                    }}>
                      {skill.level}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
