import { useLenis } from './hooks/useLenis';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { MeshBackground } from './components/MeshBackground';
import { Preloader } from './components/Preloader';
import { TerminalOverlay } from './components/TerminalOverlay';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { Timeline } from './sections/Timeline';
import { Contact } from './sections/Contact';

function App() {
  useLenis();

  return (
    <>
      <Preloader />
      <TerminalOverlay />
      <CustomCursor />
      <ScrollProgress />
      <MeshBackground />
      
      <div className="relative z-10 w-full max-w-[1920px] mx-auto bg-transparent">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Timeline />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
