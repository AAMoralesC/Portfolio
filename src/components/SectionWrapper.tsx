import type { ReactNode } from "react";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

interface Props {
  id: string;
  headingId: string;
  className?: string;
  children: ReactNode;
}

export default function SectionWrapper({ id, headingId, className, children }: Props) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      ref={ref}
      className={`min-h-screen scroll-mt-20 pt-20 pb-16 md:py-24 flex items-center justify-start md:justify-center
                 px-5 sm:px-8 ${className ?? ""}`.trim()}
    >
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 1, y: 60, scale: 0.97 }}
        animate={
          shouldReduceMotion || isInView
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 1, y: 60, scale: 0.97 }
        }
        transition={{
          duration: shouldReduceMotion ? 0 : 1.0,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="w-full max-w-5xl min-w-0"
      >
        {children}
      </motion.div>
    </section>
  );
}