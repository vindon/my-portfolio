"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote: "Transformed our reactive retention strategy into a proactive, AI-driven machine. We saved millions in the first year alone.",
    author: "Sarah J.",
    role: "VP of Customer Success, Telecom Global",
    initials: "SJ"
  },
  {
    quote: "The rare ability to translate complex machine learning models into tangible business value and intuitive customer experiences.",
    author: "David M.",
    role: "Chief Operating Officer, DataWorks",
    initials: "DM"
  }
];

export function Proof() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-muted/30 rounded-3xl my-12" id="proof">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Trusted by Leaders</h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Delivering measurable results for enterprise clients and scaling startups.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <Card className="h-full bg-card border-border/50 shadow-sm relative overflow-hidden group">
              <div className="absolute top-4 right-4 text-primary/10 group-hover:text-primary/20 transition-colors">
                <Quote className="h-12 w-12" />
              </div>
              <CardContent className="p-8 flex flex-col h-full">
                <p className="text-lg leading-relaxed text-foreground mb-8 flex-grow relative z-10">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center gap-4 mt-auto">
                  <Avatar className="h-12 w-12 border-2 border-primary/20">
                    <AvatarFallback className="bg-primary/10 text-primary font-bold">{testimonial.initials}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-bold text-foreground">{testimonial.author}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Logo Placeholders */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
        className="mt-20 pt-10 border-t border-border/50"
      >
        <p className="text-center text-sm font-medium text-muted-foreground uppercase tracking-widest mb-8">
          Companies I've worked with
        </p>
        <div className="flex flex-wrap justify-center items-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {/* Using generic geometric shapes as logo placeholders */}
          <div className="text-xl font-black tracking-tighter flex items-center gap-2">
            <div className="w-6 h-6 rounded-sm bg-foreground transform rotate-45" /> LOGO_A
          </div>
          <div className="text-xl font-black tracking-tighter flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-foreground" /> LOGO_B
          </div>
          <div className="text-xl font-black tracking-tighter flex items-center gap-2">
            <div className="w-6 h-6 bg-foreground" /> LOGO_C
          </div>
          <div className="text-xl font-black tracking-tighter flex items-center gap-2">
            <div className="w-8 h-4 rounded-full bg-foreground" /> LOGO_D
          </div>
        </div>
      </motion.div>
    </section>
  );
}
