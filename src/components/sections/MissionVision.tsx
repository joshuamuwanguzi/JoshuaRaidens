import { motion } from "framer-motion";
import { container, item } from "../../utils/animations";
import { mission, vision, statistics } from "../../data/content";


const MissionVision = () => {
  return (
    <section id="mission" className="section-padding relative overflow-hidden">
      <div className="container-narrow">
        {/* Mission */}
        <motion.div
          className="mb-24"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={container}
        >
          <motion.div className="text-center mb-16" variants={item}>
            <motion.span
              className="text-sm uppercase tracking-widest"
              style={{ color: 'var(--text-muted)' }}
              variants={item}
            >
              Our Purpose
            </motion.span>
            <motion.h2
              className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold"
              variants={item}
            >
              <span style={{ color: 'var(--text-primary)' }}>{mission.title}</span>
            </motion.h2>
            <motion.p
              className="mt-6 text-lg max-w-3xl mx-auto leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
              variants={item}
            >
              {mission.description}
            </motion.p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            variants={container}
          >
            {mission.values.map((value, index) => (
              <motion.div
                key={index}
                className="glass-card p-8 text-center group"
                variants={item}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <motion.div
                  className="text-4xl mb-4"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                >
                  {value.icon}
                </motion.div>
                <h3
                  className="text-xl font-semibold mb-3"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {value.title}
                </h3>
                <p style={{ color: 'var(--text-secondary)' }}>{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Vision */}
        <motion.div
          className="mb-24"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={container}
        >
          <div className="glass-card p-8 md:p-12">
            <motion.div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div variants={item}>
                <motion.span
                  className="text-sm uppercase tracking-widest"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Our Vision
                </motion.span>
                <motion.h2
                  className="mt-4 text-3xl md:text-4xl font-bold"
                  style={{ color: 'var(--text-primary)' }}
                  variants={item}
                >
                  {vision.title}
                </motion.h2>
                <motion.p
                  className="mt-6 text-lg leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                  variants={item}
                >
                  {vision.description}
                </motion.p>
              </motion.div>

              <motion.div className="space-y-4" variants={container}>
                {vision.goals.map((goal, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-4 p-4 rounded-xl"
                    style={{ backgroundColor: 'var(--bg-glass)' }}
                    variants={item}
                    whileHover={{ x: 8 }}
                  >
                    <motion.div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: 'var(--accent-primary)' }}
                      animate={{ scale: [1, 1.5, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                    />
                    <span style={{ color: 'var(--text-primary)' }}>{goal}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* Statistics */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={container}
        >
          {statistics.map((stat, index) => (
            <motion.div
              key={index}
              className="glass-card p-6 text-center"
              variants={item}
              whileHover={{ scale: 1.05 }}
            >
              <CounterAnimation value={stat.value} />
              <p className="text-sm mt-2" style={{ color: 'var(--text-secondary)' }}>
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const CounterAnimation = ({ value }: { value: string }) => {
  return (
    <motion.div
      className="text-3xl md:text-4xl font-bold gradient-text"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      {value}
    </motion.div>
  );
};

export default MissionVision;
