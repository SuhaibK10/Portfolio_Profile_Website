"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Users } from "lucide-react";

const EASE = [0.21, 0.47, 0.32, 0.98] as const;
const REVEAL_DELAY = 1600; // ms before the "+1" appears
const COUNT_DELAY = 650; // ms after the "+1" appears before the number ticks up
const PLUS_ONE_DURATION = 1500; // ms the "+1" stays visible before fading

export function VisitorCounterBadge({ total, isNew }: { total: number; isNew: boolean }) {
  const [showPlusOne, setShowPlusOne] = useState(false);
  const [counted, setCounted] = useState(!isNew);
  const shown = counted ? total : total - 1;

  useEffect(() => {
    if (!isNew) return;
    const revealTimer = setTimeout(() => setShowPlusOne(true), REVEAL_DELAY);
    const countTimer = setTimeout(() => setCounted(true), REVEAL_DELAY + COUNT_DELAY);
    const hideTimer = setTimeout(() => setShowPlusOne(false), REVEAL_DELAY + PLUS_ONE_DURATION);
    return () => {
      clearTimeout(revealTimer);
      clearTimeout(countTimer);
      clearTimeout(hideTimer);
    };
  }, [isNew]);

  return (
    <div className="fixed bottom-5 left-5 z-50">
      <div
        className="relative flex h-11 items-center gap-2 rounded-full border
                   border-border/70 bg-card/90 px-4 backdrop-blur-sm
                   text-foreground-secondary"
        title={`${shown.toLocaleString()} visits`}
      >
        <Users size={15} strokeWidth={1.8} className="shrink-0 text-muted/60" />

        <motion.span
          key={shown}
          initial={isNew && counted ? { y: 8, opacity: 0 } : false}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, ease: EASE }}
          className={`font-mono text-[0.8125rem] tabular-nums transition-colors duration-700
                      ${counted && showPlusOne ? "text-gold" : ""}`}
        >
          {shown.toLocaleString()}
        </motion.span>
        <span className="font-mono text-[0.8125rem]">
          Visits
        </span>

        {/* "+1" flourish — appears first, then the number ticks up */}
        <AnimatePresence>
          {showPlusOne && (
            <motion.span
              key="plus-one"
              initial={{ opacity: 0, y: 4, scale: 0.9 }}
              animate={{ opacity: 1, y: -16, scale: 1 }}
              exit={{ opacity: 0, y: -26 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="pointer-events-none absolute -top-1 left-7
                         font-mono text-[0.75rem] font-medium text-gold"
            >
              +1
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
