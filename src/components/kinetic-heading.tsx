"use client";

import { motion } from "motion/react";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion";

export function KineticHeading({ children, className = "" }: { children: string; className?: string }) {
  const reduced = useReducedMotionPreference();
  const words = children.split(" ");
  return <motion.h2 className={`kinetic-heading ${className}`.trim()} initial={reduced ? false : { opacity: 1 }} whileInView={{ opacity: 1 }} viewport={{ once: true, amount: .35 }}>
    {words.map((word, index) => <span className="kinetic-heading__unit" key={`${word}-${index}`}><motion.span className="kinetic-heading__word" initial={reduced ? false : { opacity: 1, y: "0.8em", rotateX: -70 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, amount: .35 }} transition={{ duration: .72, delay: reduced ? 0 : index * .045, ease: [0.16, 1, .3, 1] }}>{word}</motion.span>{index < words.length - 1 ? " " : null}</span>)}
  </motion.h2>;
}
