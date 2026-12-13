"use client";

import { useRef } from "react";
import { useScrollSequence } from "@/hooks/use-scroll-sequence";

export function GsapScrollDemo() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollSequence(ref);
  return <div ref={ref} className="animation-demo animation-demo--gsap"><span>GSAP / ScrollTrigger</span><strong>Scroll reveal</strong></div>;
}
