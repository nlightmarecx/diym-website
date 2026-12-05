import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { Suspense, useRef, useState } from "react";

import { GlbModel } from "../scenes/Showcase";

// DIYB: the Volsunga Saga Chess King on the island, in place of the small
// house. Hovering shows "Visit Chessteros App"; clicking opens the app.
export const CHESSTEROS_APP_URL =
  "https://nlightmarecx.github.io/chessteros-app/";

export default function ChessterosKing({ position, height = 9 }) {
  const spin = useRef();
  const [hover, setHover] = useState(false);

  useFrame((_, delta) => {
    spin.current.rotation.y += Math.min(delta, 0.1) * 0.6;
  });

  const open = (e) => {
    // A click, not the end of a drag that rotates the island.
    if (e.delta > 6) return;
    e.stopPropagation();
    window.open(CHESSTEROS_APP_URL, "_blank", "noopener,noreferrer");
  };

  return (
    <group position={position}>
      <group
        ref={spin}
        position={[0, height / 2, 0]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHover(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHover(false);
          document.body.style.cursor = "";
        }}
        onClick={open}
      >
        <Suspense fallback={null}>
          <GlbModel
            url={`${import.meta.env.BASE_URL}models/chess-king.glb`}
            size={height}
            color="#d9cdb0"
          />
        </Suspense>
      </group>
      {hover && (
        <Html position={[0, height + 1.5, 0]} center zIndexRange={[20, 0]}>
          <div className="pointer-events-none whitespace-nowrap rounded-lg border border-white/30 bg-black/[0.55] px-4 py-2 font-poppins text-sm font-medium text-white shadow-lg backdrop-blur-md">
            Visit Chessteros App
          </div>
        </Html>
      )}
    </group>
  );
}
