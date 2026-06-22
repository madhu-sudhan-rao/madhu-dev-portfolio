"use client";

import React from "react";
import { Globe } from "lucide-react";
import { FaGithub } from "react-icons/fa";

interface ProjectProps {
  title: string;
  summary: string;
  year: string;
  category: string;
  stack: string[];
  highlights: string[];
  problem?: string;
  solution?: string;
  githubUrl?: string;
  liveUrl?: string;
}

export const ProjectCard = ({
  title,
  summary,
  year,
  stack,
  problem,
  solution,
  githubUrl,
  liveUrl,
}: ProjectProps) => {
  return (
    <div className="py-4 border-b border-zinc-200 dark:border-zinc-800 last:border-b-0 flex flex-col md:flex-row md:items-start justify-between gap-4">
      <div className="flex-1 space-y-1.5">
        <div className="flex items-baseline gap-3">
          <h3 className="text-base font-bold text-foreground hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors">
            {liveUrl ? (
              <a href={liveUrl} target="_blank" rel="noopener noreferrer">{title}</a>
            ) : (
              title
            )}
          </h3>
          <span className="text-[10px] md:text-xs text-zinc-500 dark:text-zinc-550 font-medium">
            {year}
          </span>
        </div>
        
        <p className="text-xs md:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl font-normal">
          {summary}
        </p>

        {/* Small Case Study details */}
        {(problem || solution) && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1.5 text-xs text-zinc-500 dark:text-zinc-500">
            {problem && (
              <div className="leading-relaxed">
                <span className="font-semibold text-zinc-700 dark:text-zinc-400">Challenge: </span>
                {problem}
              </div>
            )}
            {solution && (
              <div className="leading-relaxed">
                <span className="font-semibold text-zinc-700 dark:text-zinc-400">Solution: </span>
                {solution}
              </div>
            )}
          </div>
        )}

        <div className="flex flex-wrap gap-2 text-[10px] md:text-xs text-zinc-450 dark:text-zinc-500 pt-1 font-mono">
          {stack.join(" · ")}
        </div>
      </div>

      <div className="flex items-center gap-4 shrink-0 md:pt-0.5">
        {githubUrl ? (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-[10px] md:text-xs font-semibold text-zinc-500 dark:text-zinc-450 hover:text-foreground transition-colors cursor-pointer"
          >
            <FaGithub size={12} />
            <span>Source</span>
          </a>
        ) : (
          <a
            href="https://github.com/madhu-sudhan-rao"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-[10px] md:text-xs font-semibold text-zinc-500 dark:text-zinc-450 hover:text-foreground transition-colors cursor-pointer"
          >
            <FaGithub size={12} />
            <span>Source</span>
          </a>
        )}
        {liveUrl ? (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-[10px] md:text-xs font-semibold text-zinc-500 dark:text-zinc-450 hover:text-foreground transition-colors cursor-pointer"
          >
            <Globe size={12} />
            <span>Live</span>
          </a>
        ) : (
          <a
            href="https://madhu.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-[10px] md:text-xs font-semibold text-zinc-500 dark:text-zinc-450 hover:text-foreground transition-colors cursor-pointer"
          >
            <Globe size={12} />
            <span>Live</span>
          </a>
        )}
      </div>
    </div>
  );
};
