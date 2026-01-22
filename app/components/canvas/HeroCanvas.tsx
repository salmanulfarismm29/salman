"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import ParticleField from "../particles/ParticleField";
import HeroEffects from "./HeroEffects";

/**
 * HeroCanvas Component
 * 
 * Provides the Three.js Canvas environment for the background animations.
 * Centralizes Three.js setup including camera, gl properties, and post-processing effects.
 * 
 * Configuration Details:
 * - Camera positioned at [-1.6, 0, 5.5] for optimal particle field viewing angle
 * - FOV of 45 degrees for subtle perspective
 * - DPR (device pixel ratio) capped at 1.5 to balance quality and performance
 * - Antialias enabled for smooth edges
 */
export default function HeroCanvas(): JSX.Element {
    return (
        <Canvas
            camera={{ position: [-1.6, 0, 5.5], fov: 45 }}
            style={{
                width: "100%",
                height: "100%",
            }}
            dpr={[1, 1.5]}
            gl={{ antialias: true }}
        >
            <Suspense fallback={null}>
                <ParticleField />
                <HeroEffects />
            </Suspense>
        </Canvas>
    );
}
