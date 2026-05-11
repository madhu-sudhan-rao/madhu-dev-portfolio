"use client";

import React, { useState } from "react";
import { X, Save, Eye, Edit3, Image as ImageIcon, Tag, Trash2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import TextareaAutosize from "react-textarea-autosize";
import { Blog } from "@/hooks/use-blogs";
import { cn } from "@/lib/utils";

export const BlogEditor = ({
  blog,
  onSave,
  onCancel,
  onDelete,
}: {
  blog?: Partial<Blog>;
  onSave: (data: any) => void;
  onCancel: () => void;
  onDelete?: () => void;
}) => {
  const [formData, setFormData] = useState({
    title: blog?.title || "",
    excerpt: blog?.excerpt || "",
    content: blog?.content || "",
    category: blog?.category || "Engineering",
    tags: blog?.tags?.join(", ") || "",
    thumbnail: blog?.thumbnail || "",
    status: blog?.status || "draft",
  });
  const [view, setView] = useState<"edit" | "preview">("edit");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    onSave({
      ...formData,
      tags: formData.tags.split(",").map((t) => t.trim()).filter(Boolean),
    });
  };

  return (
    <div className="fixed inset-0 z-[110] bg-black flex flex-col">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-black/50 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <button onClick={onCancel} className="p-2 hover:bg-white/10 rounded-full transition-colors text-zinc-400 hover:text-white">
            <X size={20} />
          </button>
          <h2 className="text-sm font-medium text-white">{blog?.id ? "Edit Post" : "New Post"}</h2>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex bg-white/5 p-1 rounded-lg border border-white/10 mr-2">
            <button
              onClick={() => setView("edit")}
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all",
                view === "edit" ? "bg-white/10 text-white shadow-sm" : "text-zinc-400 hover:text-white"
              )}
            >
              <Edit3 size={14} /> Write
            </button>
            <button
              onClick={() => setView("preview")}
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all",
                view === "preview" ? "bg-white/10 text-white shadow-sm" : "text-zinc-400 hover:text-white"
              )}
            >
              <Eye size={14} /> Preview
            </button>
          </div>

          {onDelete && (
            <button
              onClick={onDelete}
              className="p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors mr-2"
              title="Delete Post"
            >
              <Trash2 size={18} />
            </button>
          )}

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
          >
            <option value="draft">Draft</option>
            <option value="published">Publish</option>
          </select>

          <button
            onClick={handleSave}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium px-4 py-2 rounded-lg transition-colors"
          >
            <Save size={16} /> Save Post
          </button>
        </div>
      </div>

      {/* Editor Area */}
      <div className="flex-1 overflow-y-auto bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto px-6 py-12">
          {view === "edit" ? (
            <div className="space-y-8">
              {/* Metadata */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 glass rounded-2xl border border-white/5">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Category</label>
                  <input
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-white/10 py-2 focus:border-blue-500 outline-none text-sm"
                    placeholder="e.g. Design, Engineering"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Tags (comma separated)</label>
                  <div className="flex items-center gap-2 border-b border-white/10 focus-within:border-blue-500">
                    <Tag size={14} className="text-zinc-500" />
                    <input
                      name="tags"
                      value={formData.tags}
                      onChange={handleChange}
                      className="w-full bg-transparent py-2 outline-none text-sm"
                      placeholder="react, framer, tailwind"
                    />
                  </div>
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Thumbnail URL</label>
                  <div className="flex items-center gap-2 border-b border-white/10 focus-within:border-blue-500">
                    <ImageIcon size={14} className="text-zinc-500" />
                    <input
                      name="thumbnail"
                      value={formData.thumbnail}
                      onChange={handleChange}
                      className="w-full bg-transparent py-2 outline-none text-sm"
                      placeholder="https://images.unsplash.com/..."
                    />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <TextareaAutosize
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="Post Title"
                  className="w-full bg-transparent text-5xl font-bold text-white placeholder:text-zinc-800 outline-none resize-none leading-tight"
                />
                <TextareaAutosize
                  name="excerpt"
                  value={formData.excerpt}
                  onChange={handleChange}
                  placeholder="Brief summary of the post..."
                  className="w-full bg-transparent text-xl text-zinc-400 placeholder:text-zinc-800 outline-none resize-none leading-relaxed"
                />
                <div className="h-px bg-white/5 my-8" />
                <TextareaAutosize
                  name="content"
                  value={formData.content}
                  onChange={handleChange}
                  placeholder="Start writing your story..."
                  minRows={10}
                  className="w-full bg-transparent text-lg text-zinc-300 placeholder:text-zinc-800 outline-none resize-none leading-relaxed min-h-[500px]"
                />
              </div>
            </div>
          ) : (
            <div className="prose prose-invert prose-lg max-w-none">
              <div className="mb-12">
                <div className="flex items-center gap-2 text-blue-500 text-sm font-medium mb-4 uppercase tracking-widest">
                  <span>{formData.category}</span>
                  <span className="w-1 h-1 rounded-full bg-zinc-700" />
                  <span>PREVIEW MODE</span>
                </div>
                <h1 className="text-5xl font-bold text-white mb-6 leading-tight">{formData.title || "Untitled Post"}</h1>
                <p className="text-xl text-zinc-400 leading-relaxed italic">{formData.excerpt}</p>
                {formData.thumbnail && (
                  <img src={formData.thumbnail} alt="Preview" className="w-full aspect-video object-cover rounded-2xl my-10 border border-white/10 shadow-2xl" />
                )}
              </div>
              <div className="markdown-content">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {formData.content || "*No content yet*"}
                </ReactMarkdown>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
