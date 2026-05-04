"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { portfolioContent } from "@/data/content";

const { skillCategories } = portfolioContent;

export function Skills() {
  return (
    <section className="py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="skills">
      <div className="text-center mb-20">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-black mb-6 tracking-tighter"
        >
          Capabilities
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-muted-foreground text-xl max-w-2xl mx-auto leading-relaxed"
        >
          A hybrid skill set combining technical depth with strategic business acumen.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {skillCategories.map((category, index) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="group p-8 rounded-3xl bg-card border border-border/50 shadow-sm hover:shadow-2xl hover:shadow-primary/5 hover:border-primary/20 transition-all duration-500 relative overflow-hidden"
          >
            {/* Background glow on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <h3 className="text-xl font-bold mb-6 text-foreground tracking-tight relative z-10">{category.title}</h3>
            <div className="flex flex-wrap gap-2.5 relative z-10">
              {category.skills.map(skill => (
                <Badge 
                  key={skill} 
                  variant="secondary" 
                  className="bg-secondary/60 hover:bg-primary hover:text-primary-foreground transition-colors duration-300 cursor-default text-sm font-medium py-1.5 px-3 rounded-full border border-border/50"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

