"use client";

import React, { useState, useRef, useEffect } from "react";
import { m, AnimatePresence } from "framer-motion";
import { Home, FolderKey, BookOpen, MessageSquare, Plus, Search, Command } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";

import { portfolioConfig } from "@/config/portfolio.config";


export const Dock = ({ onAddBlog }: { onAddBlog: () => void }) => {
  const pathname = usePathname();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [showAddBlog, setShowAddBlog] = useState(false);
  const longPressTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => setMounted(true), []);

  const startLongPress = (name: string) => {
    if (name !== "Blogs") return;
    longPressTimer.current = setTimeout(() => {
      setShowAddBlog(true);
      // Haptic feedback simulation or visual cue could go here
    }, 3000);
  };

  const cancelLongPress = () => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
    }
  };

  if (!mounted) return null;

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 max-w-[95vw]">
      <div className="flex items-center gap-1 md:gap-2 px-3 md:px-4 py-2 md:py-3 glass rounded-full shadow-2xl border border-zinc-200/50 dark:border-white/5 bg-white/70 dark:bg-black/70">
        {portfolioConfig.navigation.map((item, i) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <div
              key={item.name}
              className="relative"
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => {
                setHoveredIndex(null);
                cancelLongPress();
              }}
              onMouseDown={() => startLongPress(item.name)}
              onMouseUp={cancelLongPress}
              onTouchStart={() => startLongPress(item.name)}
              onTouchEnd={cancelLongPress}
            >
              {item.action === "search" ? (
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    window.dispatchEvent(new CustomEvent("open-command-palette"));
                  }}
                  className={cn(
                    "relative z-10 flex h-10 w-10 items-center justify-center rounded-full transition-colors cursor-pointer",
                    "text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                  )}
                >
                  <Icon size={20} />
                </button>
              ) : (
                <Link
                  href={item.href}
                  className={cn(
                    "relative z-10 flex h-10 w-10 items-center justify-center rounded-full transition-colors",
                    isActive 
                      ? "text-zinc-950 dark:text-white font-bold" 
                      : "text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white"
                  )}
                >
                  <Icon size={20} />
                </Link>
              )}

              {hoveredIndex === i && (
                <m.div
                  layoutId="hover-pill"
                  className="absolute inset-0 z-0 rounded-full bg-zinc-500/10 dark:bg-white/10"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}

              {isActive && (
                <m.div
                  layoutId="active-dot"
                  className="absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-blue-500"
                />
              )}
              
              <AnimatePresence>
                {hoveredIndex === i && (
                  <m.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: -45, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute left-1/2 -translate-x-1/2 px-2 py-1 glass rounded-md text-[10px] font-medium text-white pointer-events-none"
                  >
                    {item.name}
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        <AnimatePresence>
          {showAddBlog && (
            <m.button
              initial={{ opacity: 0, width: 0, x: -10 }}
              animate={{ opacity: 1, width: 40, x: 0 }}
              exit={{ opacity: 0, width: 0, x: -10 }}
              onClick={() => {
                onAddBlog();
                setShowAddBlog(false);
              }}
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-blue-500 hover:text-blue-400 transition-colors"
            >
              <Plus size={20} />
            </m.button>
          )}
        </AnimatePresence>



        <div className="h-6 w-px bg-zinc-800/20 mx-1" />

        <button
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          className="relative flex h-10 w-10 items-center justify-center rounded-full text-zinc-400 hover:text-white transition-colors overflow-hidden"
        >
          <m.div
            initial={false}
            animate={{ y: resolvedTheme === "dark" ? 0 : 40, opacity: resolvedTheme === "dark" ? 1 : 0 }}
            className="absolute"
          >
            <Moon size={20} />
          </m.div>
          <m.div
            initial={false}
            animate={{ y: resolvedTheme === "light" ? 0 : -40, opacity: resolvedTheme === "light" ? 1 : 0 }}
            className="absolute"
          >
            <Sun size={20} />
          </m.div>
        </button>
      </div>
    </div>
  );
};
