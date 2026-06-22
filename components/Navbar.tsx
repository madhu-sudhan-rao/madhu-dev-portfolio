"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Sun, Moon, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { portfolioConfig } from "@/config/portfolio.config";

export const Navbar = () => {
  const pathname = usePathname();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isMac, setIsMac] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (typeof window !== "undefined" && navigator.userAgent.includes("Mac")) {
      setIsMac(true);
    }
  }, []);

  if (!mounted) return null;

  const handleSearchClick = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Experience", href: "/#experience" },
    { name: "Projects", href: "/#projects" },
    { name: "Blog", href: "/blog" },
    { name: "Resume", href: portfolioConfig.personal.resumeUrl, isExternal: true },
  ];

  return (
    <header className="w-full border-b border-zinc-200 dark:border-zinc-800 bg-background/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-[950px] mx-auto px-6 h-14 flex items-center justify-between">
        {/* Left Links */}
        <nav className="flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = link.isExternal 
              ? false 
              : link.href === "/" 
                ? pathname === "/" 
                : pathname.startsWith(link.href.split("#")[0]) && link.href !== "/";

            return link.isExternal ? (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 hover:text-foreground transition-colors uppercase tracking-wider"
              >
                {link.name}
              </a>
            ) : (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  "text-xs font-semibold transition-colors uppercase tracking-wider",
                  isActive
                    ? "text-foreground font-bold"
                    : "text-zinc-500 dark:text-zinc-400 hover:text-foreground"
                )}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Right Side Tools */}
        <div className="flex items-center gap-4">
          {/* Search Trigger */}
          <button
            onClick={handleSearchClick}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-400 dark:text-zinc-500 hover:text-foreground transition-all text-[11px] font-medium"
          >
            <Search size={12} />
            <span>Search</span>
            <kbd className="hidden sm:inline-flex h-4 select-none items-center gap-0.5 rounded border border-zinc-200 dark:border-zinc-850 bg-zinc-100 dark:bg-zinc-800 px-1 font-mono text-[8px] font-medium text-zinc-450 dark:text-zinc-500">
              <span>{isMac ? "⌘" : "Ctrl"}</span>K
            </kbd>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className="p-2 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-500 dark:text-zinc-400 hover:text-foreground transition-colors"
            aria-label="Toggle theme"
          >
            {resolvedTheme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </div>
      </div>
    </header>
  );
};
