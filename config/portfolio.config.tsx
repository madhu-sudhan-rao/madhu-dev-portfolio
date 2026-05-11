import React from "react";
import { 
  Home, 
  FolderKey, 
  BookOpen, 
  MessageSquare, 
  Search,
  Sparkles,
  ArrowRight,
  Layers,
  Database,
  Settings,
  Building2,
  Calendar,
  MapPin,
  Terminal,
  Globe
} from "lucide-react";
import { 
  SiReact, 
  SiTypescript, 
  SiNextdotjs, 
  SiAngular, 
  SiJavascript, 
  SiRedux, 
  SiTailwindcss, 
  SiFramer,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiDocker,
  SiGithubactions,
  SiGit,
  SiPostman,
  SiJira,
  SiThreedotjs
} from "react-icons/si";
import { FaAmazon, FaGithub, FaLinkedin, FaYoutube } from "react-icons/fa";
import { PortfolioConfig } from "../types/portfolio";

// Previews are imported here to be used in project objects
import { DevFlowPreview, LogisticsPreview, DesignSystemPreview } from "../components/projects/ProjectCard";

export const portfolioConfig: PortfolioConfig = {
  personal: {
    name: "Madhu Sudhan",
    fullName: "Madhusudhan Rao",
    role: "Senior Frontend Engineer",
    subtitle: "Building elite digital experiences",
    shortBio: "Frontend Engineer focused on building performant, visually polished, and accessible digital products.",
    longBio: "I specialize in architecting complex frontend systems, optimizing performance for enterprise-grade applications, and creating educational content for the developer community.",
    email: "madhusudhanrao391@gmail.com",
    phone: "+91 7382036544",
    location: "Visakhapatnam, India",
    availability: "Available for Frontend Opportunities",
    resumeUrl: "/resume.pdf",
    profileImage: "/profile.jpg",
    yearsOfExperience: "2+",
  },
  social: {
    github: "https://github.com/madhu-sudhan-rao",
    linkedin: "https://www.linkedin.com/in/madhu-sudhana-rao/",
    youtube: "https://www.youtube.com/@madhu-sudhan-39",
    portfolio: "https://madhu.dev",
  },
  hero: {
    title: "Hey, I'm",
    roles: ["Web Developer", "Content Creator", "YouTuber"],
    description: "Frontend Engineer focused on building performant, visually polished, and accessible digital products. Creating content that helps developers master the craft of web engineering.",
    metrics: [
      { label: "Years Experience", value: "3+" },
      { label: "Frontend Specialist", value: "React/Angular" },
      { label: "Active Projects", value: "10+" },
      { label: "Technical Creator", value: "Educational Content" },
    ],
    ctaButtons: [
      { label: "View Case Studies", href: "#projects", primary: true },
      { label: "Contact Me", href: "/contact", primary: false },
    ],
  },
  navigation: [
    { name: "Home", icon: Home, href: "/" },
    { name: "Projects", icon: FolderKey, href: "/projects" },
    { name: "Blogs", icon: BookOpen, href: "/blog" },
    { name: "Search", icon: Search, href: "#", action: "search" },
    { name: "Contact", icon: MessageSquare, href: "/contact" },
  ],
  skills: [
    {
      title: "Frontend",
      icon: <Layers size={14} />,
      skills: [
        { name: "React", icon: <SiReact />, color: "text-blue-400" },
        { name: "Next.js", icon: <SiNextdotjs />, color: "text-white" },
        { name: "Angular", icon: <SiAngular />, color: "text-red-500" },
        { name: "TypeScript", icon: <SiTypescript />, color: "text-blue-500" },
        { name: "JavaScript", icon: <SiJavascript />, color: "text-yellow-400" },
        { name: "Redux", icon: <SiRedux />, color: "text-purple-500" },
        { name: "Tailwind", icon: <SiTailwindcss />, color: "text-cyan-400" },
        { name: "Framer", icon: <SiFramer />, color: "text-pink-500" },
      ]
    },
    {
      title: "Backend & DB",
      icon: <Database size={14} />,
      skills: [
        { name: "Node.js", icon: <SiNodedotjs />, color: "text-green-500" },
        { name: "Express", icon: <SiExpress />, color: "text-zinc-400" },
        { name: "PostgreSQL", icon: <SiPostgresql />, color: "text-blue-400" },
        { name: "MongoDB", icon: <SiMongodb />, color: "text-green-500" },
        { name: "REST APIs", icon: <Globe size={14} />, color: "text-blue-400" },
      ]
    },
    {
      title: "DevOps & Tools",
      icon: <Settings size={14} />,
      skills: [
        { name: "Docker", icon: <SiDocker />, color: "text-blue-400" },
        { name: "AWS", icon: <FaAmazon />, color: "text-orange-500" },
        { name: "GitHub Actions", icon: <SiGithubactions />, color: "text-blue-500" },
        { name: "Git", icon: <SiGit />, color: "text-orange-600" },
        { name: "Postman", icon: <SiPostman />, color: "text-orange-500" },
        { name: "Jira", icon: <SiJira />, color: "text-blue-500" },
      ]
    }
  ],
  experience: [
    {
      company: "Imaginnovate Tech Solutions",
      role: "Frontend Web Developer",
      location: "Visakhapatnam",
      duration: "May 2023 – Present",
      description: "Architected and delivered full UI of large-scale logistics SaaS applications.",
      highlights: [
        "Architected a logistics SaaS SPA with React & TypeScript",
        "Reduced page load times by 40% via code splitting & profiling",
        "Built scalable Redux state for enterprise dashboards",
        "Eliminated race conditions in complex data workflows",
        "Implemented TanStack Query caching & optimistic updates",
        "Engineered Three.js 3D module used by 10+ enterprise clients",
        "Automated CI/CD via GitHub Actions (90% fewer failures)",
        "Reduced release cycles from days to hours"
      ],
      metrics: [
        { label: "Performance Boost", value: "40%" },
        { label: "Deployment Failures", value: "-90%" },
        { label: "Release Cycles", value: "Days → Hours" }
      ],
      stack: [
        { name: "React", icon: <SiReact />, color: "text-blue-400" },
        { name: "Angular", icon: <SiAngular />, color: "text-red-500" },
        { name: "TypeScript", icon: <SiTypescript />, color: "text-blue-500" },
        { name: "Redux", icon: <SiRedux />, color: "text-purple-500" },
        { name: "Three.js", icon: <SiThreedotjs />, color: "text-zinc-300" },
        { name: "GitHub Actions", icon: <SiGithubactions />, color: "text-blue-500" },
        { name: "Docker", icon: <SiDocker />, color: "text-blue-400" }
      ]
    }
  ],
  projects: [
    {
      title: "DevFlow",
      summary: "A high-performance developer productivity platform featuring real-time state synchronization, fuzzy-search command palettes, and advanced data virtualization.",
      year: "2024",
      category: "Product Engineering",
      stack: ["React 19", "TypeScript", "Zustand", "TanStack Query", "WebSockets", "Playwright"],
      highlights: [
        "Real-time WebSocket sync with conflict resolution",
        "Undo/Redo engine powered by Command Pattern",
        "Strategy-pattern filtering with URL-persisted state",
        "Lighthouse score improved from 54 to 94"
      ],
      metrics: [
        { label: "LCP Reduction", value: "58%" },
        { label: "Sync Latency", value: "<50ms" }
      ],
      layout: "left",
      previewComponent: <DevFlowPreview />
    },
    {
      title: "3D Logistics",
      summary: "Real-time enterprise shipment tracking visualization module. Integrated complex Three.js rendering pipelines within a scalable React architecture.",
      year: "2023",
      category: "3D Visualization",
      stack: ["React", "Three.js", "TypeScript", "WebSockets", "REST APIs"],
      highlights: [
        "Enterprise-grade real-time 3D shipment tracking",
        "Custom shader-based rendering for 10k+ nodes",
        "Defined rendering pipeline and API contracts",
        "Used by 10+ Fortune 500 enterprise clients"
      ],
      metrics: [
        { label: "Node Count", value: "10k+" },
        { label: "Frame Rate", value: "60fps" }
      ],
      layout: "right",
      previewComponent: <LogisticsPreview />
    },
    {
      title: "Core Design System",
      summary: "A scalable, accessible frontend component library built for enterprise consistency. Implemented using compound component patterns and strict TypeScript generics.",
      year: "2023–2024",
      category: "Architecture",
      stack: ["React", "TypeScript", "Storybook", "Jest", "RTL"],
      highlights: [
        "Built 20+ accessible, reusable UI components",
        "Compound component architecture for maximum flexibility",
        "Automated design token generation pipeline",
        "Enforced consistency across 5+ internal products"
      ],
      metrics: [
        { label: "Components", value: "24" },
        { label: "Coverage", value: "92%" }
      ],
      layout: "left",
      previewComponent: <DesignSystemPreview />
    }
  ],
  seo: {
    title: "Madhusudhan Rao | Senior Frontend Engineer",
    description: "A premium portfolio showcasing elite UI/UX and engineering excellence.",
    keywords: ["Frontend Engineer", "React", "TypeScript", "UI/UX", "Engineering"],
    ogImage: "/og-image.jpg",
    siteUrl: "https://madhu.dev",
  }
};
