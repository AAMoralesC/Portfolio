import { useRef } from "react";
import { motion } from "framer-motion";
import SectionWrapper from "./components/SectionWrapper";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";
import Projects from "./components/Projects";
import Navbar from "./components/Navbar";
import Contact from "./components/Contact";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import { translations } from "./i18n/translations";
import { ease } from "./lib/motion";

function AppContent() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();
  const a11y = translations.a11y[language];
  const footer = translations.footer[language];

  return (
    <div
      ref={scrollRef}
      className="h-screen overflow-y-scroll md:snap-y md:snap-mandatory scroll-smooth relative
                 bg-white dark:bg-zinc-950 text-black dark:text-white transition-colors duration-500"
    >
      <header>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60]
                     focus:px-4 focus:py-2 focus:rounded-xl focus:text-sm focus:font-medium
                     focus:bg-zinc-900 focus:text-white dark:focus:bg-white dark:focus:text-zinc-950
                     focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2
                     dark:focus:ring-offset-zinc-950"
        >
          {a11y.skip_to_content}
        </a>

        {/* ThemeToggle integrado en Navbar */}
        <Navbar containerRef={scrollRef} />
      </header>

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <SectionWrapper id="hero" headingId="hero-heading">
          <Hero />
        </SectionWrapper>

        <SectionWrapper id="about" headingId="about-heading">
          <About />
        </SectionWrapper>

        <SectionWrapper id="experience" headingId="experience-heading">
          <Experience />
        </SectionWrapper>

        <SectionWrapper id="skills" headingId="skills-heading">
          <Skills />
        </SectionWrapper>

        <SectionWrapper id="certifications" headingId="certifications-heading">
          <Certifications />
        </SectionWrapper>

        <SectionWrapper id="projects" headingId="projects-heading">
          <Projects />
        </SectionWrapper>

        <SectionWrapper id="contact" headingId="contact-heading">
          <Contact />
        </SectionWrapper>
      </main>

      <footer className="snap-end py-8 px-5 sm:px-8 border-t border-zinc-200/70 dark:border-zinc-800/80">
        <motion.div
          initial={{ opacity: 1, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease, delay: 0.1 }}
          className="max-w-5xl mx-auto flex justify-center"
        >
          <a
            href="#hero"
            id="back-to-top"
            className="group inline-flex flex-col items-center gap-2
                       text-xs font-medium text-zinc-400 dark:text-zinc-400
                       hover:text-indigo-500 dark:hover:text-indigo-400
                       transition-colors duration-300"
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="flex items-center justify-center w-10 h-10 rounded-full
                         border border-zinc-200 dark:border-zinc-700
                         group-hover:border-indigo-400 dark:group-hover:border-indigo-500
                         group-hover:bg-indigo-50 dark:group-hover:bg-indigo-900/20
                         transition-colors duration-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4"
                aria-hidden="true"
              >
                <path d="M18 15l-6-6-6 6" />
              </svg>
            </motion.div>
            <span>{footer.back_to_top}</span>
          </a>
        </motion.div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;