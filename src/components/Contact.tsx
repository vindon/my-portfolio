"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Calendar } from "lucide-react";

export function Contact() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto" id="contact">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-card border border-border/50 rounded-3xl p-8 md:p-12 shadow-sm"
      >
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Let's Work Together</h2>
          <p className="text-muted-foreground text-lg">Looking for an AI strategist or CX consultant? Drop a message or book a time.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Form */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold mb-4">Send a Message</h3>
            <div className="space-y-4">
              <Input placeholder="Your Name" className="bg-background" />
              <Input type="email" placeholder="Email Address" className="bg-background" />
              <textarea 
                className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="How can I help you?"
              />
              <Button className="w-full text-base h-12" size="lg">
                <Send className="mr-2 h-4 w-4" /> Send Message
              </Button>
            </div>
          </div>

          {/* Calendly Placeholder */}
          <div className="flex flex-col justify-center items-center p-8 bg-muted/30 rounded-2xl border border-dashed border-border/50 text-center">
            <Calendar className="h-12 w-12 text-primary/50 mb-4" />
            <h3 className="text-xl font-bold mb-2">Book a Discovery Call</h3>
            <p className="text-muted-foreground mb-6 text-sm">
              Schedule a 30-minute free consultation to discuss your CX challenges.
            </p>
            <Button variant="outline" className="w-full bg-background">
              Open Calendly
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
