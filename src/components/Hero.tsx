"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar } from "lucide-react";
import { useAnimatedNumber } from "@/hooks/use-animated-number";
import { portfolioContent } from "@/data/content";

function AnimatedMetric({ value, suffix = "", label }: { value: number, suffix?: string, label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const animatedValue = useAnimatedNumber(ref, value);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center space-y-1">
      <span className="text-4xl md:text-5xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-foreground to-foreground/60">
        {animatedValue}{suffix}
      </span>
      <span className="text-sm text-muted-foreground uppercase tracking-widest font-semibold">{label}</span>
    </div>
  );
}

export function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative flex flex-col items-center justify-center min-h-screen text-center px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Sleek Light Grid Background */}
      <div className="absolute inset-0 z-[-1] bg-[linear-gradient(to_right,#4338CA0D_1px,transparent_1px),linear-gradient(to_bottom,#4338CA0D_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
      
      {/* Vibrant Indigo Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/15 rounded-full blur-[120px] -z-10 opacity-80 pointer-events-none" />

      <motion.div
        style={{ y: y1, opacity }}
        className="space-y-8 max-w-5xl w-full pt-20"
      >
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center rounded-full border border-border/50 bg-background/50 backdrop-blur-sm px-4 py-1.5 text-sm font-medium shadow-sm"
        >
          <span className="relative flex h-2.5 w-2.5 mr-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
          </span>
          Available for consulting engagements
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-6xl sm:text-7xl md:text-8xl font-black tracking-tighter leading-[1.1]"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground via-foreground/90 to-foreground/50">
            AI-Powered
          </span>
          <br /> CX Strategist
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-medium"
        >
          I build high-performance customer experiences powered by AI, analytics, and deep telecom strategy. Turning complex data into measurable business impact.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-8"
        >
          <div className="relative group w-full sm:w-auto">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/50 to-primary/30 rounded-full blur opacity-0 group-hover:opacity-100 transition duration-500"></div>
            <Button size="lg" className="relative rounded-full w-full sm:w-auto text-base font-semibold px-8 h-14 shadow-lg">
              View Work
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1.5" />
            </Button>
          </div>
          <Button size="lg" variant="outline" className="rounded-full w-full sm:w-auto text-base font-semibold px-8 h-14 border-border/50 bg-background/50 backdrop-blur-sm hover:bg-muted/50">
            <Calendar className="mr-2 h-5 w-5" />
            Book a Call
          </Button>
        </motion.div>
      </motion.div>

      {/* Animated Metrics */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-32 w-full max-w-6xl mx-auto border-t border-border/40 pt-12"
      >
        {portfolioContent.hero.metrics.map((metric, idx) => (
          <AnimatedMetric key={idx} value={metric.value} suffix={metric.suffix} label={metric.label} />
        ))}
      </motion.div>
    </section>
  );
}
