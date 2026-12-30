"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The opening scene. On larger screens a short film plays once: silk falls over
 * the bare sculptures, then colour floods through them. Phones, reduced motion
 * and data saver skip the film and go straight to the finished scene.
 * With JavaScript off, globals.css and the noscript rule in layout.tsx show it too.
 */
export default function HeroStage() {
  const [phase, setPhase] = useState<"wait" | "film" | "done">("wait");
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const wide = matchMedia(
      "(min-width: 900px) and (min-aspect-ratio: 11/10) and (prefers-reduced-motion: no-preference)"
    ).matches;
    const saveData = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    setPhase(wide && !saveData ? "film" : "done");
  }, []);

  useEffect(() => {
    if (phase !== "film" || !video.current) return;
    const el = video.current;
    const finish = () => setPhase("done");
    // If the film has not started in time, show the finished scene instead.
    const timer = setTimeout(() => el.currentTime === 0 && finish(), 4000);
    el.play().catch(finish);
    return () => clearTimeout(timer);
  }, [phase]);

  return (
    <div className="stage" data-phase={phase}>
      <picture>
        <source media="(max-width: 899px), (max-aspect-ratio: 11/10)" srcSet="/silk/hero-m.webp" />
        <source media="(prefers-reduced-motion: no-preference)" srcSet="/silk/hero-bare.webp" />
        <img
          src="/silk/hero.webp"
          alt="Five sculptures half covered in silk: a globe, a house, a tower, a kettlebell and a sitting dog. Each stands for something BHR AI built."
          fetchPriority="high"
        />
      </picture>
      {phase === "film" && (
        <video
          ref={video}
          src="/silk/film.mp4"
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          onEnded={() => setPhase("done")}
          onError={() => setPhase("done")}
        />
      )}
      <img className="draped" src="/silk/hero.webp" alt="" loading="lazy" />
      <picture>
        <source
          media="(max-width: 899px), (max-aspect-ratio: 11/10)"
          srcSet="/silk/hero-m-color.webp"
        />
        <img className="flood" src="/silk/hero-color.webp" alt="" />
      </picture>
    </div>
  );
}
