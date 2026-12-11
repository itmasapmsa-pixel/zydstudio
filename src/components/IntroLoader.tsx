import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { STUDIO_INFO } from '../data/studioData';

interface IntroLoaderProps {
  onComplete: () => void;
}

export function IntroLoader({ onComplete }: IntroLoaderProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = prefersReduced ? 300 : 1250;

    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, duration);

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050507] px-6"
          aria-label="Loading studio"
        >
          {/* Ambient radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-72 w-72 rounded-full bg-gradient-to-tr from-violet-600/25 via-blue-500/20 to-white/10 blur-3xl"
          />

          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex flex-col items-center text-center"
          >
            <p className="mb-3 font-mono text-xs tracking-[0.28em] text-blue-400 uppercase">
              Visual Post-Production & Design
            </p>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              {STUDIO_INFO.name}
            </h1>

            {/* Timeline sweep bar */}
            <div className="mt-7 h-0.5 w-52 overflow-hidden rounded-full bg-white/10 sm:w-64">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full bg-gradient-to-r from-violet-500 via-blue-500 to-white"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setVisible(false);
                onComplete();
              }}
              className="mt-6 text-xs font-medium text-zinc-400 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
            >
              Enter Studio
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
