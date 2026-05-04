"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

export function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    return scrollY.onChange((latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-background/70 backdrop-blur-xl border-b border-border/50 py-3 shadow-sm" 
          : "bg-transparent border-b border-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <Link href="/" className="font-bold text-2xl tracking-tighter hover:opacity-80 transition-opacity">
          V<span className="text-primary">.</span>CX
        </Link>
        
        <nav className="hidden md:flex items-center space-x-10 text-sm font-medium text-muted-foreground">
          <Link href="#work" className="hover:text-foreground transition-colors">Work</Link>
          <Link href="#experience" className="hover:text-foreground transition-colors">Experience</Link>
          <Link href="#skills" className="hover:text-foreground transition-colors">Skills</Link>
          <Link href="#about" className="hover:text-foreground transition-colors">About</Link>
        </nav>

        <div className="flex items-center space-x-4">
          <Button size="sm" variant="default" className="rounded-full px-6 font-semibold tracking-tight shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
            Let's Talk
          </Button>
        </div>
      </div>
    </motion.header>
  );
}
