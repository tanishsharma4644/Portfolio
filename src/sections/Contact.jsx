import { motion } from 'framer-motion';

export const Contact = () => {
  const contactInfo = [
    { label: "Email", value: "tanishsharma8869@gmail.com", href: "mailto:tanishsharma8869@gmail.com" },
    { label: "Phone", value: "+91-9888064244", href: "tel:+919888064244" },
    { label: "LinkedIn", value: "tanish-sharma4", href: "https://www.linkedin.com/in/tanish-sharma4/" },
    { label: "GitHub", value: "tanishsharma4644", href: "https://github.com/tanishsharma4644" },
    { label: "Location", value: "Bengaluru / Remote", href: null },
  ];

  return (
    <section id="contact" className="px-6 md:px-12 py-24 max-w-7xl mx-auto w-full relative z-10">
      <div className="flex flex-col mb-16 items-center text-center">
        <h2 className="font-display font-bold text-4xl md:text-5xl text-primary mb-4 tracking-tight">
          Let's Build <span className="text-gradient">Together.</span>
        </h2>
        <div className="w-16 h-1 bg-accent rounded-full"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        {/* Left Column */}
        <div className="flex flex-col gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="glass-panel p-8 rounded-3xl border border-white/5"
          >
            <h3 className="font-display text-2xl font-bold mb-8 text-primary">Get in Touch</h3>
            <div className="flex flex-col gap-4">
              {contactInfo.map((info, i) => {
                const Wrapper = info.href ? 'a' : 'div';
                return (
                  <motion.div
                    key={info.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                  >
                    <Wrapper
                      href={info.href}
                      target={info.href?.startsWith('http') ? '_blank' : undefined}
                      rel={info.href?.startsWith('http') ? 'noreferrer' : undefined}
                      className="group flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 p-4 rounded-2xl hover:bg-white/5 transition-colors duration-200 cursor-pointer"
                    >
                      <span className="font-body font-semibold text-sm text-secondary w-24">
                        {info.label}
                      </span>
                      <span className="font-body text-base text-primary group-hover:text-accent transition-colors duration-200">
                        {info.value}
                      </span>
                    </Wrapper>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Right Column - Form */}
        <motion.form 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-panel p-8 rounded-3xl border border-white/5 flex flex-col gap-6 w-full"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="flex flex-col gap-2">
            <label className="font-body text-sm font-semibold text-secondary">
              Name
            </label>
            <input 
              type="text" 
              placeholder="Your name"
              className="bg-black/20 border border-white/10 rounded-xl text-primary font-body text-base px-4 py-3 outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-200 placeholder:text-white/20"
            />
          </div>
          
          <div className="flex flex-col gap-2">
            <label className="font-body text-sm font-semibold text-secondary">
              Email
            </label>
            <input 
              type="email" 
              placeholder="hello@example.com"
              className="bg-black/20 border border-white/10 rounded-xl text-primary font-body text-base px-4 py-3 outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-200 placeholder:text-white/20"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="font-body text-sm font-semibold text-secondary">
              Message
            </label>
            <textarea 
              placeholder="Tell me about your project..."
              className="bg-black/20 border border-white/10 rounded-xl text-primary font-body text-base px-4 py-3 outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all duration-200 placeholder:text-white/20 h-32 resize-none"
            />
          </div>

          <button 
            type="submit"
            className="w-full sm:w-auto bg-primary text-background font-body font-semibold text-sm px-8 py-4 rounded-xl shadow-[0_0_20px_rgba(244,244,245,0.2)] transition-transform duration-200 hover:-translate-y-1 mt-2"
          >
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
};
