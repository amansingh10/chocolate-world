'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import {
  createCacaoBeanGeometry,
  createCacaoBeanTexture,
  createChocolatePipGeometry,
  createChocolateSurfaceMaps,
  createEngravingTexture,
} from './proceduralTextures';
import { SceneErrorBoundary } from './SceneErrorBoundary';

interface HeroSceneProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

const BEAN_SPECS = [
  { pos: [-2.6, 1.35, -0.6] as [number, number, number], rot: [0.4, 0.2, 0.7] as [number, number, number], scale: 1.05, speed: 0.9 },
  { pos: [2.9, 1.65, -1.2] as [number, number, number], rot: [1.1, 0.5, -0.4] as [number, number, number], scale: 1.25, speed: 0.7 },
  { pos: [-3.3, -0.85, -1.5] as [number, number, number], rot: [-0.6, 0.9, 0.3] as [number, number, number], scale: 1.3, speed: 0.6 },
  { pos: [3.2, -1.1, -0.3] as [number, number, number], rot: [0.2, -0.8, 1.2] as [number, number, number], scale: 0.95, speed: 1.1 },
  { pos: [-1.4, -2.0, 0.6] as [number, number, number], rot: [0.8, 0.3, -0.9] as [number, number, number], scale: 0.85, speed: 1.0 },
  { pos: [1.9, 2.1, -2.1] as [number, number, number], rot: [-0.4, 1.2, 0.5] as [number, number, number], scale: 1.15, speed: 0.8 },
  { pos: [0.6, -2.25, -0.9] as [number, number, number], rot: [1.3, -0.2, 0.6] as [number, number, number], scale: 1.1, speed: 0.75 },
  { pos: [-3.9, 0.45, -2.4] as [number, number, number], rot: [0.5, -1.1, 0.2] as [number, number, number], scale: 1.4, speed: 0.55 },
  { pos: [4.1, 0.35, -2.2] as [number, number, number], rot: [-0.9, 0.4, -0.7] as [number, number, number], scale: 1.2, speed: 0.65 },
  { pos: [1.15, 1.55, 0.75] as [number, number, number], rot: [0.25, 0.7, -0.5] as [number, number, number], scale: 0.72, speed: 1.25 },
];

function MoltenChocolateRibbon() {
  const meshRef = useRef<THREE.Mesh>(null);
  const basePositions = useRef<Float32Array | null>(null);

  const geometry = useMemo(() => {
    const geom = new THREE.PlaneGeometry(16, 4.6, 110, 32);
    basePositions.current = new Float32Array(geom.attributes.position.array);
    return geom;
  }, []);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  useFrame((state) => {
    const mesh = meshRef.current;
    const base = basePositions.current;
    if (!mesh || !base) return;
    const t = state.clock.getElapsedTime();
    const pos = mesh.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const i3 = i * 3;
      const x = base[i3];
      const y = base[i3 + 1];
      const wave1 = Math.sin(x * 0.55 + t * 0.95) * 0.42;
      const wave2 = Math.cos(x * 0.32 - y * 0.9 + t * 0.65) * 0.24;
      const curl = Math.sin(y * 1.1 + x * 0.25 + t * 0.4) * 0.22;
      pos.setZ(i, wave1 + wave2 + curl);
    }
    pos.needsUpdate = true;
    mesh.geometry.computeVertexNormals();
  });

  return (
    <mesh
      ref={meshRef}
      geometry={geometry}
      position={[0, -1.85, -2.15]}
      rotation={[-0.78, 0.08, -0.14]}
      receiveShadow
    >
      <meshPhysicalMaterial
        color="#2B110A"
        roughness={0.14}
        metalness={0.12}
        clearcoat={1}
        clearcoatRoughness={0.07}
        reflectivity={0.95}
        sheen={0.5}
        sheenColor="#C58A48"
        sheenRoughness={0.4}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function SecondaryLiquidArc() {
  const ref = useRef<THREE.Mesh>(null);
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-7.2, 2.3, -3.2),
      new THREE.Vector3(-3.4, 0.4, -2.2),
      new THREE.Vector3(0.4, -0.7, -1.6),
      new THREE.Vector3(3.8, -0.15, -2.0),
      new THREE.Vector3(7.6, -1.85, -3.0),
    ]);
    return new THREE.TubeGeometry(curve, 96, 0.28, 24, false);
  }, []);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.position.y = Math.sin(t * 0.45) * 0.14;
    ref.current.rotation.z = Math.sin(t * 0.25) * 0.025;
  });

  return (
    <mesh ref={ref} geometry={geometry}>
      <meshPhysicalMaterial
        color="#3D170C"
        roughness={0.1}
        metalness={0.18}
        clearcoat={1}
        clearcoatRoughness={0.05}
        emissive="#1A0704"
        emissiveIntensity={0.4}
      />
    </mesh>
  );
}

