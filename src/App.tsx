import { useRef } from "react";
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
          ref={scrollRef}
          className="h-screen overflow-y-scroll md:snap-y md:snap-mandatory motion-safe:scroll-smooth relative
                     bg-white dark:bg-zinc-950 text-black dark:text-white transition-colors duration-500"
        >
          {/* ThemeToggle integrado en Navbar */}
          <Navbar containerRef={scrollRef} />

          <div id="hero" className="snap-start min-h-screen md:h-screen">
            <SectionWrapper>
              <Hero />
            </SectionWrapper>
          </div>

          <div id="about" className="snap-start min-h-screen md:h-screen">
            <SectionWrapper>
              <About />
            </SectionWrapper>
          </div>

          <div id="experience" className="snap-start min-h-screen md:h-screen">
            <SectionWrapper>
              <Experience />
            </SectionWrapper>
          </div>

          <div id="skills" className="snap-start min-h-screen md:h-screen">
            <SectionWrapper>
              <Skills />
            </SectionWrapper>
          </div>

          <div id="certifications" className="snap-start min-h-screen md:h-screen">
            <SectionWrapper>
              <Certifications />
            </SectionWrapper>
          </div>

          <div id="projects" className="snap-start min-h-screen md:h-screen">
            <SectionWrapper>
              <Projects />
            </SectionWrapper>
          </div>

          <div id="contact" className="snap-start min-h-screen md:h-screen">
            <SectionWrapper>
              <Contact />
            </SectionWrapper>
          </div>
        </div>
      </LanguageProvider>
    </MotionConfig>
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
  );
}

export default App;