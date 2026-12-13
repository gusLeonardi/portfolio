"use client";

import { useEffect, useRef, type CSSProperties } from "react";

const ringRotations = Array.from({ length: 14 }, (_, index) => `${(index * 180) / 14}deg`);

export function OrbitalSphere({ className = "" }: { className?: string }) {
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");
    const updateMotionState = () => {
      stage.dataset.motion = reducedMotion.matches ? "reduced" : "full";
    };
    const resetPointer = () => {
      stage.style.setProperty("--orb-pointer-x", "0deg");
      stage.style.setProperty("--orb-pointer-y", "0deg");
    };
    const handlePointerMove = (event: PointerEvent) => {
      if (reducedMotion.matches || !finePointer.matches) return;
      const bounds = stage.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      stage.style.setProperty("--orb-pointer-x", `${x * 8}deg`);
      stage.style.setProperty("--orb-pointer-y", `${y * -8}deg`);
    };
    const observer = new IntersectionObserver(([entry]) => {
      stage.dataset.visible = entry.isIntersecting ? "true" : "false";
    }, { threshold: 0.01 });
    const handleVisibility = () => {
      stage.dataset.visible = document.visibilityState === "visible" ? "true" : "false";
    };

    updateMotionState();
    stage.dataset.visible = "true";
    observer.observe(stage);
    stage.addEventListener("pointermove", handlePointerMove, { passive: true });
    stage.addEventListener("pointerleave", resetPointer, { passive: true });
    reducedMotion.addEventListener("change", updateMotionState);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      observer.disconnect();
      stage.removeEventListener("pointermove", handlePointerMove);
      stage.removeEventListener("pointerleave", resetPointer);
      reducedMotion.removeEventListener("change", updateMotionState);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <div ref={stageRef} className={`orbital-sphere ${className}`.trim()} aria-hidden="true">
      <div className="orbital-sphere__ambient" />
      <div className="orbital-sphere__frame">
        <div className="orbital-sphere__body">
          {ringRotations.map((rotation) => <span key={rotation} className="orbital-sphere__ring" style={{ "--ring-rotation": rotation } as CSSProperties} />)}
        </div>
      </div>
    </div>
  );
}
