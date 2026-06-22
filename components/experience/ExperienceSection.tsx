"use client";

import React, { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { Building2, ChevronRight, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { portfolioConfig } from "@/config/portfolio.config";

const Tooltip = ({ children, content }: { children: React.ReactNode; content: string }) => {
  return (
    <div className="group/tooltip relative inline-block">
      {children}
      <div className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1 bg-zinc-900 dark:bg-zinc-100 text-zinc-100 dark:text-zinc-900 text-[10px] font-bold uppercase tracking-wider rounded opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 whitespace-nowrap shadow-md z-30">
        {content}
      </div>
    </div>
  );
};

export const ExperienceSection = () => {
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);

  const toggleExpand = (idx: number) => {
    setExpandedIdx(prev => prev === idx ? null : idx);
  };

  const displayedExperience = showAll 
    ? portfolioConfig.experience 
    : portfolioConfig.experience.slice(0, 3);

  return (
    <section id="experience" className="relative py-12 overflow-hidden border-t border-zinc-200 dark:border-zinc-800">
      <div className="w-full">
        {/* Section Header */}
        <div className="flex flex-col gap-4 mb-8">
          <m.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 text-zinc-400 dark:text-zinc-500 text-xs font-bold uppercase tracking-[0.4em]"
          >
            <Building2 size={14} />
            <span>Experience</span>
          </m.div>
        </div>

        {/* Experience List (Vertical Accordion) */}
        <div className="border-t border-zinc-200 dark:border-zinc-800">
          {displayedExperience.map((exp, idx) => {
            const isExpanded = expandedIdx === idx;
            return (
              <div 
                key={exp.company}
                className="border-b border-zinc-200 dark:border-zinc-800 py-4 md:py-5"
              >
                {/* Header Area: Toggleable */}
                <div 
                  onClick={() => toggleExpand(idx)}
                  className="group flex flex-col cursor-pointer select-none"
                >
                  <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <h3 className="text-base md:text-lg font-bold tracking-tight text-foreground group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors">
                        {exp.company}
                      </h3>
                      <ChevronRight 
                        size={14} 
                        className={cn(
                          "text-zinc-400 dark:text-zinc-500 opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out shrink-0",
                          isExpanded && "rotate-90 opacity-100"
                        )}
                      />
                    </div>
                    <div className="text-[10px] md:text-xs font-medium text-zinc-500 dark:text-zinc-400 md:text-right">
                      {exp.duration}
                    </div>
                  </div>

                  <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-1 mt-0.5">
                    <div className="text-sm md:text-sm text-zinc-600 dark:text-zinc-400 font-medium">
                      {exp.role}
                    </div>
                    <div className="text-[10px] md:text-xs text-zinc-400 dark:text-zinc-500 md:text-right">
                      {exp.location}
                    </div>
                  </div>
                </div>

                {/* Expanded Content */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <m.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 pb-2 grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8 border-t border-zinc-100 dark:border-zinc-900 mt-4">
                        {/* Technologies & Tools */}
                        <div className="md:col-span-1 space-y-3">
                          <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400 dark:text-zinc-500">
                            Stack
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {exp.stack.map((tech) => (
                              <Tooltip key={tech.name} content={tech.name}>
                                <div className={cn(
                                  "h-8 w-8 rounded-md border border-zinc-200 dark:border-zinc-800/80 bg-zinc-50 dark:bg-zinc-900/30 flex items-center justify-center transition-colors text-base",
                                  tech.color
                                )}>
                                  {tech.icon}
                                </div>
                              </Tooltip>
                            ))}
                          </div>
                        </div>

                        {/* Achievements / Key Contributions */}
                        <div className="md:col-span-3 space-y-3">
                          <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400 dark:text-zinc-500">
                            Highlights
                          </h4>
                          <ul className="space-y-2">
                            {exp.highlights.map((highlight, hIdx) => (
                              <li 
                                key={hIdx} 
                                className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed flex items-start gap-2"
                              >
                                <span className="h-1 w-1 rounded-full bg-zinc-300 dark:bg-zinc-700 mt-1.5 shrink-0" />
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </m.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}

          {/* Show All Toggle */}
          {portfolioConfig.experience.length > 3 && (
            <div className="pt-4">
              <button 
                onClick={() => setShowAll(!showAll)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-500 dark:text-zinc-400 hover:text-foreground transition-colors group"
              >
                {showAll ? "Show less" : "Show all experiences"} 
                <ArrowRight 
                  size={14} 
                  className={cn("transition-transform", showAll ? "-rotate-90" : "group-hover:translate-x-0.5")} 
                />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
