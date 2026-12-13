"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion";

gsap.registerPlugin(ScrollTrigger);

export function useTimelineProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const reduced = useReducedMotionPreference();

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (reduced) {
      element.style.setProperty("--timeline-progress", "100%");
      return;
    }
    const context = gsap.context(() => {
      gsap.fromTo(element, { "--timeline-progress": "0%" }, {
        "--timeline-progress": "100%",
        ease: "none",
        scrollTrigger: { trigger: element, start: "top 72%", end: "bottom 76%", scrub: 0.8 },
      });
    }, element);
    return () => context.revert();
  }, [reduced]);

  return ref;
}
