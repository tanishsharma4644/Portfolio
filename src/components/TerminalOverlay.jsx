import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const TerminalOverlay = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'output', text: 'Welcome to Tanish OS v1.0.0' },
    { type: 'output', text: 'Type "help" to see available commands.' }
  ]);
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Toggle on Ctrl + K or Cmd + K
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen(prev => !prev);
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (e) => {
    if (e.key === 'Enter') {
      const cmd = input.trim().toLowerCase();
      const newHistory = [...history, { type: 'input', text: `guest@tanish-os:~$ ${input}` }];
      
      switch (cmd) {
        case 'help':
          newHistory.push({ type: 'output', text: 'Commands: help, whoami, ls, clear, cat resume.pdf' });
          break;
        case 'whoami':
          newHistory.push({ type: 'output', text: 'Tanish Sharma - Full Stack Developer building real-time scalable systems.' });
          break;
        case 'ls':
          newHistory.push({ type: 'output', text: 'Nexus_Chat  Bookstore  Quick-Pick  Resume.pdf' });
          break;
        case 'cat resume.pdf':
          newHistory.push({ type: 'output', text: 'Opening resume... (just kidding, click the button in the Hero section!)' });
          break;
        case 'clear':
          setHistory([]);
          setInput('');
          return;
        case '':
          break;
        default:
          newHistory.push({ type: 'output', text: `Command not found: ${cmd}` });
      }
      
      setHistory(newHistory);
      setInput('');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[500] flex justify-center items-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        >
          <motion.div 
            initial={{ scale: 0.95, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 20 }}
            className="w-full max-w-2xl h-[400px] bg-[#0c0c0c] rounded-xl border border-white/10 shadow-2xl overflow-hidden flex flex-col font-mono"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center px-4 py-3 border-b border-white/10 bg-white/5">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 cursor-pointer" onClick={() => setIsOpen(false)}></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <div className="mx-auto text-xs text-white/40">guest@tanish-os: ~</div>
            </div>

            {/* Terminal Body */}
            <div ref={containerRef} className="flex-1 overflow-y-auto p-4 text-sm font-mono text-white/80 whitespace-pre-wrap">
              {history.map((line, i) => (
                <div key={i} className={`mb-1 ${line.type === 'input' ? 'text-accent' : 'text-white/60'}`}>
                  {line.text}
                </div>
              ))}
              
              <div className="flex items-center mt-2">
                <span className="text-accent mr-2">guest@tanish-os:~$</span>
                <input 
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleCommand}
                  className="flex-1 bg-transparent outline-none text-white/90"
                  autoComplete="off"
                  spellCheck="false"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
