"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Sparkles, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";

export function AiSearchBar() {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const mockSuggestions = [
    "How did you improve telecom churn rates?",
    "Show me your AI architecture for predictive analytics.",
    "What's your approach to omnichannel CX?",
  ];

  return (
    <section className="w-full max-w-3xl mx-auto px-4 py-16 relative z-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        <div className={`absolute -inset-1.5 bg-gradient-to-r from-primary/30 to-primary/10 rounded-2xl blur-lg transition duration-700 ${isFocused ? 'opacity-100 animate-pulse' : 'opacity-0'}`}></div>
        
        <div className="relative flex items-center bg-card/90 backdrop-blur-md border border-border/60 rounded-2xl shadow-xl px-4 py-3 focus-within:ring-1 focus-within:ring-primary/50 transition-all">
          <Sparkles className={`h-6 w-6 mr-4 shrink-0 transition-colors duration-300 ${isFocused ? 'text-primary' : 'text-muted-foreground'}`} />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setTimeout(() => setIsFocused(false), 200)}
            placeholder="Ask my portfolio..."
            className="border-0 bg-transparent shadow-none focus-visible:ring-0 px-0 text-lg md:text-xl placeholder:text-muted-foreground font-medium"
          />
          <div className="flex items-center space-x-3 shrink-0">
            <kbd className="hidden sm:inline-flex items-center h-7 px-2.5 text-xs font-semibold rounded-md border border-border bg-muted/50 text-muted-foreground">
              ⌘ K
            </kbd>
            <button className="bg-primary text-primary-foreground p-2.5 rounded-xl hover:opacity-90 hover:scale-105 active:scale-95 transition-all shadow-md">
              <Search className="h-4 w-4" />
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isFocused && !query && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              className="absolute top-[calc(100%+12px)] left-0 right-0 bg-card/95 backdrop-blur-xl border border-border/60 rounded-2xl shadow-2xl overflow-hidden origin-top"
            >
              <div className="p-3 space-y-1">
                <p className="text-xs font-bold text-muted-foreground px-3 py-2 uppercase tracking-widest">Suggested Queries</p>
                {mockSuggestions.map((suggestion, idx) => (
                  <button
                    key={idx}
                    className="w-full text-left px-4 py-3.5 text-sm md:text-base font-medium hover:bg-muted/50 rounded-xl transition-colors flex items-center group"
                    onClick={() => setQuery(suggestion)}
                  >
                    <Search className="h-4 w-4 mr-3 text-muted-foreground group-hover:text-primary transition-colors" />
                    {suggestion}
                    <ArrowRight className="h-4 w-4 ml-auto opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-primary" />
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

