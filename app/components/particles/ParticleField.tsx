"use client";

import ParticleSphere from "./ParticleSphere";
import useTheme from "../theme/useTheme";
import type { Theme } from "../../types";

/**
 * ParticleField Component
 * 
 * Manages the 3D particle system. Actively reacts to the current theme.
 * Separated from the Canvas to allow for better modularity and potential multiple particle systems.
 * 
 * Architecture:
 * - Acts as a container/coordinator for particle systems
 * - Passes theme information down to particle renderers
 * - Wrapped in a Three.js group for potential transformations
 */
export default function ParticleField(): JSX.Element {
  const { themeName } = useTheme();

  return (
    <group>
      <ParticleSphere themeName={themeName as Theme} />
    </group>
  );
}
