import { motion } from 'framer-motion';
import { skills } from '../data/skills';

export const Skills = () => {
  return (
    <section id="skills" className="px-6 md:px-12 py-24 max-w-7xl mx-auto w-full relative z-10">
      <div className="flex flex-col mb-16 items-center text-center">
        <h2 className="font-display font-bold text-4xl md:text-5xl text-primary mb-4 tracking-tight">
          The <span className="text-gradient">Stack.</span>
        </h2>
        <div className="w-16 h-1 bg-accent rounded-full"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
      >
        {Object.entries(skills).map(([category, items], i) => (
          <div key={category} className="glass-panel p-6 rounded-2xl border border-white/5 shadow-card hover:bg-white/[0.03] transition-colors duration-300">
            <h3 className="font-body font-bold text-lg text-primary mb-6 capitalize flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent"></span>
              {category.toLowerCase()}
            </h3>
            
            <div className="flex flex-wrap gap-2">
              {items.map((skill) => (
                <div 
                  key={skill.name}
                  className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-accent/50 hover:bg-accent/10 transition-colors duration-200 cursor-default flex items-center gap-2"
                >
                  <span className="font-body text-sm font-medium text-secondary hover:text-primary transition-colors duration-200">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
};
