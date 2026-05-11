"use client";

import React, { useEffect, useState, useMemo } from "react";
import { m, useScroll, useSpring } from "framer-motion";
import { Calendar, Clock, ArrowLeft, Share2, Link as LinkIcon, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { atomDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { useBlogs, Blog } from "@/hooks/use-blogs";
import { GridBackground } from "@/components/ui/GridBackground";
import { Spotlight } from "@/components/ui/Spotlight";
import { BlogCard } from "@/components/blog/BlogCard";
import { cn } from "@/lib/utils";

export default function BlogDetail() {
  const { slug } = useParams();
  const router = useRouter();
  const { blogs, isLoading } = useBlogs();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [toc, setToc] = useState<{ id: string; text: string; level: number }[]>([]);
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    if (!isLoading) {
      const found = blogs.find((b) => b.slug === slug);
      if (found) {
        setBlog(found);
        // Extract headings for TOC
        const headings = found.content.match(/^#{1,3} .+/gm) || [];
        const tocItems = headings.map((h) => {
          const level = h.split(" ")[0].length;
          const text = h.replace(/^#{1,3} /, "");
          const id = text.toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-");
          return { id, text, level };
        });
        setToc(tocItems);
      } else {
        router.push("/blog");
      }
    }
  }, [slug, blogs, isLoading, router]);

  const relatedPosts = useMemo(() => {
    if (!blog) return [];
    return blogs
      .filter((b) => b.id !== blog.id && b.status === "published")
      .filter((b) => b.category === blog.category || b.tags.some(t => blog.tags.includes(t)))
      .slice(0, 2);
  }, [blog, blogs]);

  if (isLoading || !blog) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="h-8 w-8 border-2 border-zinc-200 dark:border-white/20 border-t-blue-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <main className="relative min-h-screen bg-background text-foreground selection:bg-blue-500/30">
      {/* Progress Bar */}
      <m.div
        className="fixed top-0 left-0 right-0 h-1 bg-blue-600 origin-left z-[100]"
        style={{ scaleX }}
      />

      <div className="relative pt-32 pb-40 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Sidebar / TOC */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-32 h-fit">
            <Link 
              href="/blog" 
              className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors mb-12 text-sm font-medium group"
            >
              <div className="h-8 w-8 rounded-full border border-white/5 flex items-center justify-center group-hover:border-white/20 transition-all">
                <ArrowLeft size={16} />
              </div>
              Back to writing
            </Link>

            <div className="space-y-8">
              <div>
                <h4 className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold mb-6">Table of Contents</h4>
                <nav className="flex flex-col gap-4">
                  {toc.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className={cn(
                        "text-sm transition-colors hover:text-blue-500",
                        item.level === 1 ? "text-zinc-700 dark:text-zinc-300 font-bold" : "text-zinc-500 pl-4 border-l border-zinc-200 dark:border-white/5"
                      )}
                    >
                      {item.text}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-8 border-t border-white/5">
                <h4 className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 font-bold mb-6">Share Story</h4>
                <div className="flex gap-4">
                  <button className="h-10 w-10 glass rounded-full flex items-center justify-center hover:bg-zinc-500/10 dark:hover:bg-white/10 transition-colors border border-zinc-200 dark:border-white/10">
                    <Share2 size={18} />
                  </button>
                  <button className="h-10 w-10 glass rounded-full flex items-center justify-center hover:bg-zinc-500/10 dark:hover:bg-white/10 transition-colors border border-zinc-200 dark:border-white/10">
                    <LinkIcon size={18} />
                  </button>
                  <button className="h-10 w-10 glass rounded-full flex items-center justify-center hover:bg-zinc-500/10 dark:hover:bg-white/10 transition-colors border border-zinc-200 dark:border-white/10">
                    <Share2 size={18} />
                  </button>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <article className="lg:col-span-9 max-w-4xl">
            {/* Header */}
            <header className="mb-16">
              <div className="flex items-center gap-3 mb-8">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-500 bg-blue-500/10 px-3 py-1.5 rounded-full">
                  {blog.category}
                </span>
                <span className="text-zinc-500 text-xs font-medium uppercase tracking-widest flex items-center gap-2">
                  <Clock size={14} /> {blog.readingTime}
                </span>
              </div>
              
              <m.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[clamp(2.5rem,8vw,4rem)] md:text-6xl font-bold text-foreground mb-8 leading-[1.1] md:leading-tight tracking-tight"
              >
                {blog.title}
              </m.h1>

              <m.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-lg md:text-2xl text-zinc-600 dark:text-zinc-400 leading-relaxed font-light mb-12"
              >
                {blog.excerpt}
              </m.p>

              <div className="flex items-center justify-between py-8 border-y border-zinc-200 dark:border-white/5">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 border border-zinc-200 dark:border-white/10" />
                  <div>
                    <p className="text-sm font-bold text-foreground">Madhusudhan Rao</p>
                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Lead Engineer</p>
                  </div>
                </div>
                <p className="text-[10px] text-zinc-500 uppercase tracking-[0.2em] font-bold">
                  {new Date(blog.publishedAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
            </header>

            {blog.thumbnail && (
              <m.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="mb-16 aspect-video overflow-hidden rounded-3xl border border-white/10 shadow-2xl"
              >
                <img src={blog.thumbnail} alt={blog.title} className="w-full h-full object-cover" />
              </m.div>
            )}

            {/* Markdown Body */}
            <div className="prose dark:prose-invert prose-lg max-w-none prose-headings:scroll-mt-32 prose-headings:font-bold prose-a:text-blue-600 dark:prose-a:text-blue-500 hover:prose-a:text-blue-400 prose-img:rounded-2xl prose-pre:bg-transparent prose-pre:p-0">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  h1: ({ node, ...props }) => <h1 id={props.children?.toString().toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-")} className="tracking-tight" {...props} />,
                  h2: ({ node, ...props }) => <h2 id={props.children?.toString().toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-")} className="tracking-tight" {...props} />,
                  h3: ({ node, ...props }) => <h3 id={props.children?.toString().toLowerCase().replace(/[^\w\s-]/g, "").replace(/\s+/g, "-")} className="tracking-tight" {...props} />,
                  code({ node, inline, className, children, ...props }: any) {
                    const match = /language-(\w+)/.exec(className || "");
                    return !inline && match ? (
                      <div className="relative group my-12">
                        <div className="absolute -inset-2 bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="relative glass rounded-xl overflow-hidden border border-zinc-200 dark:border-white/10">
                          <div className="flex items-center justify-between px-4 py-2 bg-zinc-500/5 dark:bg-white/5 border-b border-zinc-200 dark:border-white/10">
                            <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{match[1]}</span>
                            <div className="flex gap-1.5">
                              <div className="h-2 w-2 rounded-full bg-red-500/50" />
                              <div className="h-2 w-2 rounded-full bg-yellow-500/50" />
                              <div className="h-2 w-2 rounded-full bg-green-500/50" />
                            </div>
                          </div>
                          <SyntaxHighlighter
                            style={atomDark}
                            language={match[1]}
                            PreTag="div"
                            className="!bg-transparent !m-0 !p-6"
                            {...props}
                          >
                            {String(children).replace(/\n$/, "")}
                          </SyntaxHighlighter>
                        </div>
                      </div>
                    ) : (
                      <code className="bg-zinc-500/10 dark:bg-white/10 px-1.5 py-0.5 rounded text-blue-600 dark:text-blue-400 font-bold" {...props}>
                        {children}
                      </code>
                    );
                  },
                }}
              >
                {blog.content}
              </ReactMarkdown>
            </div>

            {/* Footer */}
            <footer className="mt-24 pt-16 border-t border-zinc-200 dark:border-white/5">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-24">
                <div className="space-y-4">
                  <h4 className="text-2xl font-bold text-foreground">Tags</h4>
                  <div className="flex flex-wrap gap-2">
                    {blog.tags.map((tag) => (
                      <span key={tag} className="px-4 py-2 glass rounded-full text-xs font-bold text-zinc-500 dark:text-zinc-400 hover:text-foreground hover:bg-zinc-500/10 dark:hover:bg-white/10 transition-all cursor-default border border-zinc-200 dark:border-white/10">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
                <button className="flex items-center gap-3 px-8 py-4 bg-primary text-background rounded-full font-bold hover:bg-blue-600 hover:text-white transition-all active:scale-95 shadow-xl">
                  <Share2 size={20} /> Share Article
                </button>
              </div>

              {/* Related Posts */}
              {relatedPosts.length > 0 && (
                <div className="space-y-12">
                  <div className="flex items-center justify-between">
                    <h3 className="text-3xl font-bold text-foreground tracking-tighter">Recommended Reading</h3>
                    <Link href="/blog" className="text-sm font-bold text-blue-600 dark:text-blue-500 hover:text-blue-400 flex items-center gap-2">
                      View all posts <ChevronRight size={16} />
                    </Link>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {relatedPosts.map((post) => (
                      <BlogCard key={post.id} blog={post} />
                    ))}
                  </div>
                </div>
              )}
            </footer>
          </article>
        </div>
      </div>
    </main>
  );
}
