import { useState, useEffect } from "react";
import { motionValue, useSpring } from "framer-motion";

interface CursorState {
  x: number;
  y: number;
}

export const useCursor = () => {
  const [mousePosition, setMousePosition] = useState<CursorState>({ x: 0, y: 0 });
  const [cursorText, setCursorText] = useState<string>("");
  const [cursorVariant, setCursorVariant] = useState<"default" | "text" | "hover">("default");

  // Smooth spring for cursor follower
  const springConfig = { damping: 50, stiffness: 500 };
  const cursorX = useSpring(motionValue(0), springConfig);
  const cursorY = useSpring(motionValue(0), springConfig);

  // Track mouse movement
  useEffect(() => {
    const mouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };

    window.addEventListener("mousemove", mouseMove);
    return () => window.removeEventListener("mousemove", mouseMove);
  }, []);

  // Update spring values when mouse moves
  useEffect(() => {
    cursorX.set(mousePosition.x);
    cursorY.set(mousePosition.y);
  }, [mousePosition, cursorX, cursorY]);

  // Reset cursor text and variant
  const resetCursor = () => {
    setCursorText("");
    setCursorVariant("default");
  };

  // Set cursor text
  const setText = (text: string) => {
    setCursorText(text);
    setCursorVariant("text");
  };

  // Set cursor variant
  const setVariant = (variant: "default" | "text" | "hover") => {
    setCursorVariant(variant);
  };

  return {
    x: cursorX,
    y: cursorY,
    mousePosition,
    cursorText,
    cursorVariant,
    setText,
    setVariant,
    resetCursor
  };
};

// Simplified cursor hook for basic follower
export const useSimpleCursor = () => {
  const [mousePosition, setMousePosition] = useState<CursorState>({ x: 0, y: 0 });
  const cursorX = useSpring(motionValue(0), { damping: 50, stiffness: 500 });
  const cursorY = useSpring(motionValue(0), { damping: 50, stiffness: 500 });

  useEffect(() => {
    const mouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };

    window.addEventListener("mousemove", mouseMove);
    return () => window.removeEventListener("mousemove", mouseMove);
  }, []);

  useEffect(() => {
    cursorX.set(mousePosition.x);
    cursorY.set(mousePosition.y);
  }, [mousePosition, cursorX, cursorY]);

  return { x: cursorX, y: cursorY };
};
