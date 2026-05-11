"use client";

import React from "react";
import { m } from "framer-motion";
import { 
  Building2, 
  Calendar, 
  MapPin, 
  ArrowUpRight, 
  CheckCircle2, 
  Zap, 
  BarChart3, 
  Terminal,
  Globe,
  Cpu
} from "lucide-react";
import { 
  SiReact, 
  SiAngular, 
  SiTypescript, 
  SiRedux, 
  SiGithubactions, 
  SiDocker,
  SiThreedotjs
} from "react-icons/si";
import { SpotlightCard } from "../ui/Spotlight";
import { cn } from "@/lib/utils";

import { portfolioConfig } from "@/config/portfolio.config";


export const ExperienceSection = () => {
  return (
    <section id="experience" className="relative py-40 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col gap-6 mb-24">
          <m.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 text-blue-500 text-sm font-bold uppercase tracking-[0.4em]"
          >
            <Building2 size={18} />
            <span>Professional Journey</span>
          </m.div>
          
          <h2 className="text-[clamp(2.5rem,8vw,5rem)] md:text-7xl font-bold tracking-tighter text-foreground leading-[1.1] md:leading-tight">
            Work <br className="hidden md:block" /> <span className="text-zinc-300 dark:text-zinc-800">Experience.</span>
          </h2>
        </div>

        {/* Experience Cards */}
        <div className="flex flex-col gap-12">
          {portfolioConfig.experience.map((exp, idx) => (
            <m.div
              key={exp.company}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" as any }}
              viewport={{ once: true }}
            >
              <SpotlightCard className="p-0 overflow-hidden border-zinc-200 dark:border-white/5 bg-zinc-500/5 dark:bg-white/[0.02] rounded-[1.5rem] md:rounded-[2.5rem]">
                <div className="flex flex-col lg:flex-row min-h-[600px]">
                  {/* Content Area */}
                  <div className="flex-[1.5] p-8 md:p-16 flex flex-col gap-12">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
                      <div>
                        <div className="flex items-center gap-3 mb-4 text-blue-600 dark:text-blue-500">
                          <Building2 size={20} />
                          <span className="text-xl font-bold tracking-tight text-foreground">{exp.company}</span>
                        </div>
                        <h3 className="text-3xl md:text-5xl font-bold text-foreground mb-4 md:mb-6 tracking-tighter leading-[1.1] md:leading-none">
                          {exp.role}
                        </h3>
                        <div className="flex flex-wrap gap-6 text-zinc-500 text-sm font-medium uppercase tracking-widest">
                          <span className="flex items-center gap-2">
                            <Calendar size={16} /> {exp.duration}
                          </span>
                          <span className="flex items-center gap-2">
                            <MapPin size={16} /> {exp.location}
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-2 mt-6">
                          {exp.stack.map((s: any) => (
                            <span key={s.name} className="flex items-center gap-2 px-3 py-1.5 glass rounded-lg text-[10px] font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-widest border border-zinc-200 dark:border-white/5 hover:border-blue-500/20 transition-colors">
                              <span className={cn("text-xs", s.color)}>{s.icon}</span>
                              {s.name}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div className="flex flex-col md:items-end gap-2 shrink-0">
                        <div className="px-4 py-2 glass rounded-full border border-blue-500/20 text-[10px] font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-500">
                          Current Role
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                      <div className="space-y-6">
                        <h4 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold flex items-center gap-2">
                          <CheckCircle2 size={12} /> Key Contributions
                        </h4>
                        <ul className="space-y-4">
                          {exp.highlights.map((h, i) => (
                            <li key={i} className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed flex items-start gap-4">
                              <div className="h-1.5 w-1.5 rounded-full bg-blue-600 mt-2 shrink-0" />
                              {h}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-12">
                        {/* Metrics */}
                        <div className="space-y-6">
                          <h4 className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold flex items-center gap-2">
                            <BarChart3 size={12} /> Measured Impact
                          </h4>
                          <div className="grid grid-cols-1 gap-4">
                            {exp.metrics.map((m, i) => (
                              <div key={i} className="p-4 md:p-6 glass rounded-2xl border border-zinc-200 dark:border-white/5 flex items-center justify-between group hover:border-blue-500/20 transition-colors">
                                <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">{m.label}</span>
                                <span className="text-xl md:text-2xl font-black text-blue-600 dark:text-blue-500 group-hover:scale-110 transition-transform">{m.value}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Tech Stack moved to header */}
                      </div>
                    </div>
                  </div>

                  {/* Visual Preview Area */}
                  <div className="flex-1 border-t lg:border-t-0 lg:border-l border-zinc-200 dark:border-white/5 bg-zinc-500/[0.01] dark:bg-white/[0.01] relative overflow-hidden flex items-center justify-center p-8">
                    <div className="absolute inset-0 aurora pointer-events-none" />
                    
                    {/* Mockup Preview */}
                    <div className="relative w-full aspect-video glass rounded-2xl border border-zinc-200 dark:border-white/10 shadow-2xl overflow-hidden flex flex-col">
                      <div className="h-8 bg-zinc-500/5 dark:bg-white/5 border-b border-zinc-200 dark:border-white/10 flex items-center gap-1.5 px-4">
                        <div className="h-2.5 w-2.5 rounded-full bg-red-500/30" />
                        <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/30" />
                        <div className="h-2.5 w-2.5 rounded-full bg-green-500/30" />
                      </div>
                      <div className="flex-1 p-6 flex flex-col gap-6">
                        <div className="flex items-center justify-between">
                          <div className="h-4 w-32 bg-zinc-500/10 dark:bg-white/10 rounded-full" />
                          <div className="flex gap-2">
                            <div className="h-8 w-8 rounded-lg bg-blue-500/20" />
                            <div className="h-8 w-8 rounded-lg bg-blue-500/20" />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                          <div className="h-32 bg-blue-600/10 rounded-2xl border border-blue-500/20 animate-pulse" />
                          <div className="h-32 bg-zinc-500/5 dark:bg-white/5 rounded-2xl border border-zinc-200 dark:border-white/5" />
                        </div>
                        <div className="h-16 w-full bg-zinc-500/5 dark:bg-white/5 rounded-2xl border border-zinc-200 dark:border-white/5 mt-auto" />
                      </div>
                    </div>

                    {/* Floating Tech Indicators */}
                    <m.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="absolute top-12 right-12 h-16 w-16 glass rounded-2xl flex items-center justify-center text-blue-600 dark:text-blue-500 border border-blue-500/20 shadow-xl"
                    >
                      <Terminal size={32} />
                    </m.div>
                  </div>
                </div>
              </SpotlightCard>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
};
