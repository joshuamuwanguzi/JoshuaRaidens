import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import {
  Hero,
  Navigation,
  About,
  Skills,
  Projects,
  Gallery,
  Music,
  Experience,
  Contact,
  Newsletter,
} from "./components";
import { MissionVision, Services, Testimonials, FAQ } from "./components/sections";
import { useLenis } from "./hooks/useLenis";
import { useTheme } from "./hooks/useTheme";
import { ArrowUp, MessageCircle, Settings } from "lucide-react";
import AnimatedBackground from "./components/interactive/AnimatedBackground";
import { CursorSystem } from "./components/interactive/CursorSystem";
import ChatWidget from "./components/ChatWidget";
import AdminDashboard from "./components/admin/AdminDashboard";
import { storage } from "./services/storage";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [showChat, setShowChat] = useState(false);
  useLenis();
  const { isLoaded } = useTheme();

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 800);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track page view
  useEffect(() => {
    storage.trackPageView(window.location.pathname);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (isLoading || !isLoaded) {
    return (
      <motion.div
        className="fixed inset-0 flex items-center justify-center z-50"
        style={{ backgroundColor: 'var(--bg-primary)' }}
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center">
          <motion.div
            className="relative w-32 h-32 mx-auto mb-8"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="absolute inset-0 rounded-full border-2"
              style={{ borderColor: 'var(--accent-primary)' }}
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute inset-4 rounded-full border-2"
              style={{ borderColor: 'var(--accent-secondary)' }}
              animate={{ rotate: -360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute inset-8 rounded-full border-2"
              style={{ borderColor: 'var(--accent-tertiary)' }}
              animate={{ rotate: 360 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <span className="text-2xl font-bold gradient-text">JR</span>
            </motion.div>
          </motion.div>
          
          <motion.p
            className="text-sm"
            style={{ color: 'var(--text-secondary)' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            Building your experience...
          </motion.p>
          
          <motion.div
            className="mt-6 w-48 h-1 rounded-full overflow-hidden mx-auto"
            style={{ backgroundColor: 'var(--bg-tertiary)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <motion.div
              className="h-full"
              style={{ background: 'linear-gradient(to right, var(--accent-primary), var(--accent-secondary))' }}
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 2 }}
            />
          </motion.div>
        </div>
      </motion.div>
    );
  }

  return (
    <CursorSystem>
      <motion.div
        className="min-h-screen relative"
        style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <AnimatedBackground />
        <Navigation />
        <main className="relative z-10">
          <Hero />
          <MissionVision />
          <About />
          <Services />
          <Skills />
          <Projects />
          <Gallery />
          <Music />
          <Testimonials />
          <Experience />
          <FAQ />
          <Newsletter />
          <Contact />
        </main>

        {/* Admin Button */}
        <motion.button
          className="fixed bottom-8 left-8 z-40 w-12 h-12 rounded-full glass-strong flex items-center justify-center"
          onClick={() => setShowAdmin(true)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          title="Admin Dashboard"
        >
          <Settings className="w-5 h-5" style={{ color: 'var(--text-primary)' }} />
        </motion.button>

        {/* Chat Widget Toggle */}
        <motion.button
          className="fixed bottom-8 right-8 z-40 w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
          style={{ background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))' }}
          onClick={() => setShowChat(!showChat)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <MessageCircle className="w-5 h-5 text-white" />
        </motion.button>

        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              className="fixed bottom-24 right-8 z-40 w-12 h-12 rounded-full glass-strong flex items-center justify-center"
              onClick={scrollToTop}
              initial={{ opacity: 0, scale: 0.5, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: 20 }}
              whileHover={{ scale: 1.1, rotate: -90 }}
              whileTap={{ scale: 0.95 }}
            >
              <ArrowUp className="w-5 h-5" style={{ color: 'var(--text-primary)' }} />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Chat Widget */}
        {showChat && <ChatWidget />}

        {/* Admin Dashboard */}
        <AnimatePresence>
          {showAdmin && <AdminDashboard onClose={() => setShowAdmin(false)} />}
        </AnimatePresence>
      </motion.div>
    </CursorSystem>
  );
}

export default App;
