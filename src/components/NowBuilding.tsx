import { motion } from "framer-motion";
import { container, item } from "../utils/animations";
import { nowBuilding } from "../data/projects";

const NowBuilding = () => {
  return (
    <section
      id="now-building"
      data-section-id="now-building"
      className="relative py-20 md:py-32 bg-slate-900/50"
    >
      <motion.div
        className="max-w-4xl mx-auto px-4 md:px-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={container}
      >
        {/* Section Header */}
        <motion.div className="text-center mb-16" variants={item}>
          <motion.span
            className="text-sm text-white/40 uppercase tracking-widest"
            variants={item}
          >
            Current Focus
          </motion.span>
          <motion.h2
            className="mt-4 text-4xl md:text-5xl font-bold text-white tracking-tight"
            variants={item}
          >
            What I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-purple-400">Building Now</span>
          </motion.h2>
          <motion.p
            className="mt-6 text-lg text-white/50 max-w-2xl mx-auto"
            variants={item}
          >
            The projects and skills I'm currently investing time in.
          </motion.p>
        </motion.div>

        {/* Content Grid */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16"
          variants={container}
        >
          {/* Current Project */}
          <motion.div
            className="space-y-6"
            variants={item}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div
              className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10"
              whileHover={{ scale: 1.01, borderColor: "rgba(255, 255, 255, 0.3)" }}
              transition={{ duration: 0.3 }}
            >
              <motion.h3
                className="text-xl font-semibold text-white mb-2"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                {nowBuilding.project}
              </motion.h3>
              <motion.p
                className="text-white/70"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                {nowBuilding.description}
              </motion.p>
            </motion.div>
          </motion.div>

          {/* Learning & Improving */}
          <motion.div
            className="space-y-8"
            variants={item}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Learning */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <motion.h4
                className="text-sm font-medium text-cyan-400 uppercase tracking-wider mb-4 flex items-center gap-2"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
              >
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                Currently Learning
              </motion.h4>
              <motion.div
                className="flex flex-wrap gap-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                {nowBuilding.learning.map((topic, index) => (
                  <motion.span
                    key={index}
                    className="text-sm text-white/80 bg-cyan-400/10 px-4 py-2 rounded-lg border border-cyan-400/20"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                    whileHover={{ scale: 1.05, backgroundColor: "rgba(6, 182, 212, 0.2)" }}
                  >
                    {topic}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>

            {/* Improving */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <motion.h4
                className="text-sm font-medium text-violet-400 uppercase tracking-wider mb-4 flex items-center gap-2"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
              >
                <span className="w-2 h-2 rounded-full bg-violet-400" />
                Actively Improving
              </motion.h4>
              <motion.div
                className="flex flex-wrap gap-2"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                {nowBuilding.improving.map((topic, index) => (
                  <motion.span
                    key={index}
                    className="text-sm text-white/80 bg-violet-400/10 px-4 py-2 rounded-lg border border-violet-400/20"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                    whileHover={{ scale: 1.05, backgroundColor: "rgba(168, 85, 247, 0.2)" }}
                  >
                    {topic}
                  </motion.span>
                ))}
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full bg-gradient-to-r from-violet-500/10 to-purple-500/10 blur-3xl"
          style={{ left: "-150px", bottom: "-150px" }}
          animate={{
            x: [0, 100, 0],
            y: [0, 100, 0],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div
          className="absolute w-[300px] h-[300px] rounded-full bg-gradient-to-r from-cyan-400/10 to-blue-500/10 blur-3xl"
          style={{ right: "-100px", top: "-100px" }}
          animate={{
            x: [0, -100, 0],
            y: [0, -100, 0],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>
    </section>
  );
};

export default NowBuilding;
