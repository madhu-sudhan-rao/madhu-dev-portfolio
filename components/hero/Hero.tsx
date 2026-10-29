"use client";

import React from "react";
import { Mail, FileText } from "lucide-react";
import { FaGithub, FaLinkedin, FaYoutube } from "react-icons/fa";
import { SiSubstack } from "react-icons/si";
import { portfolioConfig } from "@/config/portfolio.config";

const { personal, social } = portfolioConfig;

export const Hero = () => {
  const handleResumeClick = async (url: string) => {
    try {
      const response = await fetch(url, { method: "HEAD" });
      if (response.ok) {
        const link = document.createElement("a");
        link.href = url;
        const filename = url.substring(url.lastIndexOf("/") + 1) || "resume.pdf";
        link.setAttribute("download", filename);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        window.open(url, "_blank", "noopener,noreferrer");
      }
    } catch (error) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <section className="relative py-12 md:py-16 overflow-hidden">
      <div className="w-full relative z-10 flex flex-col gap-6">
        
        {/* Profile and Header Row */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
          {/* Profile Image */}
          <div className="h-16 w-16 rounded-full overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 shrink-0">
            <img 
              src={personal.profileImage || "/profile.jpg"} 
              alt={personal.name} 
              className="w-full h-full object-cover" 
            />
          </div>
          
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left gap-1">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
              {personal.name}
            </h1>
            <div className="text-xs md:text-sm font-medium text-zinc-550 dark:text-zinc-400">
              Full Stack Engineer &bull; Technical Content Creator &bull; YouTuber
            </div>
            <div className="flex items-center gap-2 mt-1.5">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-bold uppercase tracking-wider text-green-600 dark:text-green-500">
                {personal.availability}
              </span>
            </div>
          </div>
        </div>

        {/* Short Bio */}
        <p className="text-sm md:text-base text-zinc-700 dark:text-zinc-450 font-normal leading-relaxed text-center sm:text-left max-w-2xl">
          {personal.shortBio || "Full Stack Engineer focused on scalable web applications and developer education."}
        </p>

        {/* Social Icons & Resume Link */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-5 pt-4 border-t border-zinc-150 dark:border-zinc-850/60">
          <div className="flex items-center gap-4 text-zinc-550 dark:text-zinc-400">
            <a 
              href={social.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-foreground transition-colors"
              aria-label="GitHub"
            >
              <FaGithub size={18} />
            </a>
            <a 
              href={social.linkedin} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-foreground transition-colors"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={18} />
            </a>
            <a 
              href={social.youtube} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-foreground transition-colors"
              aria-label="YouTube"
            >
              <FaYoutube size={18} />
            </a>
            {social.substack && (
              <a 
                href={social.substack} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-foreground transition-colors"
                aria-label="Substack"
              >
                <SiSubstack size={18} />
              </a>
            )}
            <a 
              href={`mailto:${personal.email}`} 
              className="hover:text-foreground transition-colors"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </div>

          <div className="h-4 w-px bg-zinc-200 dark:bg-zinc-800" />

          {/* Resume Button */}
          <button
            onClick={() => handleResumeClick(personal.resumeUrl)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:text-foreground transition-colors cursor-pointer"
            aria-label="Download Resume"
          >
            <FileText size={14} />
            <span>Download Resume</span>
          </button>
        </div>

      </div>
    </section>
  );
};
