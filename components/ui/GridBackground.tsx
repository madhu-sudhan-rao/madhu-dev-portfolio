"use client";

import { cn } from "@/lib/utils";

export const GridBackground = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn(
        "absolute inset-0 z-0 h-full w-full bg-background bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]",
        className
      )}
    >
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-background/50 to-background" />
    </div>
  );
};

export const AuroraBackground = ({ className }: { className?: string }) => {
  return (
    <div className={cn("fixed inset-0 -z-10 overflow-hidden", className)}>
      <div className="absolute -inset-[100%] opacity-50">
        <div className="absolute top-[10%] left-[20%] h-[40%] w-[40%] animate-pulse rounded-full bg-blue-500/20 blur-[120px]" />
        <div className="absolute top-[40%] right-[10%] h-[50%] w-[50%] animate-pulse rounded-full bg-purple-500/20 blur-[120px] [animation-delay:2s]" />
        <div className="absolute bottom-[10%] left-[10%] h-[30%] w-[30%] animate-pulse rounded-full bg-indigo-500/20 blur-[120px] [animation-delay:4s]" />
      </div>
      <div className="noise-overlay absolute inset-0" />
    </div>
  );
};
