"use client";

import { motion, useInView, useMotionValue, useSpring } from "motion/react";
import { useRef, type ReactNode } from "react";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion";

export function TextReveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotionPreference();
  return (
    <motion.span className={`text-reveal ${className}`.trim()} initial={reduced ? false : { opacity: 1, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.span>
  );
}

export function ScrollReveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const reduced = useReducedMotionPreference();
  return (
    <motion.div ref={ref} className={className} initial={reduced ? false : { opacity: 1, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.75, delay: reduced ? 0 : delay, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  );
}

export function Stagger({ children, className = "", delay = 0.06 }: { children: ReactNode; className?: string; delay?: number }) {
  return <div className={`stagger ${className}`.trim()} style={{ ["--stagger-delay" as string]: `${delay}s` }}>{children}</div>;
}

export function MagneticButton({ children, className = "" }: { children: ReactNode; className?: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 20 });
  const springY = useSpring(y, { stiffness: 260, damping: 20 });
  const reduced = useReducedMotionPreference();
  return (
    <motion.div style={{ x: reduced ? 0 : springX, y: reduced ? 0 : springY }} className={className} onPointerMove={(event) => { if (reduced) return; const rect = event.currentTarget.getBoundingClientRect(); x.set((event.clientX - rect.left - rect.width / 2) * 0.16); y.set((event.clientY - rect.top - rect.height / 2) * 0.16); }} onPointerLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.div>
  );
}

export function Parallax({ children, className = "", amount = 18 }: { children: ReactNode; className?: string; amount?: number }) {
  const reduced = useReducedMotionPreference();
  return <motion.div className={className} whileInView={reduced ? undefined : { y: [-amount, amount] }} viewport={{ once: false, amount: 0.3 }} transition={{ duration: 2.4, ease: "easeInOut" }}>{children}</motion.div>;
}
