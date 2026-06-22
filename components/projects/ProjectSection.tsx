"use client";

import React, { useState } from "react";
import { m } from "framer-motion";
import { Layers, ArrowRight } from "lucide-react";
import { ProjectCard } from "./ProjectCard";
import { portfolioConfig } from "@/config/portfolio.config";
import { cn } from "@/lib/utils";

export const ProjectSection = () => {
  const [showAll, setShowAll] = useState(false);

  const displayedProjects = showAll 
    ? portfolioConfig.projects 
    : portfolioConfig.projects.slice(0, 3);

  return (
    <section id="projects" className="relative py-12 overflow-hidden border-t border-zinc-200 dark:border-zinc-800">
      {/* Section Header */}
      <div className="w-full mb-8">
        <m.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-3"
        >
          <div className="flex items-center gap-3 text-zinc-400 dark:text-zinc-500 text-xs font-bold uppercase tracking-[0.4em]">
            <Layers size={14} />
            <span>Projects</span>
          </div>
        </m.div>
      </div>

      {/* Projects List */}
      <div className="w-full border-t border-zinc-200 dark:border-zinc-800">
        {displayedProjects.map((project, idx) => (
          <ProjectCard key={idx} {...project} />
        ))}

        {/* Show All Toggle */}
        {portfolioConfig.projects.length > 3 && (
          <div className="pt-4">
            <button 
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-500 dark:text-zinc-400 hover:text-foreground transition-colors group"
            >
              {showAll ? "Show less" : "Show all projects"} 
              <ArrowRight 
                size={14} 
                className={cn("transition-transform", showAll ? "-rotate-90" : "group-hover:translate-x-0.5")} 
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
