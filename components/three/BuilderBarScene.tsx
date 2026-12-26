'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import type { ChocolateBase } from '../data/chocolateData';
import {
  createChocolatePipGeometry,
  createChocolateSurfaceMaps,
  createEngravingTexture,
} from './proceduralTextures';
import { SceneErrorBoundary } from './SceneErrorBoundary';

interface BuilderBarSceneProps {
  base: ChocolateBase;
  cocoaPercent: number;
  selectedAdditions: string[];
  engraving: string;
}

function getDynamicCocoaColor(base: ChocolateBase, cocoaPercent: number): string {
  const ratio =
    (cocoaPercent - base.minCocoa) / Math.max(1, base.maxCocoa - base.minCocoa);
  const c = new THREE.Color(base.color);
  if (base.id === 'dark') {
    c.lerp(new THREE.Color('#130704'), ratio * 0.72);
  } else if (base.id === 'milk') {
    c.lerp(new THREE.Color('#3F1E10'), ratio * 0.55);
  } else {
    c.lerp(new THREE.Color('#D4B185'), ratio * 0.5);
  }
  return `#${c.getHexString()}`;
}

const TOPPING_SLOTS: [number, number, number][] = [
  [-0.85, 1.25, 0.28],
  [0.12, 1.38, 0.28],
  [0.82, 1.15, 0.28],
  [-0.78, 0.42, 0.28],
  [0.05, 0.48, 0.28],
  [0.86, 0.36, 0.28],
  [-0.22, -0.35, 0.28],
  [0.68, -0.42, 0.28],
  [-0.82, -1.2, 0.28],
  [0.42, -1.32, 0.28],
  [-0.45, 0.92, 0.27],
  [0.48, 0.92, 0.27],
  [-0.5, 0.05, 0.27],
  [0.52, -0.02, 0.27],
];

function CaramelDrizzle() {
  const geom = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.25, 1.35, 0.27),
      new THREE.Vector3(-0.35, 1.05, 0.33),
      new THREE.Vector3(0.45, 0.65, 0.31),
      new THREE.Vector3(1.18, 0.25, 0.28),
      new THREE.Vector3(0.55, -0.25, 0.32),
      new THREE.Vector3(-0.55, -0.58, 0.33),
      new THREE.Vector3(-1.22, -0.95, 0.27),
    ]);
    return new THREE.TubeGeometry(curve, 64, 0.055, 14, false);
  }, []);

  useEffect(() => () => geom.dispose(), [geom]);

  return (
    <mesh geometry={geom} castShadow>
      <meshPhysicalMaterial
        color="#C58A48"
        roughness={0.08}
        metalness={0.08}
        clearcoat={1}
        clearcoatRoughness={0.05}
      />
    </mesh>
  );
}

