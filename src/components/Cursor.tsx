import { motion, useSpring, motionValue } from "framer-motion";
import { useState, useEffect } from "react";

interface CursorProps {
  showText?: boolean;
}

const Cursor = ({ showText = false }: CursorProps) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorText, setCursorText] = useState("");
  const [cursorVariant, setCursorVariant] = useState<"default" | "text" | "hover">("default");
  const [isClicking, setIsClicking] = useState(false);

  // Spring configuration for smooth cursor movement
  const springConfig = { damping: 50, stiffness: 500, restDelta: 0.001 };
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

    const mouseDown = () => setIsClicking(true);
    const mouseUp = () => setIsClicking(false);

    window.addEventListener("mousemove", mouseMove);
    window.addEventListener("mousedown", mouseDown);
    window.addEventListener("mouseup", mouseUp);

    return () => {
      window.removeEventListener("mousemove", mouseMove);
      window.removeEventListener("mousedown", mouseDown);
      window.removeEventListener("mouseup", mouseUp);
    };
  }, []);

  // Update spring values
  useEffect(() => {
    cursorX.set(mousePosition.x);
    cursorY.set(mousePosition.y);
  }, [mousePosition, cursorX, cursorY]);

  // Reset cursor state
  const resetCursor = () => {
    setCursorText("");
    setCursorVariant("default");
  };

  // Variants for cursor states
  const cursorVariants = {
    default: {
      width: 16,
      height: 16,
      backgroundColor: "rgba(255, 255, 255, 0.8)",
      mixBlendMode: "difference" as const,
      borderRadius: "50%"
    },
    text: {
      width: 16,
      height: 16,
      backgroundColor: "rgba(255, 255, 255, 0.4)",
      mixBlendMode: "difference" as const,
      borderRadius: "50%"
    },
    hover: {
      width: 40,
      height: 40,
      backgroundColor: "rgba(255, 255, 255, 0.1)",
      mixBlendMode: "difference" as const,
      borderRadius: "50%",
      border: "1px solid rgba(255, 255, 255, 0.3)"
    }
  };

  const currentVariant = isClicking ? "text" : cursorVariant;

  return (
    <>
      {/* Cursor Follower */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-50"
        style={{
          x: cursorX,
          y: cursorY
        }}
        initial={cursorVariants.default}
        animate={cursorVariants[currentVariant]}
        transition={{
          type: "spring",
          damping: 50,
          stiffness: 500
        }}
      />

      {/* Cursor Text (optional) */}
      {showText && cursorText && (
        <motion.div
          className="fixed top-0 left-0 pointer-events-none z-50 text-white text-xs whitespace-nowrap"
          style={{
            x: cursorX,
            y: motionValue(mousePosition.y - 40)
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {cursorText}
        </motion.div>
      )}

      {/* Provide cursor state to children via context or props */}
      <CursorContext.Provider value={{ setCursorText, setCursorVariant, resetCursor }}>
        {/* This would wrap the app, but we'll handle it differently */}
      </CursorContext.Provider>
    </>
  );
};

// Create a simple context for cursor state
import { createContext, useContext } from "react";

interface CursorContextType {
  setCursorText: (text: string) => void;
  setCursorVariant: (variant: "default" | "text" | "hover") => void;
  resetCursor: () => void;
}

const CursorContext = createContext<CursorContextType>({
  setCursorText: () => {},
  setCursorVariant: () => {},
  resetCursor: () => {}
});

export const useCursor = () => useContext(CursorContext);

export const CursorProvider = ({ children }: { children: React.ReactNode }) => {
  const [cursorText, setCursorText] = useState("");
  const [, setCursorVariant] = useState<"default" | "text" | "hover">("default");

  const resetCursor = () => {
    setCursorText("");
    setCursorVariant("default");
  };

  return (
    <CursorContext.Provider value={{ setCursorText, setCursorVariant, resetCursor }}>
      {children}
      <Cursor showText={!!cursorText} />
    </CursorContext.Provider>
  );
};

export default Cursor;
