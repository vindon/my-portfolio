"use client";

import { motion } from "framer-motion";

export function About() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto" id="about">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-8 tracking-tight">The Philosophy</h2>
        
        <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
          <p>
            I believe that the best customer experiences are invisible. They don't feel like interactions; they feel like magic. And behind that magic is rigorous data engineering, predictive analytics, and a deep understanding of human behavior.
          </p>
          <p>
            Over the past decade, I've bridged the gap between complex machine learning architectures and frontline business outcomes. I don't just build models—I build systems that drive revenue, reduce churn, and turn frustrated users into loyal advocates.
          </p>
          <p>
            Whether it's architecting a real-time event streaming platform or designing an AI agent that resolves support tickets with empathy, my focus is always on <strong className="text-foreground">measurable impact</strong>.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
