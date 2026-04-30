"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, useGLTF } from "@react-three/drei";

function Watch() {
  const { scene } = useGLTF("/models/watch.glb");

  return (
    <primitive
      object={scene}
      scale={1.45}
      position={[1.2, 0.9, 0]}
      rotation={[0, Math.PI / 3, 0]}
    />
  );
}

export default function WatchModel() {
  return (
    <div className="relative h-[650px] w-full overflow-visible">
      <Canvas camera={{ position: [0, 1, 13], fov: 42 }} className="absolute inset-0">
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={2} />

        <Suspense fallback={null}>
          <Environment preset="studio" />
          <Watch />
        </Suspense>

        <OrbitControls
          autoRotate
          autoRotateSpeed={0.5}
          enableZoom={false}
          enablePan={false}
          enableRotate={true}
          minPolarAngle={Math.PI / 2}
          maxPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  );
}

useGLTF.preload("/models/watch.glb");
