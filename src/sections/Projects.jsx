import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects } from '../data/projects';
import { FiArrowUpRight, FiGithub, FiExternalLink } from 'react-icons/fi';
import { TiltCard } from '../components/TiltCard';

gsap.registerPlugin(ScrollTrigger);

export const Projects = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    
    if (isDesktop && sectionRef.current && trackRef.current) {
      const totalWidth = trackRef.current.scrollWidth - window.innerWidth;

      const ctx = gsap.context(() => {
        gsap.to(trackRef.current, {
          x: -totalWidth,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            pin: true,
            scrub: 1,
            end: () => `+=${totalWidth}`,
            invalidateOnRefresh: true,
          }
        });
      }, sectionRef);

      return () => ctx.revert();
    }
  }, []);

  return (
    <section 
      id="projects" 
      ref={sectionRef} 
      className="md:h-screen md:flex md:flex-col justify-center relative z-10 w-full overflow-hidden py-24 md:py-0"
    >
      <div className="px-6 md:px-12 mb-12 max-w-7xl mx-auto w-full md:absolute md:top-24 md:left-0">
        <h2 className="font-display font-bold text-4xl md:text-5xl text-primary mb-4 tracking-tight">
          What I've <span className="text-gradient">built.</span>
        </h2>
        <div className="w-16 h-1 bg-accent rounded-full"></div>
      </div>

      <div className="relative flex items-center md:h-full mt-8 md:mt-32">
        <div 
          ref={trackRef} 
          className="flex flex-col md:flex-row w-full md:w-max px-6 md:px-12 gap-8 md:gap-12"
        >
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="md:w-[60vw] lg:w-[45vw] flex"
            >
              <TiltCard
                className="glass-panel p-8 md:p-10 rounded-3xl border border-white/5 shadow-card hover:bg-white/[0.04] transition-all duration-300 flex flex-col justify-between group w-full"
              >
              <div className="flex flex-col">
                <div className="flex justify-between items-center mb-6">
                  <span className="px-3 py-1 bg-accent/10 text-accent rounded-full font-body text-xs font-semibold tracking-wide uppercase">
                    {project.tag}
                  </span>
                  <div className="font-display text-4xl text-white/5 font-bold">
                    0{i + 1}
                  </div>
                </div>
                
                <h3 className="font-display font-bold text-3xl text-primary mb-4 group-hover:text-accent transition-colors duration-300">
                  {project.title}
                </h3>
                
                <ul className="font-body text-base text-secondary leading-relaxed mb-8 max-w-lg list-disc pl-5 space-y-2">
                  {project.description.map((desc, idx) => (
                    <li key={idx}>{desc}</li>
                  ))}
                </ul>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.technologies.map(tech => (
                    <span 
                      key={tech}
                      className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-secondary font-body text-sm hover:text-primary transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 mt-auto">
                <a 
                  href={project.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-primary text-background rounded-full font-body font-semibold text-sm hover:scale-105 transition-transform"
                >
                  <FiExternalLink /> Live Site
                </a>
                <a 
                  href={project.githubLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 px-6 py-3 bg-white/5 text-primary rounded-full font-body font-semibold text-sm border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <FiGithub /> GitHub
                </a>
              </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
