"use client";

import {
  EffectComposer,
  Vignette,
} from "@react-three/postprocessing";

/**
 * HeroEffects Component
 * 
 * Post-processing effects for the Hero 3D canvas.
 * Currently applies vignette effect for subtle visual enhancement.
 * 
 * Note: Depth of Field is commented out for performance reasons.
 * Can be enabled for higher-end devices if needed.
 * 
 * @returns Post-processing effect composer
 */
export default function HeroEffects(): JSX.Element {
  return (
    <EffectComposer>
      {/* Depth of Field disabled for performance
      <DepthOfField
        focusDistance={0.02}
        focalLength={0.02}
        bokehScale={2.5}
        height={480}
      /> */}

      <Vignette
        eskil={false}
        offset={0.45}
        darkness={0.35}
        opacity={0.6}
      />
    </EffectComposer>
  );
}
