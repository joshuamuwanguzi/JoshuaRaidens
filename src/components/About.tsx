import { motion } from "framer-motion";
import { container, item } from "../utils/animations";
import { User, Heart, Zap, Target } from "lucide-react";

const About = () => {
  const stats = [
    { label: "Years Experience", value: "6+" },
    { label: "Projects Completed", value: "50+" },
    { label: "Happy Clients", value: "30+" },
    { label: "Coffee Consumed", value: "∞" }
  ];

  return (
    <section id="about" className="section-padding relative">
      <div className="container-narrow">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={container}
        >
          <motion.span className="text-sm uppercase tracking-widest" style={{ color: 'var(--text-muted)' }} variants={item}>
            About Me
          </motion.span>
          <motion.h2 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold" variants={item}>
            <span style={{ color: 'var(--text-primary)' }}>Multi-Dimensional </span>
            <span className="gradient-text">Creator</span>
          </motion.h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
          variants={container}
        >
          <motion.div className="space-y-8" variants={item}>
            <motion.div
              className="glass-card p-8"
              whileHover={{ scale: 1.01 }}
            >
              <h3 className="text-2xl font-semibold mb-4" style={{ color: 'var(--text-primary)' }}>
                Who I Am
              </h3>
              <p className="leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
                I'm Joshua Raidens — a developer by day, musician by night, and creative always. 
                My passion lies at the intersection of technology and art, where I build digital 
                experiences that not only function flawlessly but also evoke emotion.
              </p>
              <p className="leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                When I'm not coding, you'll find me on stage with my guitar, in the studio 
                producing music, behind a camera editing videos, or on the basketball court 
                leading my team to victory.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="glass-card p-6 text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="text-3xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="space-y-6"
            variants={item}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {[
              { icon: User, title: "Developer", desc: "Crafting performant web experiences with React, TypeScript, and modern tools" },
              { icon: Heart, title: "Musician", desc: "Lead guitarist and producer, creating original music and leading a band" },
              { icon: Zap, title: "Creative", desc: "Video editor, graphic designer, visual storyteller with an eye for detail" },
              { icon: Target, title: "Athlete", desc: "Basketball player and team leader, bringing competitive spirit to everything" }
            ].map((role, index) => (
              <motion.div
                key={index}
                className="glass-card p-6 flex items-start gap-4"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ x: 8 }}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center flex-shrink-0">
                  <role.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>{role.title}</h4>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{role.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
