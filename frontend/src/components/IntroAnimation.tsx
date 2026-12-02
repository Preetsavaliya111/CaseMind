// src/components/IntroAnimation.tsx
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function IntroAnimation({ onComplete }: { onComplete: () => void }) {
  const [show, setShow] = useState(true);

  // Respect prefers-reduced-motion
  const reduceMotion = typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (reduceMotion) {
      // Skip animation immediately
      setShow(false);
      onComplete();
      return;
    }
    const timer = setTimeout(() => {
      setShow(false);
      onComplete();
    }, 2500); // 2.5s intro
    return () => clearTimeout(timer);
  }, [reduceMotion, onComplete]);

  // Simple animated logo with neon lines
  const logoVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.8 } },
  };
  const lineVariants = {
    hidden: { opacity: 0, pathLength: 0 },
    visible: { opacity: 1, pathLength: 1, transition: { duration: 1.2, ease: 'easeInOut' } },
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center bg-black z-50"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.5 } }}
        >
          <motion.div
            className="relative flex flex-col items-center"
            initial="hidden"
            animate="visible"
            variants={logoVariants}
          >
            {/* Simple wordmark */}
            <div className="text-4xl font-display text-[var(--primary)] tracking-wider neon-glow">
              CaseMind
            </div>
            {/* Animated connecting lines */}
            <svg width="200" height="100" className="mt-4" viewBox="0 0 200 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <motion.path
                d="M10 90 C 60 10, 140 10, 190 90"
                stroke="hsl(var(--primary))"
                strokeWidth="2"
                strokeLinecap="round"
                variants={lineVariants}
                initial="hidden"
                animate="visible"
              />
            </svg>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
