import { useProgress } from "@react-three/drei";
import { useCallback, useEffect, useLayoutEffect } from "react";

import { finishLoading, setLoading, startLoading } from "../loading";

/** Keeps the loading door in front of a 3D page. Render <SceneReady> with the
    returned callback inside the scene's <Suspense>. */
export function useSceneLoading() {
  const progress = useProgress((s) => s.progress);
  useLayoutEffect(() => startLoading(), []);
  useEffect(() => {
    // The first part of the way was the code itself.
    setLoading(0.3 + (progress / 100) * 0.7);
  }, [progress]);
  return useCallback(() => {
    // Two frames: the first one draws the scene, the second shows it.
    requestAnimationFrame(() => requestAnimationFrame(finishLoading));
  }, []);
}

/** Calls back once everything beside it has loaded. */
export const SceneReady = ({ onReady }) => {
  useEffect(() => onReady(), [onReady]);
  return null;
};
