"use client";

import React, { useRef, useState } from "react";
import { m } from "framer-motion";
import {
  ArrowUpRight,
    Cpu,
  Zap,
  Box,
  ShieldCheck,
  BarChart3,
  Globe,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SpotlightCard } from "../ui/Spotlight";
import { FaGithub } from "react-icons/fa";
import { 
  SiReact, 
  SiTypescript, 
  SiRedux, 
  SiReactquery, 
  SiSocketdotio, 
  SiThreedotjs,
  SiStorybook,
  SiJest,
  SiTestinglibrary,
  SiNextdotjs
} from "react-icons/si";
import { MdOutlineBugReport } from "react-icons/md";

const TECH_ICONS: Record<string, { icon: React.ReactNode; color: string }> = {
  "React": { icon: <SiReact />, color: "text-blue-400" },
  "React 19": { icon: <SiReact />, color: "text-blue-400" },
  "TypeScript": { icon: <SiTypescript />, color: "text-blue-500" },
  "Zustand": { icon: <SiRedux />, color: "text-amber-600" },
  "TanStack Query": { icon: <SiReactquery />, color: "text-rose-500" },
  "WebSockets": { icon: <SiSocketdotio />, color: "text-white" },
  "Playwright": { icon: <MdOutlineBugReport />, color: "text-green-500" },
  "Three.js": { icon: <SiThreedotjs />, color: "text-zinc-300" },
  "Storybook": { icon: <SiStorybook />, color: "text-pink-500" },
  "Jest": { icon: <SiJest />, color: "text-red-600" },
  "RTL": { icon: <SiTestinglibrary />, color: "text-rose-400" },
  "Next.js": { icon: <SiNextdotjs />, color: "text-white" },
};

interface ProjectProps {
  title: string;
  summary: string;
  year: string;
  category: string;
  stack: string[];
  highlights: string[];
  metrics?: { label: string; value: string }[];
  impact?: string;
  layout?: "left" | "right";
  previewComponent: React.ReactNode;
}

