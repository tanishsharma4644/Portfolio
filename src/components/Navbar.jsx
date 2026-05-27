import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="fixed top-6 left-0 w-full z-[100] px-6 flex justify-center pointer-events-none">
      <nav className="pointer-events-auto glass-panel rounded-full flex justify-between items-center px-6 md:px-8 py-3 w-full max-w-5xl shadow-glass transition-all duration-300">
        {/* Logo */}
        <a href="#" className="font-display font-bold text-xl tracking-wide text-primary">
          TS<span className="text-accent">.</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex gap-6">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="font-body text-sm font-medium text-secondary hover:text-primary transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>
          
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20">
            <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span className="font-body text-xs font-semibold text-accent tracking-wide">
              Open to work
            </span>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-primary text-xl p-1"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            className="absolute top-[70px] left-6 right-6 pointer-events-auto glass-panel rounded-2xl p-6 flex flex-col gap-4 md:hidden shadow-soft"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="font-body text-base font-medium text-secondary hover:text-primary transition-colors p-2 rounded-lg hover:bg-white/5"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
