import { useState, useEffect, RefObject } from "react";
import { motionValue, useSpring } from "framer-motion";

interface MagneticConfig {
  strength?: number;
  springConfig?: {
    damping?: number;
    stiffness?: number;
  };
}

const defaultConfig: Required<MagneticConfig> = {
  strength: 0.3,
  springConfig: {
    damping: 20,
    stiffness: 300
  }
};

export const useMagnetic = (
  ref: RefObject<HTMLElement>,
  config: MagneticConfig = {}
) => {
  const { strength, springConfig } = { ...defaultConfig, ...config };
  
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [elementPosition, setElementPosition] = useState({ x: 0, y: 0, width: 0, height: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Create spring values for smooth movement
  const x = useSpring(motionValue(0), springConfig);
  const y = useSpring(motionValue(0), springConfig);

  // Calculate position based on mouse relative to element
  useEffect(() => {
    if (!isHovered || !ref.current) {
      x.set(0);
      y.set(0);
      return;
    }

    const centerX = elementPosition.x + elementPosition.width / 2;
    const centerY = elementPosition.y + elementPosition.height / 2;
    
    const relativeX = mousePosition.x - centerX;
    const relativeY = mousePosition.y - centerY;
    
    x.set(relativeX * strength);
    y.set(relativeY * strength);
  }, [mousePosition, isHovered, elementPosition, x, y, strength]);

  // Track element position and mouse
  useEffect(() => {
    if (!ref.current) return;

    const element = ref.current;
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseEnter = () => {
      const rect = element.getBoundingClientRect();
      setElementPosition({
        x: rect.left,
        y: rect.top,
        width: rect.width,
        height: rect.height
      });
      setIsHovered(true);
    };

    const handleMouseLeave = () => {
      setIsHovered(false);
    };

    element.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("mouseenter", handleMouseEnter);
    element.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      element.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("mouseenter", handleMouseEnter);
      element.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [ref]);

  // Generate style object
  const style = {
    x,
    y,
    willChange: "transform"
  };

  return {
    style,
    x,
    y,
    isHovered
  };
};

// Simpler magnetic hook for inline use
export const useSimpleMagnetic = (config: MagneticConfig = {}) => {
  const { strength = 0.3, springConfig = { damping: 20, stiffness: 300 } } = config;
  
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [elementInfo, setElementInfo] = useState({ x: 0, y: 0, width: 0, height: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const x = useSpring(motionValue(0), springConfig);
  const y = useSpring(motionValue(0), springConfig);

  useEffect(() => {
    if (!isHovered) {
      x.set(0);
      y.set(0);
      return;
    }

    const centerX = elementInfo.x + elementInfo.width / 2;
    const centerY = elementInfo.y + elementInfo.height / 2;
    
    const relativeX = mousePosition.x - centerX;
    const relativeY = mousePosition.y - centerY;
    
    x.set(relativeX * strength);
    y.set(relativeY * strength);
  }, [mousePosition, isHovered, elementInfo, x, y, strength]);

  const bind = {
    onMouseMove: (e: React.MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    },
    onMouseEnter: (e: React.MouseEvent) => {
      const target = e.currentTarget as HTMLElement;
      const rect = target.getBoundingClientRect();
      setElementInfo({
        x: rect.left,
        y: rect.top,
        width: rect.width,
        height: rect.height
      });
      setIsHovered(true);
    },
    onMouseLeave: () => {
      setIsHovered(false);
    }
  };

  return {
    style: { x, y, willChange: "transform" },
    bind,
    isHovered
  };
};
