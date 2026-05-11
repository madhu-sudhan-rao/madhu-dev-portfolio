"use client";

import React, { memo } from "react";
import { m } from "framer-motion";
import { 
  Sparkles,
  Globe,
  Database,
  Settings,
  Layers
} from "lucide-react";
import { 
  SiJavascript, 
  SiTypescript, 
  SiReact, 
  SiAngular, 
  SiRedux, 
  SiNodedotjs, 
  SiExpress, 
  SiPostgresql, 
  SiMysql, 
  SiMongodb, 
  SiGit, 
  SiGithub, 
  SiJira, 
  SiPostman, 
  SiDocker, 
  SiGithubactions,
  SiTailwindcss,
  SiFramer,
  SiNextdotjs
} from "react-icons/si";
import { FaAmazon } from "react-icons/fa";
import { cn } from "@/lib/utils";

import { portfolioConfig } from "@/config/portfolio.config";


const SkillItem = memo(({ skill }: { skill: any }) => (
  <m.div
    whileHover={{ y: -2 }}
    transition={{ type: "spring", stiffness: 300, damping: 20 }}
    className="flex items-center gap-3 px-3 md:px-4 py-2 md:py-2.5 glass rounded-xl border border-zinc-200 dark:border-white/5 hover:border-blue-500/30 hover:bg-white/[0.05] transition-all duration-300 group cursor-default"
  >
    <div className={cn(
      "text-lg md:text-xl transition-all duration-500 group-hover:scale-110",
      skill.color,
      "group-hover:drop-shadow-[0_0_8px_currentColor]"
    )}>
      {skill.icon}
    </div>
    <span className="text-[10px] md:text-xs font-bold text-zinc-500 dark:text-zinc-400 group-hover:text-foreground transition-colors">
      {skill.name}
    </span>
    <div className="h-1 w-1 rounded-full bg-blue-500 opacity-0 group-hover:opacity-100 transition-opacity" />
  </m.div>
));

SkillItem.displayName = "SkillItem";

export const SkillsSection = memo(() => {
  return (
    <section id="skills" className="relative py-24 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Section Header - Compact */}
        <div className="flex items-center gap-4 mb-16">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-zinc-200 dark:via-white/5 to-transparent" />
          <m.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 px-4 py-2 glass rounded-full border border-zinc-200 dark:border-white/5 text-[10px] font-bold uppercase tracking-[0.4em] text-blue-500"
          >
            <Sparkles size={14} />
            Stack
          </m.div>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-zinc-200 dark:via-white/5 to-transparent" />
        </div>

        {/* Compact Layout */}
        <div className="flex flex-col gap-10">
          {portfolioConfig.skills.map((category, idx) => (
            <m.div
              key={category.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3 opacity-80 dark:opacity-60">
                <span className="text-blue-500">{category.icon}</span>
                <h3 className="text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] text-zinc-600 dark:text-zinc-500">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <SkillItem key={skill.name} skill={skill} />
                ))}
              </div>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
});

SkillsSection.displayName = "SkillsSection";
