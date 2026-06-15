import { useState, useEffect, RefObject } from "react";
import { motionValue, useSpring } from "framer-motion";

interface TiltConfig {
  maxRotation?: number;
  perspective?: number;
  springConfig?: {
    damping?: number;
    stiffness?: number;
  };
}

const defaultConfig: Required<TiltConfig> = {
  maxRotation: 10,
  perspective: 1000,
  springConfig: {
    damping: 50,
    stiffness: 400
  }
};

export const useTilt = (
  ref: RefObject<HTMLElement>,
  config: TiltConfig = {}
) => {
  const { maxRotation, perspective, springConfig } = { ...defaultConfig, ...config };
  
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Create spring values for smooth rotation
  const rotateX = useSpring(motionValue(0), springConfig);
  const rotateY = useSpring(motionValue(0), springConfig);

  // Calculate rotation based on mouse position relative to element
  useEffect(() => {
    if (!ref.current || !isHovered) {
      rotateX.set(0);
      rotateY.set(0);
      return;
    }

    const element = ref.current;
    const rect = element.getBoundingClientRect();
    
    // Calculate center of element
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Calculate relative position (-1 to 1)
    const relativeX = (mousePosition.x - centerX) / (rect.width / 2);
    const relativeY = (mousePosition.y - centerY) / (rect.height / 2);
    
    // Set rotation values
    rotateX.set(relativeY * maxRotation * -1);
    rotateY.set(relativeX * maxRotation);
  }, [mousePosition, isHovered, ref, rotateX, rotateY, maxRotation]);

  // Track mouse movement
  useEffect(() => {
    if (!ref.current) return;

    const element = ref.current;
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };

    const handleMouseEnter = () => setIsHovered(true);
    const handleMouseLeave = () => {
      setIsHovered(false);
      rotateX.set(0);
      rotateY.set(0);
    };

    element.addEventListener("mousemove", handleMouseMove);
    element.addEventListener("mouseenter", handleMouseEnter);
    element.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      element.removeEventListener("mousemove", handleMouseMove);
      element.removeEventListener("mouseenter", handleMouseEnter);
      element.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [ref, rotateX, rotateY]);

  // Generate style object for the element
  const style = {
    transformPerspective: perspective,
    rotateX: rotateX,
    rotateY: rotateY,
    transition: "transform 0.1s ease-out",
    willChange: "transform"
  };

  return {
    style,
    isHovered,
    rotateX,
    rotateY
  };
};

// Simpler tilt hook without ref tracking
export const useSimpleTilt = (config: TiltConfig = {}) => {
  const { maxRotation = 10, springConfig = { damping: 50, stiffness: 400 } } = config;
  
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [elementSize, setElementSize] = useState({ width: 0, height: 0 });
  const [elementPosition, setElementPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const rotateX = useSpring(motionValue(0), springConfig);
  const rotateY = useSpring(motionValue(0), springConfig);

  useEffect(() => {
    if (!isHovered) {
      rotateX.set(0);
      rotateY.set(0);
      return;
    }

    const centerX = elementPosition.x + elementSize.width / 2;
    const centerY = elementPosition.y + elementSize.height / 2;
    
    const relativeX = (mousePosition.x - centerX) / (elementSize.width / 2);
    const relativeY = (mousePosition.y - centerY) / (elementSize.height / 2);
    
    rotateX.set(relativeY * maxRotation * -1);
    rotateY.set(relativeX * maxRotation);
  }, [mousePosition, isHovered, elementSize, elementPosition, rotateX, rotateY, maxRotation]);

  const bind = {
    onMouseMove: (e: React.MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    },
    onMouseEnter: (e: React.MouseEvent) => {
      const target = e.currentTarget as HTMLElement;
      const rect = target.getBoundingClientRect();
      setElementSize({ width: rect.width, height: rect.height });
      setElementPosition({ x: rect.left, y: rect.top });
      setIsHovered(true);
    },
    onMouseLeave: () => {
      setIsHovered(false);
    }
  };

  const style = {
    transformPerspective: 1000,
    rotateX: rotateX,
    rotateY: rotateY,
    willChange: "transform"
  };

  return { style, bind, isHovered };
};
