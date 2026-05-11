"use client";

import React from "react";
import { m } from "framer-motion";
import { Layers, Sparkles, ArrowRight } from "lucide-react";
import { ProjectCard, DevFlowPreview, LogisticsPreview, DesignSystemPreview } from "./ProjectCard";

import { portfolioConfig } from "@/config/portfolio.config";


export const ProjectSection = () => {
  return (
    <section id="projects" className="relative py-40 px-6 overflow-hidden">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto mb-32">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-6"
        >
          <div className="flex items-center gap-3 text-blue-500 text-sm font-bold uppercase tracking-[0.4em]">
            <Layers size={18} />
            <span>Case Studies</span>
          </div>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <h2 className="text-6xl md:text-8xl font-bold tracking-tighter text-white leading-[0.8]">
              Selected <br /> <span className="text-zinc-800">Engineering.</span>
            </h2>
            
            <p className="max-w-md text-zinc-500 text-lg leading-relaxed mb-4">
              A deep dive into complex architectural challenges, performance optimizations, 
              and enterprise-grade frontend systems.
            </p>
          </div>
        </m.div>
      </div>

      {/* Projects List */}
      <div className="max-w-7xl mx-auto">
        {portfolioConfig.projects.map((project, idx) => (
          <ProjectCard key={idx} {...project} />
        ))}
      </div>

      {/* View All CTA */}
      <div className="max-w-7xl mx-auto flex justify-center mt-20">
        <m.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-3 px-12 py-6 glass rounded-full text-zinc-400 hover:text-white hover:bg-white/5 transition-all border border-white/5 font-bold uppercase tracking-[0.2em] text-xs"
        >
          Explore Archive <ArrowRight size={16} />
        </m.button>
      </div>

      {/* Decorative Background Elements */}
      <div className="absolute top-1/4 -right-64 h-[600px] w-[600px] bg-blue-500/5 blur-[120px] -z-10 rounded-full" />
      <div className="absolute bottom-1/4 -left-64 h-[600px] w-[600px] bg-purple-500/5 blur-[120px] -z-10 rounded-full" />
    </section>
  );
};
