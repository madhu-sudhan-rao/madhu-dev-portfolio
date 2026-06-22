"use client";

import React, { memo } from "react";
import { Terminal } from "lucide-react";

export const HeroVisual = memo(() => {
  return (
    <div className="relative w-full aspect-square max-w-[480px] flex items-center justify-center">
      {/* Static Code Window Mockup */}
      <div className="w-full bg-zinc-50 dark:bg-zinc-950/40 rounded-2xl border border-zinc-200 dark:border-zinc-800/80 shadow-xl overflow-hidden flex flex-col font-mono text-[13px] md:text-sm">
        {/* Title Bar */}
        <div className="h-10 bg-zinc-100/50 dark:bg-zinc-900/40 border-b border-zinc-200 dark:border-zinc-800/80 flex items-center justify-between px-4">
          <div className="flex gap-2">
            <div className="h-3 w-3 rounded-full bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-3 w-3 rounded-full bg-zinc-200 dark:bg-zinc-800" />
            <div className="h-3 w-3 rounded-full bg-zinc-200 dark:bg-zinc-800" />
          </div>
          <div className="flex items-center gap-2 text-zinc-400 dark:text-zinc-600 text-xs">
            <Terminal size={12} />
            <span>profile.ts</span>
          </div>
        </div>
        
        {/* Code Content */}
        <div className="p-6 md:p-8 space-y-2 leading-relaxed select-none">
          <div className="text-zinc-400 dark:text-zinc-600">{"// Developer profile definition"}</div>
          <div>
            <span className="text-purple-600 dark:text-purple-400 font-semibold">export const</span>{" "}
            <span className="text-blue-600 dark:text-blue-400 font-semibold">developer</span> = {"{"}
          </div>
          <div className="pl-6">
            <span className="text-zinc-400 dark:text-zinc-500">name:</span>{" "}
            <span className="text-green-600 dark:text-green-400">"Madhu Sudhan"</span>,
          </div>
          <div className="pl-6">
            <span className="text-zinc-400 dark:text-zinc-500">role:</span>{" "}
            <span className="text-green-600 dark:text-green-400">"Full Stack Engineer"</span>,
          </div>
          <div className="pl-6">
            <span className="text-zinc-400 dark:text-zinc-500">experience:</span>{" "}
            <span className="text-green-600 dark:text-green-400">"3+ Years"</span>,
          </div>
          <div className="pl-6">
            <span className="text-zinc-400 dark:text-zinc-500">specialties:</span> [
            <span className="text-green-600 dark:text-green-400">"React"</span>,{" "}
            <span className="text-green-600 dark:text-green-400">"Angular"</span>,{" "}
            <span className="text-green-600 dark:text-green-400">"Node.js"</span>
            ],
          </div>
          <div className="pl-6">
            <span className="text-zinc-400 dark:text-zinc-500">focus:</span>{" "}
            <span className="text-green-600 dark:text-green-400">"Scalable end-to-end systems"</span>
          </div>
          <div>{"};"}</div>
        </div>
      </div>
    </div>
  );
});

HeroVisual.displayName = "HeroVisual";