export const ProjectCard = ({
  title,
  summary,
  year,
  category,
  stack,
  highlights,
  metrics,
  impact,
  layout = "left",
  previewComponent,
}: ProjectProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <m.div
      ref={containerRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" as any }}
      viewport={{ once: true, margin: "-100px" }}
      className="mb-32 md:mb-48"
    >
      <SpotlightCard className="p-0 overflow-hidden border-zinc-200 dark:border-white/5 bg-zinc-500/5 dark:bg-white/[0.02] hover:bg-zinc-500/10 dark:hover:bg-white/[0.04] transition-all duration-700 rounded-[1.5rem] md:rounded-[2.5rem]">
        <div className={cn(
          "flex flex-col lg:flex-row items-stretch min-h-[500px] md:min-h-[600px]",
          layout === "right" && "lg:flex-row-reverse"
        )}>
          {/* Content Area */}
          <div className="flex-1 p-8 md:p-16 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3 md:gap-4 mb-6 md:mb-8">
                <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
                  {category}
                </span>
                <span className="text-zinc-500 dark:text-zinc-600 text-[10px] font-bold uppercase tracking-[0.2em]">
                  {year}
                </span>
                <div className="flex items-center gap-1.5 ml-auto">
                  <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-zinc-500 text-[10px] font-bold uppercase tracking-[0.1em]">Live System</span>
                </div>
              </div>

              <h3 className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 md:mb-6 tracking-tighter leading-[1.1] md:leading-none">
                {title}
              </h3>
              
              <p className="text-base md:text-xl lg:text-2xl text-zinc-600 dark:text-zinc-400 font-light mb-8 md:mb-12 leading-relaxed max-w-2xl">
                {summary}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-8 md:mb-12">
                {stack.map((tech) => {
                  const techInfo = TECH_ICONS[tech] || { icon: <Box size={10} />, color: "text-zinc-500" };
                  return (
                    <span key={tech} className="flex items-center gap-2 px-3 py-1.5 glass rounded-lg text-[10px] font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-widest border border-zinc-200 dark:border-white/5 hover:border-blue-500/30 transition-colors">
                      <span className={cn("text-xs", techInfo.color)}>{techInfo.icon}</span>
                      {tech}
                    </span>
                  );
                })}
              </div>

              {/* Highlights */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div className="space-y-4">
                  <h4 className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold flex items-center gap-2">
                    <Cpu size={12} /> Engineering Highlights
                  </h4>
                  <ul className="space-y-3">
                    {highlights.map((h, i) => (
                      <li key={i} className="text-sm text-zinc-600 dark:text-zinc-400 flex items-start gap-3">
                        <div className="h-1.5 w-1.5 rounded-full bg-blue-600 mt-2 shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                {metrics && (
                  <div className="space-y-4">
                    <h4 className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold flex items-center gap-2">
                      <BarChart3 size={12} /> Performance Metrics
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      {metrics.map((m, i) => (
                        <div key={i} className="p-4 glass rounded-xl border border-zinc-200 dark:border-white/5">
                          <p className="text-[10px] uppercase tracking-widest text-zinc-500 mb-1">{m.label}</p>
                          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{m.value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-6 mt-auto">
              <button className="flex items-center gap-2 px-8 py-4 bg-primary text-background rounded-full font-bold text-sm hover:bg-blue-600 hover:text-white transition-all group shadow-xl">
                Case Study <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
              <div className="flex gap-4">
                <button className="h-12 w-12 glass rounded-full flex items-center justify-center text-zinc-500 hover:text-white border border-white/5 transition-all">
                  <FaGithub size={20} />
                </button>
                <button className="h-12 w-12 glass rounded-full flex items-center justify-center text-zinc-500 hover:text-white border border-white/5 transition-all">
                  <Globe size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Visual Area */}
          <div className="flex-1 bg-zinc-500/[0.02] dark:bg-white/[0.01] border-t lg:border-t-0 lg:border-l border-zinc-200 dark:border-white/5 relative min-h-[300px] md:min-h-[500px] overflow-hidden">
            <div className="absolute inset-0 aurora pointer-events-none" />
            <div className="relative h-full w-full flex items-center justify-center p-6 md:p-16">
              {previewComponent}
            </div>
          </div>
        </div>
      </SpotlightCard>
    </m.div>
  );
};

// Preview Components for each project
export const DevFlowPreview = () => (
  <div className="relative w-full aspect-video">
    <m.div
      initial={{ y: 20, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      className="absolute top-0 left-0 w-[80%] glass rounded-xl border border-white/10 shadow-2xl overflow-hidden"
    >
      <div className="h-6 bg-white/5 flex items-center gap-1.5 px-3">
        <div className="h-2 w-2 rounded-full bg-red-500/50" />
        <div className="h-2 w-2 rounded-full bg-yellow-500/50" />
        <div className="h-2 w-2 rounded-full bg-green-500/50" />
      </div>
      <div className="p-4 space-y-3">
        <div className="h-4 w-1/3 bg-white/10 rounded" />
        <div className="grid grid-cols-3 gap-2">
          <div className="h-20 bg-white/5 rounded-lg border border-white/5" />
          <div className="h-20 bg-blue-500/10 rounded-lg border border-blue-500/20" />
          <div className="h-20 bg-white/5 rounded-lg border border-white/5" />
        </div>
      </div>
    </m.div>

    <m.div
      initial={{ x: 20, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="absolute bottom-4 right-0 w-[50%] glass rounded-xl border border-white/10 shadow-2xl p-4"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
          <Zap size={14} className="text-white" />
        </div>
        <div>
          <div className="h-2 w-12 bg-white/20 rounded mb-1" />
          <div className="h-3 w-20 bg-white/40 rounded" />
        </div>
      </div>
      <div className="space-y-1.5">
        <div className="h-1.5 w-full bg-white/5 rounded overflow-hidden">
          <div className="h-full w-[80%] bg-blue-500" />
        </div>
        <div className="h-1.5 w-full bg-white/5 rounded overflow-hidden">
          <div className="h-full w-[60%] bg-blue-500/50" />
        </div>
      </div>
    </m.div>

    <m.div
      animate={{ rotate: 360 }}
      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      className="absolute -top-10 -right-10 h-40 w-40 border border-blue-500/10 rounded-full flex items-center justify-center"
    >
      <div className="h-32 w-32 border border-blue-500/5 rounded-full" />
    </m.div>
  </div>
);

export const LogisticsPreview = () => (
  <div className="relative w-full h-full flex items-center justify-center">
    <div className="relative w-full aspect-square max-w-[300px]">
      <m.div
        animate={{ 
          rotateX: [0, 5, -5, 0],
          rotateY: [0, 10, -10, 0]
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="w-full h-full border border-blue-500/20 rounded-2xl flex items-center justify-center bg-blue-500/5 backdrop-blur-sm"
      >
        <Box size={80} className="text-blue-500 opacity-50" />
        
        {/* Neon Paths */}
        {[1, 2, 3].map((i) => (
          <m.div
            key={i}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
            className="absolute inset-0"
          >
            <svg className="w-full h-full" viewBox="0 0 100 100">
              <path
                d={i === 1 ? "M10,50 Q50,10 90,50" : i === 2 ? "M10,50 Q50,90 90,50" : "M50,10 Q90,50 50,90"}
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
                className="text-blue-500/40"
              />
            </svg>
          </m.div>
        ))}
      </m.div>
      
      {/* Indicators */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="h-4 w-4 bg-blue-500 rounded-full blur-md animate-ping" />
        <div className="h-2 w-2 bg-blue-400 rounded-full relative z-10" />
      </div>
    </div>
  </div>
);

export const DesignSystemPreview = () => (
  <div className="relative w-full h-full grid grid-cols-2 gap-4">
    <m.div
      whileHover={{ y: -5, scale: 1.02 }}
      className="glass p-6 rounded-2xl border border-white/10 flex flex-col items-center gap-4"
    >
      <div className="h-10 w-24 bg-blue-600 rounded-lg shadow-[0_0_20px_rgba(37,99,235,0.3)]" />
      <div className="space-y-2 w-full">
        <div className="h-2 w-full bg-white/10 rounded" />
        <div className="h-2 w-[60%] bg-white/10 rounded" />
      </div>
    </m.div>
    
    <m.div
      whileHover={{ y: -5, scale: 1.02 }}
      className="glass p-6 rounded-2xl border border-white/10 flex flex-col gap-4 mt-8"
    >
      <div className="flex gap-2">
        <div className="h-8 w-8 rounded-full bg-white/10" />
        <div className="h-8 w-8 rounded-full bg-white/10" />
        <div className="h-8 w-8 rounded-full bg-blue-500" />
      </div>
      <div className="h-16 w-full bg-white/5 rounded-xl border border-white/5" />
    </m.div>

    <m.div
      animate={{ 
        y: [0, -10, 0],
      }}
      transition={{ duration: 4, repeat: Infinity }}
      className="absolute -right-4 top-1/4 glass px-4 py-2 rounded-full border border-blue-500/20 text-[10px] font-bold text-blue-400 uppercase tracking-widest flex items-center gap-2"
    >
      <ShieldCheck size={12} /> Accessible
    </m.div>
  </div>
);
