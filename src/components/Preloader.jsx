import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Preloader = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Prevent scrolling while preloader is active
    document.body.style.overflow = 'hidden';

    let current = 0;
    const interval = setInterval(() => {
      // Non-linear increment for a more natural feel
      current += Math.floor(Math.random() * 10) + 5;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setTimeout(() => {
          setIsVisible(false);
          document.body.style.overflow = '';
          if (onLoadingComplete) onLoadingComplete();
        }, 500); // short pause at 100%
      }
      setProgress(current);
    }, 80);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = '';
    };
  }, [onLoadingComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] bg-background flex flex-col justify-between p-8 md:p-16"
        >
          <div className="font-display font-bold text-2xl text-primary">
            TS<span className="text-accent">.</span>
          </div>

          <div className="self-end flex flex-col items-end">
            <div className="font-display font-bold text-[clamp(4rem,15vw,12rem)] leading-none text-primary mix-blend-difference flex">
              <span className="tabular-nums">{progress}</span>
              <span className="text-[0.4em] mb-auto mt-[0.2em] text-accent">%</span>
            </div>
            
            <div className="h-1 w-full max-w-sm bg-white/10 mt-4 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-accent"
                style={{ width: `${progress}%` }}
                transition={{ ease: "linear" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
