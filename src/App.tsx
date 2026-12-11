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

          <div id="hero" className="min-h-screen scroll-mt-20">
            <SectionWrapper>
              <Hero />
            </SectionWrapper>
          </div>

          <div id="about" className="min-h-screen scroll-mt-20">
            <SectionWrapper>
              <About />
            </SectionWrapper>
          </div>

          <div id="experience" className="min-h-screen scroll-mt-20">
            <SectionWrapper>
              <Experience />
            </SectionWrapper>
          </div>

          <div id="skills" className="min-h-screen scroll-mt-20">
            <SectionWrapper>
              <Skills />
            </SectionWrapper>
          </div>

          <div id="certifications" className="min-h-screen scroll-mt-20">
            <SectionWrapper>
              <Certifications />
            </SectionWrapper>
          </div>

          <div id="projects" className="min-h-screen scroll-mt-20">
            <SectionWrapper>
              <Projects />
            </SectionWrapper>
          </div>

          <div id="contact" className="min-h-screen scroll-mt-20">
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