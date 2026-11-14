"use client";

import { useEffect, useRef, type RefObject } from "react";
import { createHeroBeam } from "@/lib/hero-beam-renderer";
import styles from "./hero-beam.module.css";

/** Light lives behind the preview; its actual rounded window is the collision surface. */
export function HeroBeamBackdrop({ surfaceRef }: { surfaceRef: RefObject<HTMLDivElement | null> }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const surface = surfaceRef.current?.querySelector<HTMLElement>("[data-beam-surface]");
    if (!root || !canvas || !surface) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dispose: (() => void) | undefined;
    const start = () => {
      dispose?.();
      root.dataset.renderer = "fallback";
      dispose = createHeroBeam(canvas, surface, motion.matches);
      if (dispose) root.dataset.renderer = "webgl";
    };
    const contextLost = (event: Event) => {
      event.preventDefault();
      dispose?.();
      dispose = undefined;
      root.dataset.renderer = "fallback";
    };
    start();
    motion.addEventListener("change", start);
    canvas.addEventListener("webglcontextlost", contextLost);
    canvas.addEventListener("webglcontextrestored", start);
    return () => {
      dispose?.();
      motion.removeEventListener("change", start);
      canvas.removeEventListener("webglcontextlost", contextLost);
      canvas.removeEventListener("webglcontextrestored", start);
    };
  }, [surfaceRef]);

  return (
    <div ref={rootRef} aria-hidden="true" className={styles.backdrop} data-renderer="fallback">
      <div className={styles.fallback} />
      <canvas ref={canvasRef} className={styles.canvas} />
    </div>
  );
}

/** A crisp hairline complements the bloom without washing out the app's contents. */
export function HeroBeamRim() {
  return <div aria-hidden="true" className={styles.rim} />;
}
