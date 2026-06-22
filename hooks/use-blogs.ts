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

const DEFAULT_BLOGS: Blog[] = [
  {
    id: "seed-blog-1",
    title: "Optimizing Three.js Rendering Pipelines for Enterprise Logistics",
    slug: "optimizing-threejs-rendering-pipelines",
    excerpt: "How we batched draw calls and designed custom WebGL shaders to render over 10,000 active shipment nodes at a smooth 60fps.",
    category: "Graphics Engineering",
    tags: ["Three.js", "WebGL", "Performance", "React"],
    readingTime: "5 min read",
    publishedAt: "2026-05-15T08:00:00.000Z",
    status: "published",
    content: `# Optimizing Three.js Rendering Pipelines for Enterprise Logistics

When dealing with large-scale logistics and asset tracking, visual fidelity and performance are often in direct opposition. In this post, I detail how we optimized our shipment tracking visual module, batching thousands of moving elements to achieve 60fps.

## The Problem
Our logistics platform needed to display 10,000+ active courier nodes across a 3D globe. When rendering each node as a separate Three.js Mesh, the CPU draw call overhead brought the page frame rate down to 12fps.

## The Solution
1. **Instanced Meshes**: Instead of creating 10,000 individual Mesh objects, we shifted to using a single \`InstancedMesh\`. This compressed 10,000 draw calls into a single GPU instruction.
2. **Custom Shaders**: We offloaded trajectory calculations to vertex shaders on the GPU. Instead of calculating node positions in JavaScript on every tick, we passed timestamps as uniforms.

\`\`\`javascript
// Custom GLSL Shader segment for node displacement
void main() {
  vec3 pos = position;
  float progress = mod(u_time * speed, 1.0);
  pos += getTrajectoryOffset(progress);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
\`\`\`

## Impact
- **Draw Calls**: Reduced from **10,000+** to **2**.
- **Frame Rate**: Stabilized at a solid **60fps** even on mobile web views.
`
  },
  {
    id: "seed-blog-2",
    title: "Building a Real-Time State Sync Engine with WebSockets",
    slug: "building-realtime-state-sync-engine-websockets",
    excerpt: "A deep dive into strategy-pattern filtering, conflict-free state resolution, and minimizing message payload to achieve sub-50ms synchronizations.",
    category: "Backend & Systems",
    tags: ["WebSockets", "Node.js", "Architecture", "Zustand"],
    readingTime: "7 min read",
    publishedAt: "2026-04-20T09:30:00.000Z",
    status: "published",
    content: `# Building a Real-Time State Sync Engine with WebSockets

Building real-time collaboration tools requires resilient WebSocket architecture and smart conflict resolution algorithms.

## Design Goals
- Connection latency under 50ms.
- Reconnection policies that handle flaky network transitions gracefully.
- Conflict resolution using simple Operational Transformation or CRDT structures.

## Implementing the Connection Manager
We built a robust wrapper around the native WebSocket API in TypeScript that automatically handles heartbeats and exponential backoff.

\`\`\`typescript
class WebSocketClient {
  private ws: WebSocket | null = null;
  private reconnectAttempts = 0;

  connect(url: string) {
    this.ws = new WebSocket(url);
    this.ws.onclose = () => this.handleReconnect();
  }

  private handleReconnect() {
    const delay = Math.min(1000 * Math.pow(2, this.reconnectAttempts), 30000);
    setTimeout(() => {
      this.reconnectAttempts++;
      this.connect(this.url);
    }, delay);
  }
}
\`\`\`

## Key Takeaways
Always validate payloads, use binary serialization (like Protobuf or MsgPack) when size is a bottleneck, and separate client-state synchronization from persistent database writes.
`
  },
  {
    id: "seed-blog-3",
    title: "Architecting Scalable Compound Components in React and TypeScript",
    slug: "architecting-scalable-compound-components-react",
    excerpt: "Best practices for writing highly reusable component libraries with robust generic types, strict accessibility checkouts, and clean APIs.",
    category: "Frontend Architecture",
    tags: ["React", "TypeScript", "UI/UX", "Design Systems"],
    readingTime: "4 min read",
    publishedAt: "2026-03-10T14:15:00.000Z",
    status: "published",
    content: `# Architecting Scalable Compound Components in React and TypeScript

Design systems live or die by their accessibility and developer experience (DX). Compound components provide a clean pattern to keep APIs flexible.

## The Compound Component Pattern
Instead of passing dozens of configuration props to a single component, divide them into modular sub-components that share state context.

\`\`\`tsx
// Example Select component API
<Select defaultValue="option-1">
  <Select.Trigger />
  <Select.Content>
    <Select.Item value="option-1">Option 1</Select.Item>
    <Select.Item value="option-2">Option 2</Select.Item>
  </Select.Content>
</Select>
\`\`\`

Using React's context API internally, we share open/closed states and keyboard navigation handlers while letting developers control markup layout freely.
`
  }
];

export function useBlogs() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load from localStorage, fallback to DEFAULT_BLOGS
  useEffect(() => {
    const saved = localStorage.getItem("madhu-portfolio-blogs");
    if (saved) {
      try {
        setBlogs(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse blogs", e);
        setBlogs(DEFAULT_BLOGS);
      }
    } else {
      setBlogs(DEFAULT_BLOGS);
      localStorage.setItem("madhu-portfolio-blogs", JSON.stringify(DEFAULT_BLOGS));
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
