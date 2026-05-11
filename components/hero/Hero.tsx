"use client";

import React from "react";
import { m, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles,  Mail, ArrowDown} from "lucide-react";
import Link from "next/link";
import { Magnetic } from "../ui/Magnetic";
import { HeroVisual } from "./HeroVisual";
import { Spotlight } from "../ui/Spotlight";
import { cn } from "@/lib/utils";
import { FaGithub, FaLinkedin, FaYoutube } from "react-icons/fa";

import { portfolioConfig } from "@/config/portfolio.config";

const { hero, personal } = portfolioConfig;


export const Hero = () => {
  const [roleIndex, setRoleIndex] = React.useState(0);
  const [displayText, setDisplayText] = React.useState("");
  const [isDeleting, setIsDeleting] = React.useState(false);
  const [typingSpeed, setTypingSpeed] = React.useState(150);

  React.useEffect(() => {
    const handleType = () => {
      const currentRole = hero.roles[roleIndex];
      if (isDeleting) {
        setDisplayText(currentRole.substring(0, displayText.length - 1));
        setTypingSpeed(50);
      } else {
        setDisplayText(currentRole.substring(0, displayText.length + 1));
        setTypingSpeed(150);
      }

      if (!isDeleting && displayText === currentRole) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && displayText === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % hero.roles.length);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, typingSpeed, hero.roles]);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const item = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 }
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden">
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />
      
      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side: Branding & Content */}
          <m.div
            variants={container}
            initial="hidden"
            animate="show"
            className="lg:col-span-7 flex flex-col gap-8"
          >
            <m.div variants={item} className="flex flex-wrap items-center gap-3">
              <div className="px-4 py-2 glass rounded-full border border-green-500/20 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-green-500">
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                {personal.availability}
              </div>
              <div className="px-4 py-2 glass rounded-full border border-blue-500/20 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-blue-500">
                <Sparkles size={12} />
                Technical Creator
              </div>
            </m.div>

            <m.div variants={item}>
              <h2 className="text-xl md:text-2xl font-medium text-zinc-500 dark:text-zinc-400 mb-6 tracking-tight">
                Hey, I'm <span className="text-foreground font-bold">{personal.name}</span>
              </h2>
              
              <div className="relative h-[clamp(5rem,15vw,8rem)] flex items-center mb-6 md:mb-8">
                <h1 className="text-[clamp(2.2rem,9vw,4.5rem)] md:text-[clamp(3.5rem,11vw,7.5rem)] font-bold tracking-tighter leading-[1.1] md:leading-none whitespace-nowrap py-2 md:py-4">
                  <span className={cn(
                    "bg-clip-text text-transparent bg-gradient-to-r",
                    roleIndex === 0 && "from-blue-500 to-indigo-600 dark:from-blue-400 dark:to-indigo-500",
                    roleIndex === 1 && "from-purple-500 to-pink-600 dark:from-purple-400 dark:to-pink-500",
                    roleIndex === 2 && "from-orange-500 to-red-600 dark:from-orange-400 dark:to-red-500"
                  )}>
                    {displayText}
                  </span>
                  <m.span
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                    className="inline-block ml-2 w-1 md:w-1.5 h-[0.8em] bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)] align-middle"
                  />
                </h1>
              </div>

              <p className="max-w-xl text-lg md:text-xl text-zinc-600 dark:text-zinc-500 font-light leading-relaxed mb-8">
                {hero.description}
              </p>
            </m.div>

            <m.div variants={item} className="flex flex-col sm:flex-row gap-6 items-center">
              {hero.ctaButtons.map((button, i) => (
                <Magnetic key={i} strength={0.2}>
                  <Link 
                    href={button.href} 
                    className={cn(
                      "group w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-full font-bold transition-all shadow-xl",
                      button.primary 
                        ? "bg-primary text-background hover:bg-blue-600 hover:text-white hover:shadow-blue-500/20" 
                        : "glass text-zinc-400 hover:text-white hover:bg-white/5 border border-white/5"
                    )}
                  >
                    {button.label} {button.primary && <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />}
                  </Link>
                </Magnetic>
              ))}
              
              <div className="flex items-center gap-4">
                <SocialLink href={portfolioConfig.social.github} icon={<FaGithub size={20} />} />
                <SocialLink href={portfolioConfig.social.linkedin} icon={<FaLinkedin size={20} />} />
                {portfolioConfig.social.youtube && <SocialLink href={portfolioConfig.social.youtube} icon={<FaYoutube size={20} />} />}
                <SocialLink href={`mailto:${personal.email}`} icon={<Mail size={20} />} />
              </div>
            </m.div>

            {/* Metrics */}
            <m.div variants={item} className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-zinc-200 dark:border-white/5">
              {hero.metrics.map((metric, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <span className="text-2xl font-bold text-foreground tracking-tight">{metric.value}</span>
                  <span className="text-[10px] uppercase tracking-widest text-zinc-500 dark:text-zinc-600 font-bold">{metric.label}</span>
                </div>
              ))}
            </m.div>
          </m.div>

          {/* Right Side: Visual Area */}
          <div className="hidden lg:flex lg:col-span-5 justify-center">
            <HeroVisual />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <m.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-600"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Scroll</span>
        <m.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown size={16} />
        </m.div>
      </m.div>

      {/* Decorative Blur */}
      <div className="absolute -bottom-20 -left-20 h-96 w-96 bg-blue-600/5 blur-[120px] rounded-full" />
    </section>
  );
};

const SocialLink = ({ href, icon }: { href: string; icon: React.ReactNode }) => (
  <Magnetic strength={0.3}>
    <Link 
      href={href} 
      target="_blank"
      className="h-12 w-12 glass rounded-full flex items-center justify-center text-zinc-500 hover:text-white border border-white/5 hover:border-white/20 transition-all"
    >
      {icon}
    </Link>
  </Magnetic>
);
