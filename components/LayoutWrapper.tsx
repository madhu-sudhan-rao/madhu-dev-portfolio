"use client";

import React, { Suspense } from "react";
import { LazyMotion, domAnimation, MotionConfig } from "framer-motion";
import { ThemeProvider } from "next-themes";
import { Dock } from "./ui/Dock";
import { CommandPalette } from "./CommandPalette";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig transition={{ type: "spring", bounce: 0, duration: 0.4 }}>
        <Suspense fallback={<div className="min-h-screen bg-black" />}>
          <CommandPalette />
          <Dock onAddBlog={() => window.dispatchEvent(new CustomEvent("open-admin-modal"))} />
          {children}
        </Suspense>
      </MotionConfig>
      </LazyMotion>
    </ThemeProvider>
  );
}
