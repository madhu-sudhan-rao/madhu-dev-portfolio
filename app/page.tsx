"use client";

import React from "react";
import { GridBackground, AuroraBackground } from "@/components/ui/GridBackground";
import { Hero } from "@/components/hero/Hero";
import { SkillsSection } from "@/components/skills/SkillsSection";
import { ExperienceSection } from "@/components/experience/ExperienceSection";
import { ProjectSection } from "@/components/projects/ProjectSection";
import { Magnetic } from "@/components/ui/Magnetic";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background text-foreground selection:bg-blue-500/30 overflow-x-hidden">
      <AuroraBackground />
      <GridBackground className="opacity-40" />
      
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Skills Section */}
      <SkillsSection />

      {/* 3. Experience Section */}
      <ExperienceSection />

      {/* 4. Projects Section */}
      <ProjectSection />

      {/* 5. CTA Section */}
      <section className="py-40 px-6 relative overflow-hidden">
        <div className="absolute inset-0 aurora pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-[clamp(2.5rem,8vw,5rem)] md:text-7xl font-bold tracking-tighter mb-12 leading-[1.1]">
            Let's build something <span className="text-blue-600 dark:text-blue-500 italic">extraordinary</span> together.
          </h2>
          <Magnetic strength={0.2}>
            <Link href="/contact" className="inline-flex items-center gap-4 px-12 py-6 bg-primary text-background text-xl font-bold rounded-full hover:bg-blue-600 hover:text-white transition-all shadow-2xl active:scale-95">
              Get in Touch <ArrowRight size={24} />
            </Link>
          </Magnetic>
        </div>
      </section>

      <footer className="py-12 px-6 border-t border-zinc-200 dark:border-white/5 text-center">
        <p className="text-zinc-500 dark:text-zinc-600 text-[10px] font-bold uppercase tracking-[0.4em]">
          © 2026 Madhu Sudhan • Engineered with Precision
        </p>
      </footer>
    </main>
  );
}