function CustomBarMesh({
  base,
  cocoaPercent,
  selectedAdditions,
  engraving,
}: BuilderBarSceneProps) {
  const grpRef = useRef<THREE.Group>(null);
  const maps = useMemo(() => createChocolateSurfaceMaps(), []);
  const pipGeom = useMemo(() => createChocolatePipGeometry(0.66, 0.68, 0.16), []);
  const plaqueTex = useMemo(
    () => createEngravingTexture(engraving, `${cocoaPercent}% ${base.label.toUpperCase()}`),
    [engraving, cocoaPercent, base.label]
  );

  useEffect(() => {
    return () => {
      maps.bumpMap.dispose();
      maps.roughnessMap.dispose();
      pipGeom.dispose();
    };
  }, [maps, pipGeom]);

  useEffect(() => {
    return () => plaqueTex.dispose();
  }, [plaqueTex]);

  const barColor = useMemo(
    () => getDynamicCocoaColor(base, cocoaPercent),
    [base, cocoaPercent]
  );

  const pipPositions = useMemo(() => {
    const arr: [number, number, number][] = [];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 3; c++) {
        arr.push([(c - 1) * 0.84, (r - 1.5) * 0.86, 0.17]);
      }
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!grpRef.current) return;
    const t = state.clock.getElapsedTime();
    grpRef.current.position.y = Math.sin(t * 0.9) * 0.08;
  });

  const has = (id: string) => selectedAdditions.includes(id);

  return (
    <group ref={grpRef} rotation={[0.12, -0.32, -0.06]}>
      {/* Slab */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.74, 3.66, 0.26]} />
        <meshPhysicalMaterial
          color={barColor}
          roughness={base.roughness}
          clearcoat={base.clearcoat}
          clearcoatRoughness={0.14}
          bumpMap={maps.bumpMap}
          bumpScale={0.008}
          roughnessMap={maps.roughnessMap}
        />
      </mesh>

      {/* Subtle gold backplate */}
      <mesh position={[0, 0, -0.03]}>
        <boxGeometry args={[2.78, 3.7, 0.03]} />
        <meshStandardMaterial color="#C58A48" metalness={0.85} roughness={0.3} />
      </mesh>

      {/* 12 Pips */}
      {pipPositions.map((pos, idx) => (
        <mesh key={idx} geometry={pipGeom} position={pos} castShadow receiveShadow>
          <meshPhysicalMaterial
            color={barColor}
            roughness={base.roughness}
            clearcoat={base.clearcoat}
            clearcoatRoughness={0.12}
            bumpMap={maps.bumpMap}
            bumpScale={0.006}
            roughnessMap={maps.roughnessMap}
          />
        </mesh>
      ))}

      {/* Engraving Plaque */}
      <mesh position={[0, -0.84, 0.315]}>
        <planeGeometry args={[2.32, 0.84]} />
        <meshStandardMaterial map={plaqueTex} metalness={0.42} roughness={0.38} />
      </mesh>

      {/* Caramel drizzle */}
      {has('caramel') && <CaramelDrizzle />}

      {/* Almonds */}
      {has('almonds') &&
        TOPPING_SLOTS.filter((_, i) => i % 2 === 0).map((p, i) => (
          <mesh
            key={`alm-${i}`}
            position={[p[0], p[1], p[2] + 0.03]}
            rotation={[0.2, 0.3, i * 0.9]}
            scale={[1, 1.55, 0.45]}
            castShadow
          >
            <sphereGeometry args={[0.1, 12, 10]} />
            <meshStandardMaterial color="#C8935B" roughness={0.62} />
          </mesh>
        ))}

      {/* Hazelnuts */}
      {has('hazelnuts') &&
        TOPPING_SLOTS.filter((_, i) => i % 3 === 1).map((p, i) => (
          <mesh
            key={`hz-${i}`}
            position={[p[0] + 0.08, p[1] - 0.06, p[2] + 0.06]}
            castShadow
          >
            <sphereGeometry args={[0.12, 14, 12]} />
            <meshStandardMaterial color="#8E5933" roughness={0.55} />
          </mesh>
        ))}

      {/* Pistachios */}
      {has('pistachios') &&
        TOPPING_SLOTS.filter((_, i) => i % 2 === 1).map((p, i) => (
          <mesh
            key={`pst-${i}`}
            position={[p[0] - 0.06, p[1] + 0.04, p[2] + 0.03]}
            rotation={[0.1, 0.2, i * 1.2]}
            scale={[0.8, 1.35, 0.5]}
            castShadow
          >
            <sphereGeometry args={[0.095, 12, 10]} />
            <meshStandardMaterial color="#7B9B4C" roughness={0.65} />
          </mesh>
        ))}

      {/* Dried Raspberry */}
      {has('raspberry') &&
        TOPPING_SLOTS.slice(0, 8).map((p, i) => (
          <mesh
            key={`rsp-${i}`}
            position={[p[0] + 0.14, p[1] + 0.08, p[2] + 0.035]}
            rotation={[i * 0.4, i * 0.7, 0.2]}
          >
            <dodecahedronGeometry args={[0.075, 0]} />
            <meshStandardMaterial color="#9E2A3B" roughness={0.78} />
          </mesh>
        ))}

      {/* Roasted Cacao Nibs */}
      {has('cacao-nibs') &&
        TOPPING_SLOTS.slice(2, 12).map((p, i) => (
          <mesh
            key={`nib-${i}`}
            position={[p[0] - 0.14, p[1] - 0.08, p[2] + 0.03]}
            rotation={[i, i * 0.5, i * 0.3]}
          >
            <boxGeometry args={[0.09, 0.07, 0.05]} />
            <meshStandardMaterial color="#2D150D" roughness={0.7} />
          </mesh>
        ))}

      {/* Candied Orange */}
      {has('orange-peel') &&
        TOPPING_SLOTS.filter((_, i) => i % 3 === 0).map((p, i) => (
          <mesh
            key={`org-${i}`}
            position={[p[0] + 0.04, p[1] + 0.14, p[2] + 0.03]}
            rotation={[0.1, 0.1, i * 0.8]}
          >
            <boxGeometry args={[0.24, 0.06, 0.035]} />
            <meshStandardMaterial color="#D67C2B" roughness={0.4} />
          </mesh>
        ))}

      {/* 24k Gold Leaf */}
      {has('gold-leaf') &&
        [
          [-0.92, 1.38, 0.32, 0.24, 0.14],
          [0.82, 1.28, 0.32, 0.18, 0.11],
          [0.12, 0.38, 0.32, 0.2, 0.12],
          [-0.78, 0.2, 0.32, 0.15, 0.09],
          [0.9, -0.25, 0.32, 0.14, 0.1],
        ].map(([x, y, z, w, h], i) => (
          <mesh key={`gld-${i}`} position={[x, y, z]} rotation={[0, 0, i * 0.65]}>
            <planeGeometry args={[w, h]} />
            <meshStandardMaterial
              color="#EBC46E"
              metalness={0.96}
              roughness={0.14}
              emissive="#7A521E"
              emissiveIntensity={0.28}
            />
          </mesh>
        ))}
    </group>
  );
}

