"use client";

import React from "react";
import { m } from "framer-motion";
import { Calendar, Clock, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Blog } from "@/hooks/use-blogs";
import { SpotlightCard } from "../ui/Spotlight";
import { cn } from "@/lib/utils";

export const BlogCard = ({ blog, isAdmin, onEdit }: { blog: Blog; isAdmin?: boolean; onEdit?: () => void }) => {
  return (
    <div className="group relative">
      <Link href={`/blog/${blog.slug}`}>
        <SpotlightCard className="h-full border-zinc-200 dark:border-white/5 bg-zinc-500/5 dark:bg-white/[0.02] hover:bg-zinc-500/10 dark:hover:bg-white/[0.04] transition-colors p-0 overflow-hidden rounded-2xl flex flex-col">
          {blog.thumbnail && (
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src={blog.thumbnail}
                alt={blog.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
            </div>
          )}
          
          <div className="p-6 flex flex-col flex-1">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-500 bg-blue-500/10 px-2 py-1 rounded">
                {blog.category}
              </span>
              <div className="flex items-center gap-3 text-zinc-500 text-[10px] font-medium uppercase tracking-widest">
                <span className="flex items-center gap-1">
                  <Clock size={12} /> {blog.readingTime}
                </span>
              </div>
            </div>

            <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-tight">
              {blog.title}
            </h3>
            
            <p className="text-zinc-600 dark:text-zinc-400 text-sm line-clamp-2 mb-6 flex-1 leading-relaxed">
              {blog.excerpt}
            </p>

            <div className="flex items-center justify-between mt-auto pt-4 border-t border-zinc-200 dark:border-white/5">
              <span className="text-zinc-500 dark:text-zinc-600 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1.5">
                <Calendar size={12} /> {new Date(blog.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-500/5 dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-foreground group-hover:bg-blue-600 group-hover:border-blue-500 group-hover:text-white transition-all">
                <ArrowUpRight size={16} />
              </div>
            </div>
          </div>
        </SpotlightCard>
      </Link>
      
      {isAdmin && (
        <button
          onClick={(e) => {
            e.preventDefault();
            onEdit?.();
          }}
          className="absolute top-4 right-4 z-20 h-10 w-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/20"
        >
          <span className="text-xs font-medium">Edit</span>
        </button>
      )}
    </div>
  );
};

export const BlogHero = ({ blog }: { blog: Blog }) => {
  return (
    <Link href={`/blog/${blog.slug}`} className="group relative block w-full aspect-[21/9] min-h-[400px] overflow-hidden rounded-3xl border border-white/10">
      {blog.thumbnail && (
        <img
          src={blog.thumbnail}
          alt={blog.title}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-60"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      
      <div className="absolute inset-0 p-12 flex flex-col justify-end max-w-4xl">
        <m.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-blue-500 bg-blue-500/10 px-3 py-1.5 rounded-full border border-blue-500/20">
              Featured Post
            </span>
            <span className="text-zinc-400 text-xs font-medium uppercase tracking-widest flex items-center gap-1.5">
              <Clock size={14} /> {blog.readingTime}
            </span>
          </div>
          
          <h1 className="text-3xl md:text-6xl font-bold text-foreground group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-tight">
            {blog.title}
          </h1>
          
          <p className="text-zinc-600 dark:text-zinc-400 text-base md:text-xl max-w-2xl line-clamp-2 leading-relaxed">
            {blog.excerpt}
          </p>
          
          <div className="flex items-center gap-4 pt-4">
            <div className="flex items-center gap-2 px-6 py-3 bg-primary text-background rounded-full font-bold text-sm group-hover:bg-blue-600 group-hover:text-white transition-all">
              Read Article
            </div>
            <span className="text-zinc-500 dark:text-zinc-600 text-sm font-bold uppercase tracking-widest">
              {new Date(blog.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </span>
          </div>
        </m.div>
      </div>
    </Link>
  );
};