function SculptedChocolateBar({
  scrollProgressRef,
}: {
  scrollProgressRef: React.MutableRefObject<number>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  const maps = useMemo(() => createChocolateSurfaceMaps(), []);
  const pipGeom = useMemo(() => createChocolatePipGeometry(0.66, 0.68, 0.16), []);
  const plaqueTex = useMemo(() => createEngravingTexture('NOIR RESERVE', '72% CACAO'), []);

  useEffect(() => {
    return () => {
      maps.bumpMap.dispose();
      maps.roughnessMap.dispose();
      pipGeom.dispose();
      plaqueTex.dispose();
    };
  }, [maps, pipGeom, plaqueTex]);

  const pipPositions = useMemo(() => {
    const arr: [number, number, number][] = [];
    const cols = 3;
    const rows = 4;
    const gapX = 0.84;
    const gapY = 0.86;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = (c - (cols - 1) / 2) * gapX;
        const y = (r - (rows - 1) / 2) * gapY;
        arr.push([x, y, 0.17]);
      }
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const grp = groupRef.current;
    if (!grp) return;
    const t = state.clock.getElapsedTime();
    const s = scrollProgressRef.current;

    const targetRotY = -0.34 + pointer.x * 0.36 + Math.sin(t * 0.42) * 0.08 + s * 1.35;
    const targetRotX = 0.16 - pointer.y * 0.24 + Math.cos(t * 0.36) * 0.05 + s * 0.4;
    const targetRotZ = -0.18 + Math.sin(t * 0.3) * 0.03 - s * 0.22;

    const targetPosX = 1.45 - s * 0.8 + pointer.x * 0.18;
    const targetPosY = 0.08 + Math.sin(t * 0.72) * 0.14 - s * 1.1;
    const targetScale = 1.0 - s * 0.18;

    const damp = 1 - Math.exp(-4.2 * delta);
    grp.rotation.y = THREE.MathUtils.lerp(grp.rotation.y, targetRotY, damp);
    grp.rotation.x = THREE.MathUtils.lerp(grp.rotation.x, targetRotX, damp);
    grp.rotation.z = THREE.MathUtils.lerp(grp.rotation.z, targetRotZ, damp);
    grp.position.x = THREE.MathUtils.lerp(grp.position.x, targetPosX, damp);
    grp.position.y = THREE.MathUtils.lerp(grp.position.y, targetPosY, damp);
    grp.scale.setScalar(THREE.MathUtils.lerp(grp.scale.x, targetScale, damp));
  });

  return (
    <group ref={groupRef} position={[1.45, 0.08, 0]} rotation={[0.16, -0.34, -0.18]}>
      {/* Main beveled slab base */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.74, 3.66, 0.26]} />
        <meshPhysicalMaterial
          color="#2A120B"
          roughness={0.2}
          metalness={0.08}
          clearcoat={0.95}
          clearcoatRoughness={0.14}
          bumpMap={maps.bumpMap}
          bumpScale={0.008}
          roughnessMap={maps.roughnessMap}
        />
      </mesh>

      {/* Gold micro-trim rim accent */}
      <mesh position={[0, 0, -0.02]}>
        <boxGeometry args={[2.78, 3.7, 0.04]} />
        <meshStandardMaterial color="#C58A48" metalness={0.9} roughness={0.28} />
      </mesh>

      {/* 12 Rounded beveled chocolate pips */}
      {pipPositions.map((pos, idx) => (
        <mesh key={idx} geometry={pipGeom} position={pos} castShadow receiveShadow>
          <meshPhysicalMaterial
            color={idx % 4 === 0 ? '#32150D' : '#2C130C'}
            roughness={0.18}
            metalness={0.06}
            clearcoat={0.96}
            clearcoatRoughness={0.11}
            bumpMap={maps.bumpMap}
            bumpScale={0.006}
            roughnessMap={maps.roughnessMap}
            sheen={0.35}
            sheenColor="#C58A48"
          />
        </mesh>
      ))}

      {/* Delicate foil band plaque wrapping lower third */}
      <mesh position={[0, -0.82, 0.31]} castShadow>
        <planeGeometry args={[2.32, 0.86]} />
        <meshStandardMaterial
          map={plaqueTex}
          metalness={0.48}
          roughness={0.36}
        />
      </mesh>

      {/* Subtle gold leaf dust flakes accenting upper-right corner */}
      {[
        [0.95, 1.38, 0.32, 0.14, 0.09],
        [0.72, 1.18, 0.32, 0.08, 0.05],
        [1.08, 1.12, 0.32, 0.07, 0.04],
        [0.52, 1.46, 0.32, 0.09, 0.04],
      ].map(([x, y, z, w, h], i) => (
        <mesh key={i} position={[x, y, z]} rotation={[0, 0, i * 0.7]}>
          <planeGeometry args={[w, h]} />
          <meshStandardMaterial
            color="#E5B965"
            metalness={0.96}
            roughness={0.16}
            emissive="#7A521E"
            emissiveIntensity={0.25}
          />
        </mesh>
      ))}
    </group>
  );
}

