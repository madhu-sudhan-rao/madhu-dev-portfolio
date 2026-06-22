"use client";

import React, { Suspense } from "react";
import { LazyMotion, domAnimation, MotionConfig } from "framer-motion";
import { ThemeProvider } from "next-themes";
import { Navbar } from "./Navbar";
import { CommandPalette } from "./CommandPalette";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig transition={{ type: "spring", bounce: 0, duration: 0.4 }}>
        <Suspense fallback={<div className="min-h-screen bg-black" />}>
          <CommandPalette />
          <Navbar />
          <div className="max-w-[950px] mx-auto px-6 w-full flex-grow flex flex-col">
            {children}
          </div>
        </Suspense>
      </MotionConfig>
      </LazyMotion>
    </ThemeProvider>
  );
}
