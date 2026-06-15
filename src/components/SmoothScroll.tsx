import { motion } from "framer-motion";
import { useState, useEffect, ReactNode } from "react";

interface SmoothScrollProps {
  children: ReactNode;
}

const SmoothScroll = ({ children }: SmoothScrollProps) => {
  const [scrollY, setScrollY] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);

  // Track scroll position
  useEffect(() => {
    let scrollTimeout: NodeJS.Timeout;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrollY(currentScrollY);
      setIsScrolling(true);

      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        setIsScrolling(false);
      }, 100);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top button
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative">
      {children}

      {/* Scroll to Top Button */}
      {scrollY > 500 && (
        <motion.button
          className="fixed bottom-8 right-8 z-40 w-14 h-14 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white/80 hover:bg-white/20 transition-colors"
          onClick={scrollToTop}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.3 }}
          whileHover={{ scale: 1.1, rotate: -90 }}
          whileTap={{ scale: 0.9 }}
        >
          <motion.span
            className="text-2xl"
            animate={{ rotate: scrollY > 1000 ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            ↑
          </motion.span>
        </motion.button>
      )}

      {/* Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 origin-left z-50"
        style={{ scaleX: scrollY / (document.documentElement.scrollHeight - window.innerHeight) }}
        initial={{ opacity: 0 }}
        animate={{ opacity: isScrolling ? 1 : 0.5 }}
        transition={{ duration: 0.3 }}
      />
    </div>
  );
};

export default SmoothScroll;
