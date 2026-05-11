"use client";

import React, { memo } from "react";
import { m } from "framer-motion";
import { Activity, Terminal } from "lucide-react";
import { 
  SiReact, 
  SiNextdotjs, 
  SiTypescript, 
  SiJavascript, 
  SiAngular, 
  SiTailwindcss, 
  SiHtml5, 
  SiCss, 
  SiGithub 
} from "react-icons/si";
import { cn } from "@/lib/utils";

const FLOATING_ICONS = [
  { icon: <SiReact />, color: "text-blue-400", x: -120, y: -80, delay: 0 },
  { icon: <SiNextdotjs />, color: "text-white", x: 120, y: -60, delay: 0.5 },
  { icon: <SiTypescript />, color: "text-blue-500", x: -140, y: 40, delay: 1 },
  { icon: <SiJavascript />, color: "text-yellow-400", x: 140, y: 60, delay: 1.5 },
  { icon: <SiAngular />, color: "text-red-500", x: -80, y: 120, delay: 2 },
  { icon: <SiTailwindcss />, color: "text-cyan-400", x: 80, y: -120, delay: 2.5 },
  { icon: <SiHtml5 />, color: "text-orange-500", x: -160, y: -140, delay: 3 },
  { icon: <SiCss />, color: "text-blue-600", x: 160, y: -40, delay: 3.5 },
  { icon: <SiGithub />, color: "text-zinc-400", x: 0, y: -160, delay: 4 },
];

const FloatingIcon = memo(({ icon, color, x, y, delay }: any) => (
  <m.div
    initial={{ opacity: 0, scale: 0 }}
    animate={{ 
      opacity: 0.6, 
      scale: 1,
      x: x,
      y: y
    }}
    transition={{ delay: delay + 0.5, duration: 0.8, ease: "easeOut" }}
    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-auto"
    style={{ 
      willChange: "transform, opacity",
      left: `calc(50% + ${x}px * var(--scale-factor, 1))`,
      top: `calc(50% + ${y}px * var(--scale-factor, 1))`
    }}
  >
    <m.div
      animate={{ 
        y: [0, -15, 0],
        rotate: [0, 5, -5, 0],
        x: [0, 5, -5, 0]
      }}
      transition={{ 
        duration: 8 + Math.random() * 4, 
        repeat: Infinity, 
        ease: "easeInOut"
      }}
      whileHover={{ scale: 1.1, opacity: 1 }}
      className={cn(
        "h-12 w-12 glass rounded-full flex items-center justify-center text-xl border border-white/10 shadow-lg backdrop-blur-sm cursor-pointer transition-all duration-500 hover:border-white/30",
        color
      )}
    >
      {icon}
    </m.div>
  </m.div>
));

FloatingIcon.displayName = "FloatingIcon";

const AnimateWidget = memo(({ children, className, delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => (
  <m.div
    initial={{ y: 10, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ delay, duration: 0.6 }}
    className={cn("absolute z-20", className)}
    style={{ willChange: "transform, opacity" }}
  >
    <m.div
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </m.div>
  </m.div>
));

AnimateWidget.displayName = "AnimateWidget";

export const HeroVisual = memo(() => {
  return (
    <div className="relative w-full aspect-square max-w-[600px] flex items-center justify-center [--scale-factor:0.6] md:[--scale-factor:1]">
      {/* Ambient Glow */}
      <div className="absolute inset-0 aurora pointer-events-none" />
      
      {/* Floating Tech Icons */}
      <div className="absolute inset-0">
        {FLOATING_ICONS.map((tech, i) => (
          <FloatingIcon key={i} {...tech} />
        ))}
      </div>

      {/* Central Avatar Area */}
      <m.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 h-48 w-48 md:h-64 md:w-64 rounded-[2.5rem] md:rounded-[3rem] glass border border-zinc-200 dark:border-white/10 flex items-center justify-center overflow-hidden group shadow-2xl"
        style={{ willChange: "transform, opacity" }}
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 via-transparent to-purple-600/10 dark:from-blue-600/20 dark:to-purple-600/20" />
        <div className="text-foreground/10 font-black text-8xl md:text-9xl select-none group-hover:scale-105 transition-transform duration-1000">MS</div>
        
        {/* Scanning Effect */}
        <m.div
          animate={{ top: ["-100%", "200%"] }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          className="absolute left-0 right-0 h-10 bg-gradient-to-b from-transparent via-blue-500/10 to-transparent pointer-events-none"
        />
      </m.div>

      {/* Floating Widgets */}
      <AnimateWidget delay={0.4} className="top-4 left-4 md:top-12 md:left-12">
        <div className="glass p-2 md:p-3 rounded-2xl border border-zinc-200 dark:border-white/5 shadow-xl flex items-center gap-2 backdrop-blur-sm">
          <div className="h-6 w-6 md:h-8 md:w-8 bg-green-500/10 rounded-xl flex items-center justify-center text-green-500">
            <Activity size={14} />
          </div>
          <div>
            <div className="text-[7px] md:text-[8px] uppercase tracking-widest text-zinc-500 font-bold">Status</div>
            <div className="text-[9px] md:text-[10px] font-bold text-foreground">Online</div>
          </div>
        </div>
      </AnimateWidget>

      <AnimateWidget delay={0.6} className="bottom-4 right-4 md:bottom-12 md:right-12">
        <div className="glass p-3 md:p-4 rounded-2xl border border-zinc-200 dark:border-white/5 shadow-xl w-36 md:w-48 overflow-hidden backdrop-blur-sm">
          <div className="flex items-center justify-between mb-2 md:mb-3">
            <div className="flex gap-1">
              <div className="h-1 w-1 md:h-1.5 md:w-1.5 rounded-full bg-zinc-300 dark:bg-zinc-800" />
              <div className="h-1 w-1 md:h-1.5 md:w-1.5 rounded-full bg-zinc-300 dark:bg-zinc-800" />
              <div className="h-1 w-1 md:h-1.5 md:w-1.5 rounded-full bg-zinc-300 dark:bg-zinc-800" />
            </div>
            <Terminal size={10} className="text-zinc-400 dark:text-zinc-600" />
          </div>
          <div className="font-mono text-[8px] md:text-[9px] space-y-0.5 opacity-80 dark:opacity-60">
            <p className="text-blue-500 dark:text-blue-400">const me = {"{"}</p>
            <p className="pl-3 text-zinc-600 dark:text-zinc-400">role: <span className="text-green-600 dark:text-green-400">"Frontend"</span></p>
            <p className="text-blue-500 dark:text-blue-400">{"};"}</p>
          </div>
        </div>
      </AnimateWidget>
    </div>
  );
});

HeroVisual.displayName = "HeroVisual";