function FloatingCocoaBeans() {
  const beanGeom = useMemo(() => createCacaoBeanGeometry(), []);
  const beanTex = useMemo(() => createCacaoBeanTexture(), []);
  const groupRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  useEffect(() => {
    return () => {
      beanGeom.dispose();
      beanTex.dispose();
    };
  }, [beanGeom, beanTex]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const damp = 1 - Math.exp(-2.8 * delta);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      pointer.x * 0.12,
      damp
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -pointer.y * 0.08,
      damp
    );
  });

  return (
    <group ref={groupRef}>
      {BEAN_SPECS.map((bean, i) => (
        <Float
          key={i}
          speed={bean.speed}
          rotationIntensity={0.75}
          floatIntensity={0.85}
          floatingRange={[-0.18, 0.18]}
        >
          <mesh
            geometry={beanGeom}
            position={bean.pos}
            rotation={bean.rot}
            scale={bean.scale}
            castShadow
          >
            <meshPhysicalMaterial
              color={i % 2 === 0 ? '#4B2416' : '#3C1B10'}
              roughness={0.58}
              metalness={0.05}
              bumpMap={beanTex}
              bumpScale={0.025}
              clearcoat={0.28}
              clearcoatRoughness={0.45}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function HeroCameraRig() {
  const { camera, pointer } = useThree();
  useFrame((_, delta) => {
    const damp = 1 - Math.exp(-2.2 * delta);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.35, damp);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0.15 + pointer.y * 0.2, damp);
    camera.lookAt(0.35, 0, 0);
  });
  return null;
}

function FallbackHeroBackdrop() {
  return (
    <div className="absolute inset-0 bg-[#160A07]">
      <img
        src="/images/scene-07-masterpiece.jpg"
        alt="Luxury handcrafted dark chocolate bar"
        className="h-full w-full object-cover opacity-75"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#160A07] via-[#160A07]/75 to-transparent" />
    </div>
  );
}

export default function HeroChocolateScene({ scrollProgressRef }: HeroSceneProps) {
  return (
    <SceneErrorBoundary fallback={<FallbackHeroBackdrop />}>
      <div className="absolute inset-0 w-full h-full">
        <Canvas
          shadows
          dpr={[1, 1.75]}
          camera={{ position: [0, 0.15, 6.2], fov: 40 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.18,
          }}
        >
          <color attach="background" args={['#160A07']} />
          <fog attach="fog" args={['#160A07', 6.5, 16]} />

          {/* Studio lighting rig */}
          <ambientLight intensity={0.32} color="#F5E9D5" />
          <directionalLight
            position={[5, 6, 5]}
            intensity={2.4}
            color="#FFE8C2"
            castShadow
            shadow-mapSize={[1024, 1024]}
          />
          <directionalLight position={[-6, 3, 2]} intensity={1.1} color="#C58A48" />
          <spotLight
            position={[2, -4, 4]}
            angle={0.55}
            penumbra={0.9}
            intensity={1.6}
            color="#D99B58"
          />
          <pointLight position={[2.2, 2.5, 2.8]} intensity={1.3} color="#F5E9D5" distance={10} />

          {/* Procedural studio Lightformers (zero external CDN HDR) */}
          <Environment resolution={256} frames={1}>
            <Lightformer
              form="rect"
              intensity={2.8}
              color="#FFF0D8"
              position={[4, 4, 3]}
              scale={[6, 10, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="rect"
              intensity={2.1}
              color="#C58A48"
              position={[-5, 2, 1]}
              scale={[5, 8, 1]}
              target={[0, 0, 0]}
            />
            <Lightformer
              form="ring"
              intensity={1.5}
              color="#F5E9D5"
              position={[0, 6, -2]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={10}
            />
          </Environment>

          <HeroCameraRig />
          <SculptedChocolateBar scrollProgressRef={scrollProgressRef} />
          <FloatingCocoaBeans />
          <MoltenChocolateRibbon />
          <SecondaryLiquidArc />

          {/* Floating cocoa & caramel-gold dust motes */}
          <Sparkles
            count={65}
            scale={[11, 6, 5]}
            size={1.6}
            speed={0.28}
            opacity={0.45}
            color="#C58A48"
          />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
