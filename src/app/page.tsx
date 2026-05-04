import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { AiSearchBar } from "@/components/AiSearchBar";
import { CaseStudies } from "@/components/CaseStudies";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Proof } from "@/components/Proof";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen pt-16 selection:bg-primary/30">
      <Navbar />
      <Hero />
      <AiSearchBar />
      <CaseStudies />
      <Experience />
      <Skills />
      <Proof />
      <About />
      <Contact />
      
      <footer className="border-t border-border/50 py-8 text-center text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} — AI & CX Strategist. All rights reserved.</p>
      </footer>
    </main>
  );
}
