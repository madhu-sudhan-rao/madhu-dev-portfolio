"use client";

import React, { useState } from "react";
import { m, AnimatePresence } from "framer-motion";
import { X, Lock, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export const AdminModal = ({
  isOpen,
  onClose,
  onSuccess,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}) => {
  const [passcode, setPasscode] = useState("");
  const [error, setError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate slight delay for "premium" feel
    setTimeout(() => {
      if (passcode === "1234") {
        onSuccess();
        setPasscode("");
        setError(false);
      } else {
        setError(true);
        // Reset shake after animation
        setTimeout(() => setError(false), 500);
      }
      setIsSubmitting(false);
    }, 400);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          
          <m.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ 
              opacity: 1, 
              scale: 1, 
              y: 0,
              x: error ? [0, -10, 10, -10, 10, 0] : 0
            }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ 
              x: { duration: 0.4, ease: "easeInOut" },
              default: { duration: 0.3 }
            }}
            className="relative w-full max-w-md bg-background glass rounded-2xl p-8 shadow-2xl border border-zinc-200 dark:border-white/10"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-zinc-400 hover:text-foreground transition-colors"
            >
              <X size={20} />
            </button>

            <div className="flex flex-col items-center text-center">
              <div className="h-16 w-16 bg-blue-500/10 rounded-full flex items-center justify-center mb-6 border border-blue-500/20">
                <Lock className="text-blue-500" size={32} />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Access Control</h2>
              <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-8 font-medium">
                Enter the secret passcode to unlock administrative privileges.
              </p>

              <form onSubmit={handleSubmit} className="w-full">
                <div className="relative group">
                  <input
                    type="password"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder="Enter passcode"
                    autoFocus
                    className={cn(
                      "w-full bg-zinc-500/5 dark:bg-white/5 border rounded-xl py-4 px-6 text-center text-2xl tracking-[1em] focus:outline-none transition-all",
                      error ? "border-red-500/50 text-red-500" : "border-zinc-200 dark:border-white/10 focus:border-blue-500/50 text-foreground"
                    )}
                  />
                  {error && (
                    <m.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-500 text-xs mt-2 font-medium"
                    >
                      Incorrect passcode. Please try again.
                    </m.p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || passcode.length === 0}
                  className="w-full mt-8 bg-primary text-background font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-blue-600 hover:text-white transition-all active:scale-95 disabled:opacity-50 disabled:pointer-events-none"
                >
                  {isSubmitting ? (
                    <div className="h-5 w-5 border-2 border-background/20 border-t-background rounded-full animate-spin" />
                  ) : (
                    <>
                      Unlock <ArrowRight size={18} />
                    </>
                  )}
                </button>
              </form>
            </div>
            
            <p className="mt-8 text-[10px] text-zinc-600 text-center uppercase tracking-widest">
              Frontend Security Only • Development Mode
            </p>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
};
