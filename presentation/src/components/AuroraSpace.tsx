"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

type FloatingEmitterProps = {
  position: [number, number, number];
  scale?: number;
  color: string;
  speed?: number;
};

function FloatingEmitter({
  position,
  scale = 1,
  color,
  speed = 1,
}: FloatingEmitterProps) {
  const material = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color,
        emissive: new THREE.Color(color).multiplyScalar(0.6),
        metalness: 0.2,
        roughness: 0.2,
        transparent: true,
        opacity: 0.85,
        transmission: 0.8,
        ior: 1.5,
        thickness: 1.4,
      }),
    [color],
  );

  return (
    <Float
      floatIntensity={2}
      rotationIntensity={0.8}
      speed={speed}
      position={position}
    >
      <mesh scale={scale}>
        <icosahedronGeometry args={[1.1, 1]} />
        <primitive object={material} attach="material" />
      </mesh>
    </Float>
  );
}

function EnergyField() {
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color("#40c9ff") },
      uColorB: { value: new THREE.Color("#e81cff") },
    }),
    [],
  );
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);

  useFrame((_, delta) => {
    if (materialRef.current) {
      uniforms.uTime.value += delta;
      materialRef.current.uniforms.uTime.value = uniforms.uTime.value;
    }
  });

  return (
    <mesh rotation-x={-Math.PI / 2}>
      <planeGeometry args={[24, 24, 512, 512]} />
      <shaderMaterial
        ref={materialRef}
        transparent
        fragmentShader={`
          varying vec2 vUv;
          uniform vec3 uColorA;
          uniform vec3 uColorB;
          void main() {
            float glow = smoothstep(0.0, 0.6, length(vUv - 0.5));
            vec3 color = mix(uColorA, uColorB, glow);
            float alpha = 1.0 - glow;
            gl_FragColor = vec4(color, alpha * 0.55);
          }
        `}
        vertexShader={`
          varying vec2 vUv;
          uniform float uTime;
          void main() {
            vUv = uv;
            vec3 pos = position;
            float wave = sin((pos.x + pos.y) * 2.0 + uTime) * 0.9;
            pos.z += wave;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `}
        uniforms={uniforms}
      />
    </mesh>
  );
}

export function AuroraSpace() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 12], fov: 62 }}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={["#020617"]} />
        <fog attach="fog" args={["#020617", 12, 32]} />
        <Suspense fallback={null}>
          <ambientLight intensity={0.8} />
          <directionalLight
            position={[4, 6, 6]}
            intensity={1.4}
            color="#b5f5ff"
          />
          <directionalLight
            position={[-6, -5, -4]}
            intensity={1.2}
            color="#f0c3ff"
          />
          <FloatingEmitter
            position={[-6, 1.4, 0]}
            scale={3.2}
            color="#40c9ff"
            speed={1.5}
          />
          <FloatingEmitter
            position={[5, -0.8, 1.2]}
            scale={2.6}
            color="#e81cff"
            speed={2.2}
          />
          <FloatingEmitter
            position={[0.5, 2.4, -2]}
            scale={2.1}
            color="#94fbd3"
            speed={1.9}
          />
          <EnergyField />
        </Suspense>
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.6}
        />
      </Canvas>
    </div>
  );
}

export default AuroraSpace;