function BuilderFallback({ base, cocoaPercent, engraving }: BuilderBarSceneProps) {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div
        className="flex h-80 w-56 flex-col items-center justify-center border border-[#C58A48]/40 p-6 shadow-2xl"
        style={{ background: base.swatchGradient }}
      >
        <span className="font-serif text-2xl tracking-[0.2em] text-[#F5E9D5]">CHOCOLATÉ</span>
        <span className="mt-2 text-xs tracking-[0.25em] text-[#C58A48]">{cocoaPercent}% CACAO</span>
        {engraving && (
          <span className="mt-4 text-[10px] uppercase tracking-[0.2em] text-[#F5E9D5]/80">
            {engraving}
          </span>
        )}
      </div>
    </div>
  );
}

export default function BuilderBarScene(props: BuilderBarSceneProps) {
  return (
    <SceneErrorBoundary fallback={<BuilderFallback {...props} />}>
      <div className="h-full w-full cursor-grab active:cursor-grabbing" data-cursor="DRAG">
        <Canvas
          shadows
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.2, 5.8], fov: 38 }}
          gl={{
            antialias: true,
            alpha: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.15,
          }}
        >
          <ambientLight intensity={0.42} color="#F5E9D5" />
          <directionalLight position={[4, 6, 5]} intensity={2.2} color="#FFE9C7" castShadow />
          <directionalLight position={[-5, 2, 2]} intensity={0.9} color="#C58A48" />
          <pointLight position={[0, -3, 3]} intensity={0.8} color="#C58A48" distance={8} />

          <Environment resolution={256} frames={1}>
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#FFF0D8"
              position={[3, 4, 3]}
              scale={[6, 8, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={1.8}
              color="#C58A48"
              position={[-4, 1, 2]}
              scale={[5, 6, 1]}
              target={[0, 0, 0]}
            />
          </Environment>

          <CustomBarMesh {...props} />
          <ContactShadows
            position={[0, -2.15, 0]}
            opacity={0.48}
            scale={6}
            blur={2.4}
            far={4}
            color="#0B0402"
          />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.9}
            minPolarAngle={Math.PI * 0.28}
            maxPolarAngle={Math.PI * 0.72}
          />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
