import { lazy, Suspense } from "react";
import { LazyMotion, MotionConfig } from "framer-motion";
import { MotionConfig } from "framer-motion";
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

            <div id="hero" className="min-h-screen scroll-mt-20">
              <SectionWrapper>
                <Hero />
              </SectionWrapper>
            </div>

            <div id="about" className="min-h-screen scroll-mt-20">
              <Suspense fallback={sectionFallback}>
                <SectionWrapper>
                  <About />
                </SectionWrapper>
              </Suspense>
            </div>

            <div id="experience" className="min-h-screen scroll-mt-20">
              <Suspense fallback={sectionFallback}>
                <SectionWrapper>
                  <Experience />
                </SectionWrapper>
              </Suspense>
            </div>

            <div id="skills" className="min-h-screen scroll-mt-20">
              <Suspense fallback={sectionFallback}>
                <SectionWrapper>
                  <Skills />
                </SectionWrapper>
              </Suspense>
            </div>

            <div id="certifications" className="min-h-screen scroll-mt-20">
              <Suspense fallback={sectionFallback}>
                <SectionWrapper>
                  <Certifications />
                </SectionWrapper>
              </Suspense>
            </div>

            <div id="projects" className="min-h-screen scroll-mt-20">
              <Suspense fallback={sectionFallback}>
                <SectionWrapper>
                  <Projects />
                </SectionWrapper>
              </Suspense>
            </div>

            <div id="contact" className="min-h-screen scroll-mt-20">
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