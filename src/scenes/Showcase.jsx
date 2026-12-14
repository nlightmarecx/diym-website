import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF, useTexture } from "@react-three/drei";
import { Suspense, useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";

import { SHOWCASE_SPIN_SPEED } from "./cosmosConfig";

// The objects in the mid-journey showcase cards. Each card has its own small
// 3D view (see ShowcaseView), so the object sits inside the card next to its
// text. 3D objects turn on several axes; pictures stay facing the viewer.

// ---- Placeholders ------------------------------------------------------------

// A chess pawn turned on a lathe.
function ChessPiece() {
  const geometry = useMemo(() => {
    const pts = [
      [0, 0],
      [0.62, 0],
      [0.62, 0.12],
      [0.5, 0.2],
      [0.5, 0.28],
      [0.36, 0.36],
      [0.24, 0.62],
      [0.2, 0.98],
      [0.38, 1.04],
      [0.38, 1.12],
      [0.2, 1.16],
      [0.24, 1.22],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    for (let i = 0; i <= 14; i += 1) {
      const a = -Math.PI / 2 + (i / 14) * Math.PI;
      pts.push(new THREE.Vector2(0.34 * Math.cos(a), 1.5 + 0.34 * Math.sin(a)));
    }
    const g = new THREE.LatheGeometry(pts, 48);
    g.translate(0, -0.92, 0);
    return g;
  }, []);
  return (
    <mesh geometry={geometry} scale={1.2}>
      <meshStandardMaterial color="#f1ead8" roughness={0.35} metalness={0.05} />
    </mesh>
  );
}

// A two-part silicone mold in its frame: two halves that slowly open and
// close, with registration keys and a pour hole.
function MoldBox() {
  const top = useRef();
  const bottom = useRef();
  useFrame(({ clock }) => {
    const gap = 0.12 + 0.12 * (1 + Math.sin(clock.elapsedTime * 1.2)) * 0.5;
    top.current.position.y = 0.42 + gap;
    bottom.current.position.y = -0.42 - gap;
  });
  const silicone = (
    <meshStandardMaterial color="#5ad1e6" roughness={0.55} metalness={0} />
  );
  const frameMaterial = (
    <meshStandardMaterial color="#2b3445" roughness={0.7} metalness={0.1} />
  );
  const shell = (
    <meshStandardMaterial
      color="#2b3445"
      roughness={0.7}
      transparent
      opacity={0.35}
    />
  );
  return (
    <group scale={0.95}>
      <group ref={top}>
        <mesh>
          <boxGeometry args={[1.6, 0.8, 1.2]} />
          {silicone}
        </mesh>
        <mesh position={[0, 0.02, 0]}>
          <boxGeometry args={[1.72, 0.84, 1.32]} />
          {shell}
        </mesh>
        <mesh position={[0, 0.42, 0]}>
          <cylinderGeometry args={[0.14, 0.14, 0.06, 24]} />
          {frameMaterial}
        </mesh>
      </group>
      <group ref={bottom}>
        <mesh>
          <boxGeometry args={[1.6, 0.8, 1.2]} />
          {silicone}
        </mesh>
        {[
          [-0.55, 0.4, -0.35],
          [0.55, 0.4, 0.35],
        ].map((p) => (
          <mesh key={p.join()} position={p}>
            <sphereGeometry args={[0.1, 16, 12]} />
            {frameMaterial}
          </mesh>
        ))}
        <mesh position={[0, -0.02, 0]}>
          <boxGeometry args={[1.72, 0.84, 1.32]} />
          {shell}
        </mesh>
      </group>
    </group>
  );
}

// ---- Files from public/ ------------------------------------------------------

// A .glb model, centred and scaled to about `size` units tall. Parts without
// their own material get `color` as a polished-stone finish.
export function GlbModel({ url, size = 3.4, color = "#e9e2cf" }) {
  const { scene } = useGLTF(url, true); // Draco and meshopt files both work
  const fitted = useMemo(() => {
    const clone = scene.clone(true);
    const finish = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.38,
      metalness: 0.08,
    });
    clone.traverse((o) => {
      if (o.isMesh && (!o.material || !o.material.name)) o.material = finish;
    });
    const box = new THREE.Box3().setFromObject(clone);
    const dims = box.getSize(new THREE.Vector3());
    const centre = box.getCenter(new THREE.Vector3());
    clone.position.sub(centre);
    const holder = new THREE.Group();
    holder.add(clone);
    holder.scale.setScalar(size / Math.max(dims.x, dims.y, dims.z || 1));
    return holder;
  }, [scene, size, color]);
  return <primitive object={fitted} />;
}

function ImagePlane({ url }) {
  const tex = useTexture(url);
  useLayoutEffect(() => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
  }, [tex]);
  const aspect = tex.image ? tex.image.width / tex.image.height : 1;
  const h = 2.6;
  return (
    <mesh>
      <planeGeometry args={[h * aspect, h]} />
      <meshBasicMaterial
        map={tex}
        transparent
        alphaTest={0.05}
        toneMapped={false}
      />
    </mesh>
  );
}

const isModel = (source) => source && /\.(glb|gltf)$/i.test(source);

export function ItemObject({ item }) {
  const base = import.meta.env.BASE_URL;
  if (isModel(item.source)) {
    return <GlbModel url={base + item.source} color={item.color} />;
  }
  if (item.source) return <ImagePlane url={base + item.source} />;
  return item.placeholder === "mold" ? <MoldBox /> : <ChessPiece />;
}

// Turns the object on several axes (like the cube and the torus).
function Spinner({ enabled, motion, children }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (!enabled) return;
    const d = Math.min(delta, 0.1) * motion;
    ref.current.rotation.x += SHOWCASE_SPIN_SPEED.x * d;
    ref.current.rotation.y += SHOWCASE_SPIN_SPEED.y * d;
    ref.current.rotation.z += SHOWCASE_SPIN_SPEED.z * d;
  });
  return <group ref={ref}>{children}</group>;
}

/** The small 3D view inside a showcase card. Renders only while `active`. */
export default function ShowcaseView({ item, active, reducedMotion }) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0, 5.2], fov: 38 }}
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
        <Spinner
          enabled={!item.source || isModel(item.source)}
          motion={reducedMotion ? 0.2 : 1}
        >
          <ItemObject item={item} />
        </Spinner>
      </Suspense>
    </Canvas>
  );
}
