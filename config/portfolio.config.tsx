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
  Globe,
  Server,
  Activity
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
  SiThreedotjs,
  SiHtml5,
  SiCss,
  SiMysql,
  SiFirebase,
  SiSpringboot
} from "react-icons/si";
import { FaAmazon, FaGithub, FaLinkedin, FaYoutube } from "react-icons/fa";
import { PortfolioConfig } from "../types/portfolio";
const resumeUrl = "/resume/Madhu-Sudhan-Full-Stack-Developer.pdf";

export const portfolioConfig: PortfolioConfig = {
  personal: {
    name: "Madhu Sudhan",
    fullName: "Madhusudhan Rao",
    role: "Full Stack Engineer & Technical Content Creator",
    subtitle: "Building elite digital experiences",
    shortBio: "Full Stack Engineer with expertise in building scalable web applications using React, Angular, Node.js, TypeScript, Spring Boot, REST APIs, WebSockets, modern databases, and cloud deployment workflows.",
    longBio: "I specialize in architecting scalable backend systems and high-performance frontend applications, optimizing end-to-end performance for enterprise-grade applications.",
    email: "madhusudhanrao391@gmail.com",
    phone: "+91 7382036544",
    location: "Visakhapatnam, India",
    availability: "Available for Full Stack Opportunities",
    resumeUrl: resumeUrl,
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
    roles: [
      "Full Stack Engineer",
      "React & Angular Specialist",
      "Technical Content Creator"
    ],
    description: "Full Stack Engineer with 3+ years of experience building scalable SaaS products, enterprise applications, and modern web experiences. Passionate about performance, architecture, developer experience, and creating educational content for aspiring developers.",
    metrics: [
      { label: "Years Experience", value: "3+" },
      { label: "Full Stack Specialist", value: "React/Angular/Node" },
      { label: "Active Projects", value: "10+" },
      { label: "Technical Creator", value: "Educational Content" },
    ],
    ctaButtons: [
      {
        label: "View Projects",
        type: "scroll",
        target: "#projects"
      },
      {
        label: "Download Resume",
        type: "download",
        target: resumeUrl
      }
    ],
  },
  navigation: [
    { name: "Home", icon: Home, href: "/" },
    { name: "Experience", icon: Building2, href: "/#experience" },
    { name: "Projects", icon: FolderKey, href: "/#projects" },
    { name: "Blog", icon: BookOpen, href: "/blog" },
    { name: "Contact", icon: MessageSquare, href: "/contact" },
    { name: "Search", icon: Search, href: "#", action: "search" },
  ],
  skills: [
    {
      title: "Frontend",
      icon: <Layers size={14} />,
      skills: [
        { name: "React", icon: <SiReact />, color: "text-blue-400" },
        { name: "Angular", icon: <SiAngular />, color: "text-red-500" },
        { name: "Next.js", icon: <SiNextdotjs />, color: "text-white" },
        { name: "TypeScript", icon: <SiTypescript />, color: "text-blue-500" },
        { name: "Redux", icon: <SiRedux />, color: "text-purple-500" },
        { name: "Zustand", icon: <SiReact />, color: "text-amber-500" },
        { name: "HTML5", icon: <SiHtml5 />, color: "text-orange-500" },
        { name: "CSS3", icon: <SiCss />, color: "text-blue-600" },
        { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "text-cyan-400" },
      ]
    },
    {
      title: "Backend",
      icon: <Server size={14} />,
      skills: [
        { name: "Node.js", icon: <SiNodedotjs />, color: "text-green-500" },
        { name: "Express.js", icon: <SiExpress />, color: "text-zinc-400" },
        { name: "Spring Boot", icon: <SiSpringboot />, color: "text-green-600" },
        { name: "REST APIs", icon: <Globe size={14} />, color: "text-blue-400" },
        { name: "WebSockets", icon: <Activity size={14} />, color: "text-amber-500" },
      ]
    },
    {
      title: "Databases",
      icon: <Database size={14} />,
      skills: [
        { name: "PostgreSQL", icon: <SiPostgresql />, color: "text-blue-400" },
        { name: "MySQL", icon: <SiMysql />, color: "text-blue-500" },
        { name: "MongoDB", icon: <SiMongodb />, color: "text-green-500" },
        { name: "Firestore", icon: <SiFirebase />, color: "text-amber-500" },
      ]
    },
    {
      title: "DevOps",
      icon: <Settings size={14} />,
      skills: [
        { name: "Docker", icon: <SiDocker />, color: "text-blue-400" },
        { name: "GitHub Actions", icon: <SiGithubactions />, color: "text-blue-500" },
        { name: "CI/CD", icon: <Settings size={14} />, color: "text-zinc-400" },
        { name: "AWS S3", icon: <FaAmazon />, color: "text-orange-500" },
      ]
    }
  ],
  experience: [
    {
      company: "Imaginnovate Tech Solutions",
      role: "Frontend Web Developer",
      location: "Visakhapatnam, India",
      duration: "May 2023 – Present",
      description: "Architected and delivered full UI of large-scale logistics SaaS applications.",
      highlights: [
        "Architected and delivered a large-scale logistics SaaS platform",
        "Reduced page load times by 40%",
        "Built scalable Redux architecture",
        "Implemented TanStack Query caching",
        "Built Three.js visualization module",
        "Integrated WebSocket real-time dashboards",
        "Automated CI/CD pipelines",
        "Mentored junior developers"
      ],
      metrics: [],
      stack: [
        { name: "React", icon: <SiReact />, color: "text-blue-405" },
        { name: "TypeScript", icon: <SiTypescript />, color: "text-blue-500" },
        { name: "Angular", icon: <SiAngular />, color: "text-red-500" },
        { name: "Redux", icon: <SiRedux />, color: "text-purple-500" },
        { name: "Three.js", icon: <SiThreedotjs />, color: "text-zinc-300" },
        { name: "WebSockets", icon: <Activity size={14} />, color: "text-amber-550" },
        { name: "GitHub Actions", icon: <SiGithubactions />, color: "text-blue-500" },
        { name: "Docker", icon: <SiDocker />, color: "text-blue-400" },
        { name: "REST APIs", icon: <Globe size={14} />, color: "text-blue-400" }
      ]
    },
    {
      company: "Freelance Projects",
      role: "Full Stack Developer",
      location: "Remote",
      duration: "2024 – Present",
      description: "Designed and developed custom full-stack web applications for clients.",
      highlights: [
        "Designed and developed custom full-stack web applications for clients",
        "Integrated real-time features using WebSockets and secure REST APIs",
        "Configured scalable databases using PostgreSQL and MongoDB",
        "Deployed services containerized with Docker and managed through automated pipelines"
      ],
      metrics: [],
      stack: [
        { name: "React", icon: <SiReact />, color: "text-blue-400" },
        { name: "TypeScript", icon: <SiTypescript />, color: "text-blue-500" },
        { name: "Node.js", icon: <SiNodedotjs />, color: "text-green-500" },
        { name: "Spring Boot", icon: <SiSpringboot />, color: "text-green-600" },
        { name: "PostgreSQL", icon: <SiPostgresql />, color: "text-blue-400" },
        { name: "WebSockets", icon: <Activity size={14} />, color: "text-amber-550" },
        { name: "GitHub Actions", icon: <SiGithubactions />, color: "text-blue-500" },
        { name: "Docker", icon: <SiDocker />, color: "text-blue-400" },
        { name: "REST APIs", icon: <Globe size={14} />, color: "text-blue-400" }
      ]
    },
    {
      company: "Internship",
      role: "Backend Developer",
      location: "Visakhapatnam",
      duration: "2023",
      description: "Designed database schemas and optimized complex SQL queries.",
      highlights: [
        "Designed database schemas and optimized complex SQL queries",
        "Developed robust REST APIs using Node.js and Spring Boot",
        "Participated in API testing, bug fixing, and server performance tuning"
      ],
      metrics: [],
      stack: [
        { name: "Node.js", icon: <SiNodedotjs />, color: "text-green-500" },
        { name: "Spring Boot", icon: <SiSpringboot />, color: "text-green-600" },
        { name: "PostgreSQL", icon: <SiPostgresql />, color: "text-blue-400" },
        { name: "REST APIs", icon: <Globe size={14} />, color: "text-blue-400" },
        { name: "Docker", icon: <SiDocker />, color: "text-blue-400" },
        { name: "GitHub Actions", icon: <SiGithubactions />, color: "text-blue-500" }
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
      problem: "High latency and conflict issues in real-time developer collaboration, coupled with poor dashboard rendering performance under heavy loads.",
      solution: "Architected a real-time WebSocket synchronization engine with custom conflict resolution protocols and virtualized list rendering to handle large data sets at 60fps.",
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
      githubUrl: "https://github.com/madhu-sudhan-rao/devflow",
      liveUrl: "https://devflow.madhu.dev"
    },
    {
      title: "3D Logistics",
      summary: "Real-time shipment tracking visualization module. Integrated complex Three.js rendering pipelines within a scalable React architecture.",
      year: "2023",
      category: "3D Visualization",
      stack: ["React", "Three.js", "TypeScript", "WebSockets", "REST APIs"],
      problem: "Visualizing thousands of moving logistics data nodes in real-time caused heavy GPU loads, frame drops below 15fps, and race conditions.",
      solution: "Developed a custom shader-based Three.js rendering pipeline that batched draw calls and handled 10k+ nodes efficiently while maintaining a smooth 60fps.",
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
      githubUrl: "https://github.com/madhu-sudhan-rao/3d-logistics",
      liveUrl: "https://logistics.madhu.dev"
    },
    {
      title: "Core Design System",
      summary: "A scalable, accessible frontend component library built for enterprise consistency. Implemented using compound component patterns and strict TypeScript generics.",
      year: "2023–2024",
      category: "Architecture",
      stack: ["React", "TypeScript", "Storybook", "Jest", "RTL"],
      problem: "UI inconsistencies across multiple internal platforms, poor accessibility compliance, and lack of component reusability.",
      solution: "Engineered a comprehensive design token-driven library using compound component patterns and rigorous automated accessibility tests, achieving WCAG compliance.",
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
      githubUrl: "https://github.com/madhu-sudhan-rao/core-design-system",
      liveUrl: "https://design.madhu.dev"
    }
  ],
  seo: {
    title: "Madhusudhan Rao | Full Stack Engineer",
    description: "A premium portfolio showcasing elite UI/UX and engineering excellence.",
    keywords: [
      "Full Stack Engineer",
      "Full Stack Developer",
      "React Developer",
      "Angular Developer",
      "Node.js Developer",
      "TypeScript Developer",
      "Software Engineer"
    ],
    ogImage: "/og-image.jpg",
    siteUrl: "https://madhu.dev",
  }
};
