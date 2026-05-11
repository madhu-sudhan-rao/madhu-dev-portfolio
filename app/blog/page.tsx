"use client";

import React, { useState, useMemo } from "react";
import { m, AnimatePresence } from "framer-motion";
import { Search, SlidersHorizontal, Plus, BookOpen, LayoutGrid, List } from "lucide-react";
import { useBlogs, Blog } from "@/hooks/use-blogs";
import { BlogCard, BlogHero } from "@/components/blog/BlogCard";
import { AdminModal } from "@/components/blog/AdminModal";
import { BlogEditor } from "@/components/blog/BlogEditor";
import { GridBackground, AuroraBackground } from "@/components/ui/GridBackground";
import { Spotlight } from "@/components/ui/Spotlight";
import { cn } from "@/lib/utils";

export default function BlogPage() {
  const { blogs, addBlog, updateBlog, deleteBlog, isLoading } = useBlogs();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isAdmin, setIsAdmin] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [editingBlog, setEditingBlog] = useState<Partial<Blog> | null>(null);

  const categories = useMemo(() => {
    const cats = ["All", ...Array.from(new Set(blogs.map((b) => b.category)))];
    return cats;
  }, [blogs]);

  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      const matchesSearch = blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          blog.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = selectedCategory === "All" || blog.category === selectedCategory;
      const isVisible = isAdmin || blog.status === "published";
      return matchesSearch && matchesCategory && isVisible;
    });
  }, [blogs, searchQuery, selectedCategory, isAdmin]);

  const featuredBlog = useMemo(() => {
    return blogs.find(b => b.status === "published") || blogs[0];
  }, [blogs]);

  React.useEffect(() => {
    const handleOpenAdmin = () => setShowAdminModal(true);
    window.addEventListener("open-admin-modal", handleOpenAdmin);
    return () => window.removeEventListener("open-admin-modal", handleOpenAdmin);
  }, []);

  const handleSaveBlog = (data: any) => {
    if (editingBlog?.id) {
      updateBlog(editingBlog.id, data);
    } else {
      addBlog(data);
    }
    setEditingBlog(null);
  };

  const handleDeleteBlog = () => {
    if (editingBlog?.id) {
      if (confirm("Are you sure you want to delete this post?")) {
        deleteBlog(editingBlog.id);
        setEditingBlog(null);
      }
    }
  };

  return (
    <main className="relative min-h-screen bg-background text-foreground selection:bg-blue-500/30 overflow-x-hidden">
      <AuroraBackground />
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="var(--accent)" />
      
      {/* Navbar / Dock is now global in LayoutWrapper */}

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-40">
        {/* Header */}
        <div className="flex flex-col gap-4 mb-20">
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 text-blue-500 text-sm font-bold uppercase tracking-[0.3em]"
          >
            <BookOpen size={16} />
            <span>Journal & Insights</span>
          </m.div>
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <m.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-[clamp(3.5rem,10vw,6rem)] md:text-8xl font-bold tracking-tighter text-foreground leading-[0.9]"
            >
              Writing.
            </m.h1>
            
            <m.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="max-w-md text-zinc-600 dark:text-zinc-400 text-lg leading-relaxed font-medium"
            >
              Thoughts on software engineering, design systems, and the future of creative technology.
            </m.p>
          </div>
        </div>

        {/* Featured Section */}
        {!searchQuery && selectedCategory === "All" && featuredBlog && (
          <m.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-24"
          >
            <BlogHero blog={featuredBlog} />
          </m.div>
        )}

        {/* Filters & Search */}
        <div className="sticky top-8 z-40 flex flex-col md:flex-row gap-4 mb-12 p-2 glass rounded-2xl border border-zinc-200 dark:border-white/5 shadow-2xl">
          <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-blue-500 transition-colors" size={18} />
            <input
              type="text"
              placeholder="Search articles, tags, or topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent py-3 pl-12 pr-4 rounded-xl text-sm focus:outline-none placeholder:text-zinc-500 dark:placeholder:text-zinc-600 text-foreground font-medium"
            />
          </div>
          
          <div className="flex gap-2 p-1 overflow-x-auto no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all uppercase tracking-widest",
                  selectedCategory === cat 
                    ? "bg-primary text-background shadow-lg" 
                    : "text-zinc-500 hover:text-foreground hover:bg-zinc-500/10 dark:hover:bg-white/5"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {filteredBlogs.length > 0 ? (
          <m.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredBlogs.map((blog, idx) => (
                <m.div
                  key={blog.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: idx * 0.05 }}
                  layout
                >
                  <BlogCard 
                    blog={blog} 
                    isAdmin={isAdmin} 
                    onEdit={() => setEditingBlog(blog)}
                  />
                </m.div>
              ))}
            </AnimatePresence>
          </m.div>
        ) : (
          <div className="flex flex-col items-center justify-center py-40 text-center">
            <div className="h-20 w-20 bg-zinc-500/5 dark:bg-zinc-900 rounded-full flex items-center justify-center mb-6 border border-zinc-200 dark:border-white/5">
              <BookOpen size={32} className="text-zinc-400 dark:text-zinc-700" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">No articles found</h3>
            <p className="text-zinc-500 max-w-xs font-medium">
              Try adjusting your search or filter to find what you're looking for.
            </p>
          </div>
        )}
      </div>

      {/* Admin UI */}
      <AdminModal 
        isOpen={showAdminModal} 
        onClose={() => setShowAdminModal(false)}
        onSuccess={() => {
          setIsAdmin(true);
          setShowAdminModal(false);
          setEditingBlog({});
        }}
      />

      <AnimatePresence>
        {editingBlog && (
          <BlogEditor
            blog={editingBlog}
            onSave={handleSaveBlog}
            onCancel={() => setEditingBlog(null)}
            onDelete={editingBlog.id ? handleDeleteBlog : undefined}
          />
        )}
      </AnimatePresence>

      {isAdmin && (
        <div className="fixed top-8 right-8 z-[60]">
          <div className="flex items-center gap-3 px-4 py-2 bg-blue-600 rounded-full shadow-lg border border-blue-400/50">
            <div className="h-2 w-2 rounded-full bg-background animate-pulse" />
            <span className="text-xs font-bold text-background uppercase tracking-widest">Admin Mode</span>
            <button 
              onClick={() => setIsAdmin(false)}
              className="ml-2 p-1 hover:bg-white/10 rounded-full transition-colors text-background"
            >
              <Plus className="rotate-45" size={14} />
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
