"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import { m, AnimatePresence } from "framer-motion";
import { Search, Command, BookOpen, FolderKey, Home, MessageSquare, ArrowRight, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useBlogs } from "@/hooks/use-blogs";
import { cn } from "@/lib/utils";

import { portfolioConfig } from "@/config/portfolio.config";

export const CommandPalette = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [os, setOs] = useState<"mac" | "win" | "other">("win");
  const router = useRouter();
  const { blogs } = useBlogs();

  useEffect(() => {
    const userAgent = window.navigator.userAgent.toLowerCase();
    if (userAgent.includes("mac")) setOs("mac");
    else if (userAgent.includes("win")) setOs("win");
    else setOs("other");

    const handleOpenCommandPalette = () => setIsOpen(true);
    window.addEventListener("open-command-palette", handleOpenCommandPalette);
    return () => window.removeEventListener("open-command-palette", handleOpenCommandPalette);
  }, []);

  const results = useMemo(() => {
    if (!query) return [];
    
    const searchBlogs = blogs
      .filter((b) => b.title.toLowerCase().includes(query.toLowerCase()) || 
                    b.category.toLowerCase().includes(query.toLowerCase()))
      .map((b) => ({
        id: b.id,
        title: b.title,
        category: b.category,
        href: `/blog/${b.slug}`,
        icon: BookOpen,
      }));

    const pages = portfolioConfig.navigation
      .filter((n) => n.name.toLowerCase().includes(query.toLowerCase()) && n.href !== "#")
      .map((n) => ({
        id: n.name,
        title: n.name,
        category: "Navigation",
        href: n.href,
        icon: n.icon,
      }));

    return [...pages, ...searchBlogs].slice(0, 8);
  }, [query, blogs]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "k") {
      e.preventDefault();
      setIsOpen((prev) => !prev);
    }
    if (e.key === "Escape") {
      setIsOpen(false);
    }
  }, []);

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const navigate = (href: string) => {
    router.push(href);
    setIsOpen(false);
    setQuery("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          <m.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl h-full md:h-auto md:max-h-[80vh] bg-background border border-zinc-200 dark:border-white/10 md:rounded-2xl shadow-2xl overflow-hidden flex flex-col"
          >
            <div className="p-6 border-b border-zinc-200 dark:border-white/5 bg-zinc-500/5 dark:bg-white/[0.02]">
              <div className="flex items-center gap-4">
                <Search className="text-zinc-500 dark:text-zinc-600" size={20} />
                <input
                  autoFocus
                  placeholder="Search sections, blogs, projects..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none text-lg text-foreground placeholder:text-zinc-500 dark:placeholder:text-zinc-700"
                />
                <div className="hidden md:flex items-center gap-1.5 px-2 py-1 glass rounded text-[10px] text-zinc-500 uppercase font-bold border border-zinc-200 dark:border-white/10">
                  {os === "mac" ? "⌘" : "Ctrl"} + K
                </div>
              </div>
            </div>

            <div className="max-h-[400px] overflow-y-auto p-2 scrollbar-thin">
              {results.length > 0 ? (
                <div className="space-y-1">
                  {results.map((result, i) => (
                    <button
                      key={result.id}
                      onClick={() => navigate(result.href)}
                      className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-zinc-500/10 dark:hover:bg-white/5 transition-colors group text-left"
                    >
                      <div className="h-10 w-10 glass rounded-lg flex items-center justify-center text-zinc-500 group-hover:text-blue-500 border border-zinc-200 dark:border-white/10 group-hover:border-blue-500/50 transition-colors">
                        <result.icon size={20} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {result.title}
                        </p>
                        <p className="text-[10px] uppercase tracking-widest text-zinc-500 dark:text-zinc-600 font-bold">
                          {result.category}
                        </p>
                      </div>
                      <ArrowRight size={14} className="text-zinc-300 dark:text-zinc-800 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" />
                    </button>
                  ))}
                </div>
              ) : query ? (
                <div className="py-12 text-center">
                  <p className="text-zinc-500 text-sm">No results found for "{query}"</p>
                </div>
              ) : (
                <div className="p-4 space-y-8">
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-zinc-600 font-bold mb-4 px-2">Navigation</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {portfolioConfig.navigation
                        .filter(n => n.href !== "#")
                        .map((n) => (
                        <button 
                          key={n.name} 
                          onClick={() => navigate(n.href)}
                          className="flex items-center gap-3 p-3 rounded-xl hover:bg-zinc-500/10 dark:hover:bg-white/5 text-sm text-zinc-600 dark:text-zinc-400 text-left transition-all hover:translate-x-1"
                        >
                          <n.icon size={16} /> {n.name}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-zinc-600 font-bold mb-4 px-2">Actions</h4>
                    <div className="flex flex-wrap gap-2 px-2">
                      {[
                        { name: "Download Resume", href: portfolioConfig.personal.resumeUrl },
                        { name: "Email Me", href: `mailto:${portfolioConfig.personal.email}` },
                        { name: "LinkedIn", href: portfolioConfig.social.linkedin },
                        { name: "GitHub", href: portfolioConfig.social.github },
                      ].map((n) => (
                        <a key={n.name} href={n.href} target="_blank" rel="noreferrer" className="px-3 py-1.5 glass rounded-lg text-xs text-zinc-500 hover:text-white transition-colors">
                          {n.name}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 bg-zinc-500/5 dark:bg-white/[0.02] border-t border-zinc-200 dark:border-white/5 flex items-center justify-between text-[10px] text-zinc-500 font-bold uppercase tracking-widest">
              <div className="flex gap-4">
                <span className="flex items-center gap-1"><span className="px-1.5 py-0.5 bg-zinc-200 dark:bg-white/10 rounded text-[9px]">Enter</span> to select</span>
                <span className="flex items-center gap-1"><span className="px-1.5 py-0.5 bg-zinc-200 dark:bg-white/10 rounded text-[9px]">↑↓</span> to navigate</span>
              </div>
              <span className="flex items-center gap-1"><span className="px-1.5 py-0.5 bg-zinc-200 dark:bg-white/10 rounded text-[9px]">ESC</span> to close</span>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
};
