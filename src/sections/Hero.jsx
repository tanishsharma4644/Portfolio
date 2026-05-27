import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useMagnetic } from '../hooks/useMagnetic';

const TYPING_PHRASES = [
  "React & Node.js Developer",
  "Real-Time Systems",
  "MERN Stack Builder",
  "Open to Opportunities"
];

export const Hero = () => {
  const [typingText, setTypingText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const primaryBtnRef = useRef(null);
  
  useMagnetic(primaryBtnRef);

  useEffect(() => {
    let timer;
    const currentPhrase = TYPING_PHRASES[phraseIndex];
    
    if (isDeleting) {
      if (typingText === "") {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % TYPING_PHRASES.length);
      } else {
        timer = setTimeout(() => {
          setTypingText(currentPhrase.substring(0, typingText.length - 1));
        }, 35);
      }
    } else {
      if (typingText === currentPhrase) {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 1600);
      } else {
        timer = setTimeout(() => {
          setTypingText(currentPhrase.substring(0, typingText.length + 1));
        }, 75);
      }
    }
    
    return () => clearTimeout(timer);
  }, [typingText, isDeleting, phraseIndex]);

  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 pt-[15vh] pb-12 relative max-w-7xl mx-auto w-full">
      {/* Upper Area */}
      <div className="flex flex-col items-center md:items-start mb-16 text-center md:text-left z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8"
        >
          <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse"></span>
          <span className="font-body text-xs font-medium text-primary/80 uppercase tracking-wider">
            Portfolio 2026 — Bengaluru / Remote
          </span>
        </motion.div>

        <h1 className="font-display font-bold text-[clamp(4rem,10vw,8rem)] leading-[1.05] tracking-tight mb-4">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8, ease: "easeOut" }}
            className="text-primary"
          >
            Hi, I'm Tanish<span className="text-accent">.</span>
          </motion.div>
        </h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
          className="font-body text-[clamp(1.2rem,3vw,1.8rem)] text-secondary max-w-2xl leading-relaxed"
        >
          Full Stack Developer building <span className="text-primary">real-time systems</span>, clean APIs & <span className="text-primary">fast interfaces</span>.
        </motion.p>
      </div>

      {/* Bottom Area */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="flex flex-col md:flex-row items-center justify-between gap-8 z-10 w-full"
      >
        <div className="font-mono text-lg text-accent min-h-[2rem]">
          {typingText}<span className="animate-pulse">_</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 items-center w-full md:w-auto">
          <button 
            ref={primaryBtnRef}
            className="w-full sm:w-auto bg-primary text-background font-body font-semibold text-sm px-8 py-4 rounded-full shadow-[0_0_20px_rgba(244,244,245,0.2)] transition-transform duration-200 hover:scale-105"
            onClick={() => {
              document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
            }}
          >
            View Projects
          </button>
          
          <a 
            href="https://drive.google.com/file/d/1pYNTfeIIJoe82x02wVaa6-4J13z8bkmp/view?usp=sharing"
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto flex justify-center items-center gap-2 bg-transparent text-primary font-body font-medium text-sm px-8 py-4 rounded-full border border-border hover:bg-white/5 transition-colors duration-200"
          >
            Download CV
          </a>
        </div>
      </motion.div>
    </section>
  );
};
