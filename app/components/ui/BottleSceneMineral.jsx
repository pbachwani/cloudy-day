"use client";

import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF, Environment } from "@react-three/drei";
import * as THREE from "three";

// Put your file at /public/models/hybrid.glb
const MODEL_URL = "/models/mineral-new.glb";
const TARGET_HEIGHT = 2; // the bottle is normalised to this height, so pose values are model-independent

const smooth = (t) => t * t * (3 - 2 * t);

function Bottle({ poses, progressRef }) {
  const group = useRef();
  const pointer = useRef({ x: 0, y: 0 });
  const { scene } = useGLTF(MODEL_URL);
  const size = useThree((s) => s.size);

  // Auto-centre + auto-scale whatever the .glb is, so it always starts at a known size
  const { object, scale, offset } = useMemo(() => {
    const clone = scene.clone(true);
    const box = new THREE.Box3().setFromObject(clone);
    const dims = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const s = TARGET_HEIGHT / dims.y;
    return { object: clone, scale: s, offset: center.multiplyScalar(-s) };
  }, [scene]);

  // Pointer tilt (canvas is pointer-events:none, so listen on window)
  useEffect(() => {
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;

    // Scroll progress is 0 → poses.length - 1; find the two poses we're between
    const p = progressRef.current;
    const i = Math.min(Math.floor(p), Math.max(poses.length - 2, 0));
    const t = smooth(THREE.MathUtils.clamp(p - i, 0, 1));
    const a = poses[i];
    const b = poses[i + 1] || a;
    const mix = (k) => THREE.MathUtils.lerp(a[k] ?? 0, b[k] ?? 0, t);

    const isMobile = size.width < 768;
    const idle = Math.sin(state.clock.elapsedTime * 0.8) * 0.04;

    const target = {
      rotY: mix("rotY") + pointer.current.x * 0.25,
      rotX: mix("rotX") + pointer.current.y * 0.12,
      rotZ: mix("rotZ"),
      x: isMobile ? 0 : mix("x"),
      y: mix("y") + idle,
      z: mix("z"),
      s: mix("scale") || 1,
    };

    // Damped follow = smooth, never snaps
    const d = (cur, to, lambda = 4) =>
      THREE.MathUtils.damp(cur, to, lambda, delta);
    g.rotation.y = d(g.rotation.y, target.rotY);
    g.rotation.x = d(g.rotation.x, target.rotX);
    g.rotation.z = d(g.rotation.z, target.rotZ);
    g.position.x = d(g.position.x, target.x);
    g.position.y = d(g.position.y, target.y);
    g.position.z = d(g.position.z, target.z);
    const s = d(g.scale.x, target.s);
    g.scale.setScalar(s);
  });

  return (
    <group ref={group}>
      <primitive object={object} scale={scale} position={offset} />
    </group>
  );
}

export default function BottleSceneMineral({ poses, progressRef }) {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 35 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[3, 4, 5]} intensity={2} />
        <Suspense fallback={null}>
          <Bottle poses={poses} progressRef={progressRef} />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}

useGLTF.preload(MODEL_URL);
