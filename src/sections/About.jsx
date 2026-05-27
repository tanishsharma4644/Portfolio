import { motion } from 'framer-motion';

export const About = () => {
  const stats = [
    { num: "4+", label: "Full-Stack\nProjects Shipped" },
    { num: "11+", label: "Technologies\nIn Stack" },
    { num: "7.5", label: "CGPA · Computer\nScience & Eng." },
    { num: "5+", label: "Certifications\nEarned" },
  ];

  return (
    <section id="about" className="px-6 md:px-12 py-24 max-w-7xl mx-auto w-full relative z-10">
      <div className="flex flex-col mb-16">
        <h2 className="font-display font-bold text-4xl md:text-5xl text-primary mb-4 tracking-tight">
          Building things that <span className="text-gradient">matter.</span>
        </h2>
        <div className="w-16 h-1 bg-accent rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-start">
        {/* Left Column */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="font-body text-lg text-secondary leading-relaxed space-y-6"
        >
          <p>
            I'm a software engineer pursuing a <span className="font-semibold text-primary">B.Tech CSE</span> at Lovely Professional University, driven by a passion for backend logic, responsive design, and systems that scale. Over the past few years, I've transitioned from competitive programming in C++ to building <span className="font-semibold text-primary">production-grade web systems</span>.
          </p>
          <p>
            My approach blends system-level thinking with modern design aesthetics. I focus on writing <span className="font-semibold text-primary">clean architecture</span> and high-performance APIs, ensuring the user experience is smooth from the database query all the way to the browser render. Currently, I am seeking opportunities to join a team where I can solve complex technical challenges and deliver impactful software.
          </p>
        </motion.div>

        {/* Right Column - Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.num}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-panel p-6 rounded-2xl flex flex-col justify-center items-start border border-white/5 shadow-card hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="font-display font-bold text-4xl lg:text-5xl text-primary mb-2">
                {stat.num}
              </div>
              <div className="font-body text-sm text-secondary leading-snug whitespace-pre-line font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
