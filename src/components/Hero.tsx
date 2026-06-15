import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import { container, item } from "../utils/animations";
import { ArrowDown, Sparkles } from "lucide-react";

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  
  const y1 = useTransform(scrollY, [0, 500], [0, -100]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const smoothY1 = useSpring(y1, { damping: 50, stiffness: 400 });

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: 'var(--bg-primary)' }}
    >
      {/* Animated Background */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute w-[600px] h-[600px] rounded-full blur-3xl"
          style={{ 
            left: "-200px", 
            top: "-200px",
            background: "radial-gradient(circle, var(--glow-violet) 0%, transparent 70%)",
            y: smoothY1
          }}
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        
        <motion.div
          className="absolute w-[500px] h-[500px] rounded-full blur-3xl"
          style={{ 
            right: "-150px", 
            bottom: "-150px",
            background: "radial-gradient(circle, var(--glow-cyan) 0%, transparent 70%)"
          }}
          animate={{ y: [10, -10, 10] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
        
        <motion.div
          className="absolute w-[400px] h-[400px] rounded-full blur-3xl"
          style={{ 
            left: "50%", 
            top: "50%",
            transform: "translate(-50%, -50%)",
            background: "radial-gradient(circle, var(--glow-pink) 0%, transparent 70%)"
          }}
          animate={{ y: [-15, 15, -15] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
          }}
        />
      </div>

      {/* Content */}
      <motion.div 
        className="relative z-10 text-center px-4 max-w-6xl mx-auto"
        style={{ opacity }}
      >
        <motion.div
          initial="hidden"
          animate="visible"
          variants={container}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
            variants={item}
          >
            <Sparkles className="w-4 h-4" style={{ color: 'var(--accent-primary)' }} />
            <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>Available for projects</span>
          </motion.div>

          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tight"
            variants={container}
          >
            <motion.span 
              className="block"
              style={{ color: 'var(--text-primary)' }}
              variants={item}
            >
              Joshua
            </motion.span>
            <motion.span 
              className="block gradient-text"
              variants={item}
            >
              Raidens
            </motion.span>
          </motion.h1>

          <motion.p
            className="mt-8 text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
            variants={item}
          >
            Developer. Guitarist. Music Producer. Creative. Athlete.
            <br />
            <span style={{ color: 'var(--text-tertiary)' }}>
              I build interactive digital experiences that feel alive.
            </span>
          </motion.p>

          <motion.div
            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
            variants={container}
          >
            <motion.a
              href="#projects"
              className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-2xl overflow-hidden"
              style={{ 
                background: 'linear-gradient(to right, var(--accent-primary), var(--accent-secondary))',
                color: 'var(--bg-primary)'
              }}
              variants={item}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10">View My Work</span>
            </motion.a>

            <motion.a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-medium glass rounded-2xl"
              style={{ color: 'var(--text-primary)' }}
              variants={item}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Get In Touch
            </motion.a>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown className="w-6 h-6" style={{ color: 'var(--text-tertiary)' }} />
        </motion.div>
        <span className="text-xs uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>Scroll to explore</span>
      </motion.div>
    </section>
  );
};

export default Hero;
