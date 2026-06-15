import { motion, useSpring } from "framer-motion";
import { useEffect, useState, createContext, useContext } from "react";

interface CursorContextType {
  mousePosition: { x: number; y: number };
  isHovering: boolean;
  cursorSize: number;
}

const CursorContext = createContext<CursorContextType>({
  mousePosition: { x: 0, y: 0 },
  isHovering: false,
  cursorSize: 20,
});

interface CursorSystemProps {
  children: React.ReactNode;
}

export const CursorSystem = ({ children }: CursorSystemProps) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [cursorSize, setCursorSize] = useState(20);

  const cursorX = useSpring(0, { damping: 25, stiffness: 500 });
  const cursorY = useSpring(0, { damping: 25, stiffness: 500 });
  const followerX = useSpring(0, { damping: 20, stiffness: 300 });
  const followerY = useSpring(0, { damping: 20, stiffness: 300 });

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const newX = e.clientX;
      const newY = e.clientY;
      
      setMousePosition({ x: newX, y: newY });
      cursorX.set(newX);
      cursorY.set(newY);
      
      setTimeout(() => {
        followerX.set(newX);
        followerY.set(newY);
      }, 50);
    };

    const onMouseDown = () => setCursorSize(15);
    const onMouseUp = () => setCursorSize(20);

    const onMouseEnter = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a, button, [data-hover="true"]')) {
        setIsHovering(true);
        setCursorSize(50);
      }
    };

    const onMouseLeave = () => {
      setIsHovering(false);
      setCursorSize(20);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseenter', onMouseEnter);
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [cursorX, cursorY, followerX, followerY]);

  return (
    <CursorContext.Provider value={{ mousePosition, isHovering, cursorSize }}>
      {children}
      
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[100] rounded-full mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
          width: cursorSize,
          height: cursorSize,
          backgroundColor: 'white',
        }}
        animate={{
          scale: isHovering ? 1.5 : 1,
        }}
        transition={{ duration: 0.2 }}
      />

      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[99] rounded-full border border-white/30"
        style={{
          x: followerX,
          y: followerY,
          width: 40,
          height: 40,
        }}
        animate={{
          scale: isHovering ? 1.3 : 1,
          borderColor: isHovering ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.3)',
        }}
        transition={{ duration: 0.3 }}
      />

      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[98] rounded-full blur-2xl"
        style={{
          x: cursorX,
          y: cursorY,
          width: 100,
          height: 100,
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.3) 0%, transparent 70%)',
        }}
        animate={{
          scale: isHovering ? 1.5 : 1,
        }}
        transition={{ duration: 0.4 }}
      />
    </CursorContext.Provider>
  );
};

export const useCursor = () => useContext(CursorContext);

export default CursorSystem;
