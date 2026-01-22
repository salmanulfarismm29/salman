"use client";

import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { Theme } from "../../types";

/**
 * ParticleSphere Props
 */
interface ParticleSphereProps {
  /** Number of particles to render */
  count?: number;
  
  /** Radius of the particle sphere */
  radius?: number;
  
  /** Current theme (affects particle color) */
  themeName: Theme;
}

/**
 * Particle animation data structure
 */
interface ParticleData {
  positions: Float32Array;
  basePositions: Float32Array;
  normals: Float32Array;
  offsets: Float32Array;
}

/**
 * ParticleSphere Component
 * 
 * Renders an interactive 3D particle sphere that responds to cursor movement.
 * 
 * Animation Technique:
 * - Particles breathe with sine wave motion for organic feel
 * - Cursor proximity creates bulge effect by pushing particles along their normals
 * - Smoothing (lerp factor 0.08) prevents jittery movement
 * - Left hemisphere positioning creates asymmetric visual interest
 * 
 * Performance Considerations:
 * - Uses Float32Arrays for efficient memory usage
 * - useMemo prevents recalculation on every render
 * - Direct array manipulation in useFrame for 60fps performance
 * 
 * @param props - Configuration for particle count, radius, and theme
 */
export default function ParticleSphere({
  count = 1800,
  radius = 2.3,
  themeName,
}: ParticleSphereProps): JSX.Element {
  const pointsRef = useRef<THREE.Points>(null);
  const { mouse, camera } = useThree();

  const { positions, basePositions, normals, offsets } = useMemo<ParticleData>(() => {
    const pos = new Float32Array(count * 3);
    const base = new Float32Array(count * 3);
    const norms = new Float32Array(count * 3);
    const off = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      // LEFT hemisphere (x <= 0)
      const u = Math.random();
      const v = Math.random();

      const theta = u * Math.PI * 2;
      const phi = Math.acos(2 * v - 1);
      const r = Math.cbrt(Math.random()) * radius;

      const x = Math.abs(r * Math.sin(phi) * Math.cos(theta)) - radius;
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      pos.set([x, y, z], i * 3);
      base.set([x, y, z], i * 3);

      const n = new THREE.Vector3(x, y, z).normalize();
      norms.set([n.x, n.y, n.z], i * 3);

      off[i] = Math.random() * Math.PI * 2;
    }

    return {
      positions: pos,
      basePositions: base,
      normals: norms,
      offsets: off,
    };
  }, [count, radius]);

  const mouseWorld = new THREE.Vector3();

  useFrame(({ clock }) => {
    const points = pointsRef.current;
    if (!points) return;

    const time = clock.elapsedTime;
    const pos = points.geometry.attributes.position.array as Float32Array;

    mouseWorld.set(mouse.x, mouse.y, 0.4).unproject(camera);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      const bx = basePositions[i3];
      const by = basePositions[i3 + 1];
      const bz = basePositions[i3 + 2];

      const nx = normals[i3];
      const ny = normals[i3 + 1];
      const nz = normals[i3 + 2];

      // Internal breathing motion
      const breathe = Math.sin(time * 1.4 + offsets[i]) * 0.06;

      // Cursor distance
      const dx = bx - mouseWorld.x;
      const dy = by - mouseWorld.y;
      const dz = bz - mouseWorld.z;
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

      const influence = Math.max(0, 1 - dist * 0.85);

      // Cursor bulge (directional)
      const bulge = influence * 0.45;

      const targetX = bx + nx * (breathe + bulge);
      const targetY = by + ny * (breathe + bulge);
      const targetZ = bz + nz * (breathe + bulge);

      pos[i3] += (targetX - pos[i3]) * 0.08;
      pos[i3 + 1] += (targetY - pos[i3 + 1]) * 0.08;
      pos[i3 + 2] += (targetZ - pos[i3 + 2]) * 0.08;
    }

    points.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={positions.length / 3}
          itemSize={3}
        />
      </bufferGeometry>

      <pointsMaterial
        size={0.022}
        transparent
        opacity={0.85}
        depthWrite={false}
        color={themeName === "dark" ? "#e6e6e6" : "#111111"}
      />
    </points>
  );
}
