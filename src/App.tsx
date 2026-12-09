import { lazy, Suspense, useRef } from "react";
import { LazyMotion } from "framer-motion";
import SectionWrapper from "./components/SectionWrapper";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import { LanguageProvider } from "./context/LanguageContext";

const About = lazy(() => import("./components/About"));
const Experience = lazy(() => import("./components/Experience"));
const Skills = lazy(() => import("./components/Skills"));
const Certifications = lazy(() => import("./components/Certifications"));
const Projects = lazy(() => import("./components/Projects"));
const Contact = lazy(() => import("./components/Contact"));

const loadMotionFeatures = () =>
  import("./lib/domAnimation").then((mod) => mod.default);

const sectionFallback = (
  <div className="min-h-screen md:h-screen" aria-hidden="true" />
);

function App() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <LanguageProvider>
        <div
          ref={scrollRef}
          className="h-screen overflow-y-scroll md:snap-y md:snap-mandatory scroll-smooth relative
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
            <Suspense fallback={sectionFallback}>
              <SectionWrapper>
                <About />
              </SectionWrapper>
            </Suspense>
          </div>

          <div id="experience" className="snap-start min-h-screen md:h-screen">
            <Suspense fallback={sectionFallback}>
              <SectionWrapper>
                <Experience />
              </SectionWrapper>
            </Suspense>
          </div>

          <div id="skills" className="snap-start min-h-screen md:h-screen">
            <Suspense fallback={sectionFallback}>
              <SectionWrapper>
                <Skills />
              </SectionWrapper>
            </Suspense>
          </div>

          <div id="certifications" className="snap-start min-h-screen md:h-screen">
            <Suspense fallback={sectionFallback}>
              <SectionWrapper>
                <Certifications />
              </SectionWrapper>
            </Suspense>
          </div>

          <div id="projects" className="snap-start min-h-screen md:h-screen">
            <Suspense fallback={sectionFallback}>
              <SectionWrapper>
                <Projects />
              </SectionWrapper>
            </Suspense>
          </div>

          <div id="contact" className="snap-start min-h-screen md:h-screen">
            <Suspense fallback={sectionFallback}>
              <SectionWrapper>
                <Contact />
              </SectionWrapper>
            </Suspense>
          </div>
        </div>
      </LanguageProvider>
    </LazyMotion>
  );
}

export default App;