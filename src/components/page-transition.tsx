"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion";

export function PageTransition({ children }: { children: ReactNode }) {
  const reduced = useReducedMotionPreference();
  return <motion.div className="page-transition" initial={reduced ? false : { opacity: 1, clipPath: "inset(0 0 1% 0)" }} animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }} transition={{ duration: .48, ease: [0.16, 1, .3, 1] }}>{children}</motion.div>;
}
