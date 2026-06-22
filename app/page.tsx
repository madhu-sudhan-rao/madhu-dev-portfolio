"use client";

import React, { useState } from "react";
import { GridBackground } from "@/components/ui/GridBackground";
import { Hero } from "@/components/hero/Hero";
import { ExperienceSection } from "@/components/experience/ExperienceSection";
import { ProjectSection } from "@/components/projects/ProjectSection";
import { useBlogs } from "@/hooks/use-blogs";
import { BookOpen, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const { blogs } = useBlogs();
  const publishedBlogs = blogs
    .filter((b) => b.status === "published")
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

  return (
    <main className="relative min-h-screen bg-background text-foreground selection:bg-blue-500/30">
      <GridBackground className="opacity-10" />
      
      {/* 1. Profile Section */}
      <Hero />

      {/* 2. Experience Section */}
      <ExperienceSection />

      {/* 3. Projects Section */}
      <ProjectSection />

      {/* 4. Recent Writing (Blogs) Section */}
      <section className="py-12">
        <div className="flex items-center gap-3 mb-6 text-zinc-400 dark:text-zinc-500 text-xs font-bold uppercase tracking-[0.4em]">
          <BookOpen size={14} />
          <span>Writing</span>
        </div>

        {publishedBlogs.length > 0 ? (
          <div className="flex flex-col border-t border-zinc-200 dark:border-zinc-800">
            {publishedBlogs.slice(0, 3).map((blog) => (
              <div 
                key={blog.id} 
                className="py-4 border-b border-zinc-200 dark:border-zinc-800 last:border-b-0 flex flex-col md:flex-row md:items-baseline justify-between gap-2"
              >
                <div className="space-y-1">
                  <Link 
                    href={`/blog/${blog.slug}`}
                    className="text-base font-bold text-foreground hover:text-zinc-600 dark:hover:text-zinc-300 hover:underline transition-all"
                  >
                    {blog.title}
                  </Link>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-1">
                    {blog.excerpt}
                  </p>
                </div>
                <div className="text-xs text-zinc-450 dark:text-zinc-500 whitespace-nowrap md:text-right shrink-0">
                  {new Date(blog.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </div>
              </div>
            ))}
            
            {publishedBlogs.length > 3 && (
              <div className="pt-4">
                <Link 
                  href="/blog" 
                  className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-500 dark:text-zinc-400 hover:text-foreground transition-colors group"
                >
                  Show all blogs <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            )}
          </div>
        ) : (
          <div className="py-8 text-center text-sm text-zinc-500 dark:text-zinc-500 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl">
            No articles published yet.
          </div>
        )}
      </section>

      <footer className="py-8 border-t border-zinc-200 dark:border-zinc-850/60 text-center">
        <p className="text-zinc-500 dark:text-zinc-500 text-[10px] font-bold uppercase tracking-[0.4em]">
          © {new Date().getFullYear()} Madhu Sudhan • Engineered with Precision
        </p>
      </footer>
    </main>
  );
}
