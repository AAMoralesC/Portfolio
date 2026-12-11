import { MotionConfig } from "framer-motion";
import SectionWrapper from "./components/SectionWrapper";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";
import Projects from "./components/Projects";
import Navbar from "./components/Navbar";
import Contact from "./components/Contact";
import { LanguageProvider } from "./context/LanguageContext";

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <div
          className="min-h-screen relative
                     bg-white dark:bg-zinc-950 text-black dark:text-white transition-colors duration-500"
        >
          {/* ThemeToggle integrado en Navbar */}
          <Navbar />

          <div id="hero" tabIndex={-1} className="min-h-screen scroll-mt-20 focus:outline-none">
            <SectionWrapper>
              <Hero />
            </SectionWrapper>
          </div>

          <div id="about" tabIndex={-1} className="min-h-screen scroll-mt-20 focus:outline-none">
            <SectionWrapper>
              <About />
            </SectionWrapper>
          </div>

          <div id="experience" tabIndex={-1} className="min-h-screen scroll-mt-20 focus:outline-none">
            <SectionWrapper>
              <Experience />
            </SectionWrapper>
          </div>

          <div id="skills" tabIndex={-1} className="min-h-screen scroll-mt-20 focus:outline-none">
            <SectionWrapper>
              <Skills />
            </SectionWrapper>
          </div>

          <div id="certifications" tabIndex={-1} className="min-h-screen scroll-mt-20 focus:outline-none">
            <SectionWrapper>
              <Certifications />
            </SectionWrapper>
          </div>

          <div id="projects" tabIndex={-1} className="min-h-screen scroll-mt-20 focus:outline-none">
            <SectionWrapper>
              <Projects />
            </SectionWrapper>
          </div>

          <div id="contact" tabIndex={-1} className="min-h-screen scroll-mt-20 focus:outline-none">
            <SectionWrapper>
              <Contact />
            </SectionWrapper>
          </div>
        </div>
      </LanguageProvider>
    </MotionConfig>
  );
}

export default App;