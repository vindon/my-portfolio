import Link from "next/link";
import { ArrowLeft, BarChart3, Database, Lightbulb, Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

import { portfolioContent } from "@/data/content";

function getCaseStudy(slug: string) {
  const study = portfolioContent.caseStudies.find(s => s.id === slug);
  if (!study) {
    // Fallback to first study or handle 404 in a real app
    return portfolioContent.caseStudies[0];
  }
  return study;
}

export function generateStaticParams() {
  return portfolioContent.caseStudies.map((study) => ({
    slug: study.id,
  }));
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const study = getCaseStudy(resolvedParams.slug);

  return (
    <main className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto selection:bg-primary/30">
      <Link href="/">
        <Button variant="ghost" className="mb-8 pl-0 hover:bg-transparent hover:text-primary">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Portfolio
        </Button>
      </Link>

      <article className="space-y-16">
        {/* Header */}
        <header className="space-y-6">
          <div className="flex gap-2">
            <Badge variant="secondary">Case Study</Badge>
            <Badge variant="outline">Enterprise Analytics</Badge>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
            {study.title}
          </h1>
        </header>

        {/* Results Highlight */}
        <section className="bg-primary/5 border border-primary/20 rounded-3xl p-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {study.results.map((result, idx) => (
            <div key={idx} className="flex flex-col space-y-2">
              <span className="text-4xl font-bold text-primary">{result.value}</span>
              <span className="text-sm font-medium uppercase tracking-wider text-muted-foreground">{result.label}</span>
            </div>
          ))}
        </section>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Main Content */}
          <div className="md:col-span-8 space-y-12">
            <section>
              <h2 className="text-2xl font-bold mb-4 flex items-center">
                <Target className="mr-3 h-6 w-6 text-primary" /> The Problem
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">{study.problem}</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4 flex items-center">
                <Lightbulb className="mr-3 h-6 w-6 text-primary" /> Methodology & Approach
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">{study.approach}</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-6 flex items-center">
                <Database className="mr-3 h-6 w-6 text-primary" /> Architecture
              </h2>
              <div className="w-full aspect-video bg-card border border-border/50 rounded-2xl flex items-center justify-center relative overflow-hidden group">
                {/* Architecture Diagram Placeholder */}
                <div className="absolute inset-0 bg-gradient-to-br from-muted/50 to-background opacity-50" />
                <div className="relative z-10 text-center">
                  <BarChart3 className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
                    Interactive Architecture Diagram Placeholder
                  </p>
                  <p className="text-xs text-muted-foreground mt-2 max-w-xs mx-auto">
                    (In production, this would be a detailed Mermaid chart or an embedded Framer interactive diagram)
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="md:col-span-4 space-y-8">
            <section className="bg-card border border-border/50 rounded-2xl p-6">
              <h3 className="font-bold mb-4 text-foreground">Data Used</h3>
              <ul className="space-y-3">
                {study.dataUsed.map((item, idx) => (
                  <li key={idx} className="flex items-start text-sm text-muted-foreground">
                    <span className="mr-2 text-primary mt-0.5">•</span> {item}
                  </li>
                ))}
              </ul>
            </section>

            <section className="bg-card border border-border/50 rounded-2xl p-6">
              <h3 className="font-bold mb-4 text-foreground">Key Learnings</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {study.learnings}
              </p>
            </section>
          </div>
        </div>
      </article>
    </main>
  );
}
