export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="flex flex-col md:flex-row justify-between items-center gap-4 px-6 md:px-12 py-8 border-t border-white/5 bg-transparent mt-12 w-full max-w-7xl mx-auto z-10 relative">
      <div className="font-body text-sm font-medium text-secondary/60">
        © 2026 Tanish Sharma — Designed with Intent.
      </div>
      
      <button 
        onClick={scrollToTop}
        className="font-body text-sm font-semibold text-accent hover:text-primary transition-colors duration-200"
      >
        &uarr; Back to top
      </button>
    </footer>
  );
};
