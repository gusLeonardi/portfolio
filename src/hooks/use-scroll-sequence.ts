"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion";

gsap.registerPlugin(ScrollTrigger);

export function useScrollSequence(scope: React.RefObject<HTMLElement | null>) {
  const reduced = useReducedMotionPreference();

  useLayoutEffect(() => {
    const element = scope.current;
    if (!element || reduced) return;
    const context = gsap.context(() => {
      gsap.fromTo(element, { y: 28, opacity: 0 }, {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: element, start: "top 86%", once: true },
      });
    }, element);
    return () => context.revert();
  }, [reduced, scope]);
}
