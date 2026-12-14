import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useRef } from "react";

import { SHOWCASE_ITEMS, SHOWCASE_SPIN_SPEED } from "./cosmosConfig";
import { ItemObject } from "./Showcase";

// Landing-page fly-through: each showcase object crosses the whole screen from
// left to right while the visitor scrolls through its part of the journey
// (SHOWCASE_ITEMS `from` / `to` in cosmosConfig.js). It slows down and grows
// as it nears the middle, swings towards the viewer and turns to face them,
// then speeds off to the right. No card and no text.

// How big an object gets in the middle (1 = a 3D model fills about 85% of
// the screen height). An entry can multiply it with its own `flightScale`.
const PEAK_SIZE = 1;
// How far the object comes towards the viewer in the middle (world units).
const PEAK_FORWARD = 1.6;

function Flyer({ item, progressRef, reducedMotion }) {
  const ref = useRef();
  const spin = useRef(0);
  const smooth = useRef(-1);
  const { viewport } = useThree();

  useFrame((_, delta) => {
    const g = ref.current;
    if (!g) return;
    const dt = Math.min(delta, 0.1);
    // Ease towards the real scroll position so a wheel flick still glides.
    const target = progressRef.current;
    smooth.current =
      smooth.current < 0
        ? target
        : smooth.current + (target - smooth.current) * (1 - Math.exp(-dt * 6));
    const t = (smooth.current - item.from) / (item.to - item.from);
    if (t <= 0 || t >= 1) {
      g.visible = false;
      return;
    }
    g.visible = true;

    // u runs from -1 (off the left edge) to 1 (off the right edge). The cube
    // keeps the object near the middle for most of its range.
    const u = 2 * t - 1;
    const near = 1 - u * u; // 1 in the middle, 0 at the edges
    const fit = Math.min(1, viewport.width / 4.2); // narrow phone screens
    const edge = viewport.width / 2 + 2.8 * fit;

    g.position.x = edge * u * u * u;
    // A low arc: comes in from below, rises to the centre, leaves above.
    g.position.y = -1.1 * u * Math.abs(u) * fit;
    g.position.z = PEAK_FORWARD * near * near;

    const peak = PEAK_SIZE * (item.flightScale ?? 1);
    const s = fit * (0.3 * peak + 0.7 * peak * Math.pow(near, 1.5));
    g.scale.setScalar(s);

    // A sweeping turn while crossing that ends face-on in the middle, a slow
    // turntable spin on top while it lingers there, and a lean into the
    // motion near the edges.
    spin.current += dt * SHOWCASE_SPIN_SPEED.y * (reducedMotion ? 0.2 : 1);
    g.rotation.y = u * Math.PI * 1.25 + spin.current * near;
    g.rotation.z = -u * 0.35 * (1 - near);
    g.rotation.x = 0.15 * near;
  });

  return (
    <group ref={ref} visible={false}>
      <ItemObject item={item} />
    </group>
  );
}

/** Full-screen, see-through 3D view. Renders only while `active`. */
export default function ShowcaseFlight({ progressRef, active, reducedMotion }) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 8], fov: 35 }}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 4, 5]} intensity={2.2} />
      <directionalLight
        position={[-4, -2, 2]}
        intensity={0.6}
        color="#7fd3ff"
      />
      <Suspense fallback={null}>
        {SHOWCASE_ITEMS.map((item) => (
          <Flyer
            key={item.title}
            item={item}
            progressRef={progressRef}
            reducedMotion={reducedMotion}
          />
        ))}
      </Suspense>
    </Canvas>
  );
}
