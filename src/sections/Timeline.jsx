import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { timeline } from '../data/timeline';

export const Timeline = () => {
  const containerRef = useRef(null);
  const [fillHeight, setFillHeight] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const rect = containerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      const totalScroll = rect.height;
      const currentScroll = viewportHeight / 2 - rect.top; 
      
      let percentage = (currentScroll / totalScroll) * 100;
      percentage = Math.max(0, Math.min(100, percentage));
      
      setFillHeight(percentage);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="experience" className="px-6 md:px-12 py-24 max-w-7xl mx-auto w-full relative z-10">
      <div className="flex flex-col mb-16 items-center md:items-start text-center md:text-left">
        <h2 className="font-display font-bold text-4xl md:text-5xl text-primary mb-4 tracking-tight">
          The <span className="text-gradient">Journey.</span>
        </h2>
        <div className="w-16 h-1 bg-accent rounded-full"></div>
      </div>

      <div className="max-w-[800px]">
        <div ref={containerRef} className="relative pl-6 md:pl-12">
          {/* Background Line */}
          <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-white/10 rounded-full"></div>
          
          {/* Animated Fill Line */}
          <div 
            className="absolute left-0 top-0 w-[2px] bg-accent rounded-full transition-all duration-150 ease-out z-[1] shadow-glow"
            style={{ height: `${fillHeight}%` }}
          ></div>

          {timeline.map((item, i) => {
            const isActive = true; 
            
            return (
              <motion.div
                key={item.year + i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative pb-12 pl-8 grid grid-cols-1 md:grid-cols-[140px_1fr] gap-4 md:gap-8 last:pb-0"
              >
                {/* Glow Dot */}
                <div 
                  className={`absolute left-[-5px] top-[8px] w-3 h-3 rounded-full z-[2] transition-colors duration-300 ${
                    isActive ? 'bg-accent shadow-glow' : 'bg-white/20'
                  }`}
                  style={{ transform: 'translateX(-0.5px)' }} 
                ></div>

                {/* Year */}
                <div className="font-mono text-sm font-semibold text-accent/80 pt-1">
                  {item.year}
                </div>

                {/* Content */}
                <div className="glass-panel p-6 rounded-2xl border border-white/5 hover:bg-white/[0.03] transition-colors">
                  <h3 className="font-display font-bold text-xl text-primary mb-2">
                    {item.title}
                  </h3>
                  <p className="font-body text-secondary leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
