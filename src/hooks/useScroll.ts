import { useState, useEffect } from "react";
import { useScroll, useSpring, useTransform } from "framer-motion";

interface ScrollInfo {
  scrollY: number;
  scrollYProgress: number;
  direction: "up" | "down" | "none";
  isScrolling: boolean;
}

export const useScrollInfo = (): ScrollInfo => {
  const [scrollY, setScrollY] = useState(0);
  const [direction, setDirection] = useState<"up" | "down" | "none">("none");
  const [isScrolling, setIsScrolling] = useState(false);
  const [scrollYProgress, setScrollYProgress] = useState(0);

  useEffect(() => {
    let lastScrollY = 0;
    let scrollTimeout: NodeJS.Timeout;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const maxScroll = documentHeight - windowHeight;

      setScrollY(currentScrollY);
      setScrollYProgress(maxScroll > 0 ? currentScrollY / maxScroll : 0);
      setIsScrolling(true);

      // Determine direction
      if (currentScrollY > lastScrollY + 5) {
        setDirection("down");
      } else if (currentScrollY < lastScrollY - 5) {
        setDirection("up");
      }

      lastScrollY = currentScrollY;

      // Debounce scroll end
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        setIsScrolling(false);
        setDirection("none");
      }, 100);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return {
    scrollY,
    scrollYProgress,
    direction,
    isScrolling
  };
};

// Framer Motion scroll hook wrapper
export const useFramerScroll = () => {
  const { scrollYProgress, scrollY } = useScroll();
  const smoothScrollY = useSpring(scrollY, { damping: 100, stiffness: 400 });
  
  return {
    scrollYProgress,
    scrollY,
    smoothScrollY
  };
};

// Section visibility hook
export const useSectionVisibility = (
  threshold: number = 0.1,
  rootMargin: string = "-10% 0px -10% 0px"
) => {
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold, rootMargin }
    );

    // Observe all elements with data-section-id attribute
    document.querySelectorAll("[data-section-id]").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return {
    isVisible: (sectionId: string) => visibleSections.has(sectionId),
    visibleSections
  };
};

// Parallax hook
export const useParallax = (speed: number = 0.5) => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, (value) => value * speed);
  
  return { y };
};
