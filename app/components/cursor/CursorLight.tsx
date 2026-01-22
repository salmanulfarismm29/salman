"use client";

import { useEffect, useRef } from "react";
import useTheme from "../theme/useTheme";

/**
 * Cursor light (glow effect) size in pixels
 */
const CURSOR_LIGHT_SIZE = 600;

/**
 * CursorLight Component
 * 
 * Creates a theme-aware radial gradient that follows the cursor.
 * Adds subtle cinematic lighting effect to enhance depth and interactivity.
 * 
 * Design Rationale:
 * - Uses CSS radial-gradient for better performance than canvas-based approach
 * - mix-blend-mode creates cinematic effect that adapts to theme
 * - pointer-events: none prevents interference with clickable elements
 * - Fixed positioning ensures it works across scroll
 * 
 * @returns Cursor light overlay element (null render, side effects only)
 */
export default function CursorLight(): JSX.Element {
  const lightRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent): void => {
      if (!lightRef.current) return;

      lightRef.current.style.transform = `translate(
        ${e.clientX - CURSOR_LIGHT_SIZE / 2}px,
        ${e.clientY - CURSOR_LIGHT_SIZE / 2}px
      )`;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div
      ref={lightRef}
      aria-hidden
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: CURSOR_LIGHT_SIZE,
        height: CURSOR_LIGHT_SIZE,
        borderRadius: "50%",
        pointerEvents: "none",
        zIndex: 1,

        /* Theme-aware glow */
        background:
          theme === "dark"
            ? "radial-gradient(circle, rgba(255, 255, 255, 0.20), transparent 70%)"
            : "radial-gradient(circle, rgba(0,0,0,0.12), transparent 70%)",

        /* Cinematic blend mode */
        mixBlendMode: theme === "dark" ? "soft-light" : "multiply",
      }}
    />
  );
}
