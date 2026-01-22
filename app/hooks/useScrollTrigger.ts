"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * useScrollTrigger Hook
 * 
 * Initializes GSAP ScrollTrigger plugin and handles proper cleanup.
 * This hook ensures ScrollTrigger is registered and refreshed on mount,
 * and all triggers are properly killed on unmount to prevent memory leaks.
 * 
 * @example
 * function MyComponent() {
 *   useScrollTrigger();
 *   // Now you can use ScrollTrigger in your animations
 * }
 */
export default function useScrollTrigger(): void {
    useEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        // Refresh ScrollTrigger to recalculate positions after layout shifts
        ScrollTrigger.refresh();

        return () => {
            // Cleanup: kill all ScrollTrigger instances to prevent memory leaks
            ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        };
    }, []);
}
