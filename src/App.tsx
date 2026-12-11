import { lazy, Suspense } from "react";
import { LazyMotion, MotionConfig } from "framer-motion";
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
  <div className="min-h-screen" aria-hidden="true" />
);

function App() {
  return (
    <LazyMotion features={loadMotionFeatures} strict>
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
              <Suspense fallback={sectionFallback}>
                <SectionWrapper>
                  <About />
                </SectionWrapper>
              </Suspense>
            </div>

            <div id="experience" tabIndex={-1} className="min-h-screen scroll-mt-20 focus:outline-none">
              <Suspense fallback={sectionFallback}>
                <SectionWrapper>
                  <Experience />
                </SectionWrapper>
              </Suspense>
            </div>

            <div id="skills" tabIndex={-1} className="min-h-screen scroll-mt-20 focus:outline-none">
              <Suspense fallback={sectionFallback}>
                <SectionWrapper>
                  <Skills />
                </SectionWrapper>
              </Suspense>
            </div>

            <div id="certifications" tabIndex={-1} className="min-h-screen scroll-mt-20 focus:outline-none">
              <Suspense fallback={sectionFallback}>
                <SectionWrapper>
                  <Certifications />
                </SectionWrapper>
              </Suspense>
            </div>

            <div id="projects" tabIndex={-1} className="min-h-screen scroll-mt-20 focus:outline-none">
              <Suspense fallback={sectionFallback}>
                <SectionWrapper>
                  <Projects />
                </SectionWrapper>
              </Suspense>
            </div>

            <div id="contact" tabIndex={-1} className="min-h-screen scroll-mt-20 focus:outline-none">
              <Suspense fallback={sectionFallback}>
                <SectionWrapper>
                  <Contact />
                </SectionWrapper>
              </Suspense>
            </div>
          </div>
        </LanguageProvider>
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;