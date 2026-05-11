"use client";

import { useState, useEffect, useCallback } from "react";

export interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  thumbnail?: string;
  tags: string[];
  category: string;
  readingTime: string;
  publishedAt: string;
  status: "draft" | "published";
}

export function useBlogs() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("madhu-portfolio-blogs");
    if (saved) {
      try {
        setBlogs(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse blogs", e);
      }
    }
    setIsLoading(false);
  }, []);

  // Save to localStorage
  const saveBlogs = useCallback((updatedBlogs: Blog[]) => {
    setBlogs(updatedBlogs);
    localStorage.setItem("madhu-portfolio-blogs", JSON.stringify(updatedBlogs));
  }, []);

  const calculateReadingTime = (content: string) => {
    const wordsPerMinute = 200;
    const words = content.trim().split(/\s+/).length;
    const minutes = Math.ceil(words / wordsPerMinute);
    return `${minutes} min read`;
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .trim();
  };

  const addBlog = (blogData: Omit<Blog, "id" | "publishedAt" | "readingTime" | "slug">) => {
    const newBlog: Blog = {
      ...blogData,
      id: crypto.randomUUID(),
      slug: generateSlug(blogData.title),
      readingTime: calculateReadingTime(blogData.content),
      publishedAt: new Date().toISOString(),
    };
    const updated = [newBlog, ...blogs];
    saveBlogs(updated);
    return newBlog;
  };

  const updateBlog = (id: string, updates: Partial<Blog>) => {
    const updated = blogs.map((b) => {
      if (b.id === id) {
        const merged = { ...b, ...updates };
        if (updates.title) merged.slug = generateSlug(updates.title);
        if (updates.content) merged.readingTime = calculateReadingTime(merged.content);
        return merged;
      }
      return b;
    });
    saveBlogs(updated);
  };

  const deleteBlog = (id: string) => {
    const updated = blogs.filter((b) => b.id !== id);
    saveBlogs(updated);
  };

  return {
    blogs,
    isLoading,
    addBlog,
    updateBlog,
    deleteBlog,
  };
}
