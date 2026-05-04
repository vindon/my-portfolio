"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { portfolioContent } from "@/data/content";

const { experiences } = portfolioContent;

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section className="py-32 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto" id="experience">
      <div className="mb-20">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-black mb-6 tracking-tighter"
        >
          Experience
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-muted-foreground text-xl leading-relaxed"
        >
          A track record of building scalable solutions and leading strategic transformations.
        </motion.p>
      </div>

      <div ref={containerRef} className="relative ml-3 md:ml-6 space-y-16">
        {/* Animated timeline line */}
        <motion.div 
          className="absolute left-0 top-3 bottom-0 w-px bg-primary origin-top z-0"
          style={{ scaleY }}
        />
        {/* Faded background line */}
        <div className="absolute left-0 top-3 bottom-0 w-px bg-border/50 z-[-1]" />

        {experiences.map((exp, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative pl-10 md:pl-16 group"
          >
            {/* Timeline dot */}
            <div className="absolute -left-[6px] top-2 h-3.5 w-3.5 rounded-full bg-background border-2 border-primary ring-4 ring-background z-10 transition-transform duration-500 group-hover:scale-150" />
            
            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-3">
              <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">{exp.role}</h3>
              <span className="text-sm font-bold text-muted-foreground mt-2 md:mt-0 bg-secondary/80 backdrop-blur-sm px-4 py-1.5 rounded-full w-fit border border-border/50">
                {exp.period}
              </span>
            </div>
            
            <div className="text-lg font-bold text-primary/80 mb-4 tracking-tight">
              {exp.company}
            </div>
            
            <p className="text-muted-foreground text-[15px] leading-relaxed max-w-2xl">
              {exp.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

