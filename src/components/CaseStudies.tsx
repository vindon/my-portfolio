"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { portfolioContent } from "@/data/content";
import { MouseEvent } from "react";

const { caseStudies } = portfolioContent;

function SpotlightCard({ study, index }: { study: any, index: number }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="group relative h-full rounded-3xl"
      onMouseMove={handleMouseMove}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              600px circle at ${mouseX}px ${mouseY}px,
              rgba(67, 56, 202, 0.15) 0%,
              transparent 40%
            )
          `,
        }}
      />
      <Link href={`/case-studies/${study.id}`} className="block h-full relative p-[1px]">
        <Card className="h-full flex flex-col bg-card/80 backdrop-blur-md border-border/50 transition-colors duration-500 relative overflow-hidden rounded-[calc(1.5rem-1px)] shadow-lg hover:shadow-xl hover:shadow-primary/5 hover:border-border">
          <div className="absolute top-0 right-0 p-6 opacity-0 translate-x-4 -translate-y-4 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-500">
            <ArrowUpRight className="h-7 w-7 text-primary" />
          </div>
          
          <CardHeader className="p-8">
            <div className="flex flex-wrap gap-2 mb-6">
              {study.tags.map((tag: string) => (
                <Badge key={tag} variant="secondary" className="bg-secondary/40 font-medium tracking-tight hover:bg-secondary transition-colors">
                  {tag}
                </Badge>
              ))}
            </div>
            <h3 className="text-2xl font-bold leading-tight group-hover:text-primary transition-colors duration-300">
              {study.title}
            </h3>
          </CardHeader>
          
          <CardContent className="flex-grow space-y-5 px-8 text-[15px] text-muted-foreground leading-relaxed">
            <div>
              <span className="font-semibold text-foreground">Problem:</span> {study.problem}
            </div>
            <div>
              <span className="font-semibold text-foreground">Approach:</span> {study.approach}
            </div>
          </CardContent>
          
          <CardFooter className="p-8 mt-auto border-t border-border/40 bg-muted/10">
            <div className="w-full flex items-center justify-between">
              <div>
                <div className="text-3xl font-black text-foreground tracking-tighter">{study.metrics.stat}</div>
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mt-1">{study.metrics.label}</div>
              </div>
              <div className="text-sm font-semibold text-primary flex items-center group-hover:underline underline-offset-4 decoration-2">
                Read full study
              </div>
            </div>
          </CardFooter>
        </Card>
      </Link>
    </motion.div>
  );
}

export function CaseStudies() {
  return (
    <section className="py-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="work">
      <div className="mb-20">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-black mb-6 tracking-tighter"
        >
          Featured Case Studies
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-muted-foreground text-xl max-w-3xl leading-relaxed"
        >
          Deep dives into complex problems, scalable architectures, and measurable business outcomes.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {caseStudies.map((study, index) => (
          <SpotlightCard key={study.id} study={study} index={index} />
        ))}
      </div>
    </section>
  );
}

