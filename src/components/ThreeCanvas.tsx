"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerspectiveCamera } from "@react-three/drei";
import { useRef, useMemo, useEffect, useState } from "react";
import * as THREE from "three";

export function useIsLight() {
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Set initial state
    const initial = window.setTimeout(() => setIsLight(document.documentElement.classList.contains("light")), 0);

    const observer = new MutationObserver(() => {
      setIsLight(document.documentElement.classList.contains("light"));
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => { window.clearTimeout(initial); observer.disconnect(); };
  }, []);

  return isLight;
}

const seeded = (index: number, salt = 0) => {
  const value = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return value - Math.floor(value);
};

function CameraRig() {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null);
  const { pointer } = useThree();

  useFrame(() => {
    const camera = cameraRef.current;
    if (!camera) return;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.28, 0.035);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, pointer.y * 0.18, 0.035);
    camera.lookAt(0, 0, 0);
  });

  return <PerspectiveCamera ref={cameraRef} makeDefault position={[0, 0, 5.8]} fov={56} />;
}

function InteractiveGlobe() {
  const pointsRef = useRef<THREE.Points>(null);
  const orbitsRef = useRef<THREE.Group>(null);
  const beamsRef = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const isLight = useIsLight();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const [positions, colors] = useMemo(() => {
    const count = 1300;
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);
    const radius = 2.26;
    const teal = new THREE.Color(isLight ? "#0d9488" : "#2dd4bf");
    const cyan = new THREE.Color(isLight ? "#0f766e" : "#a7f3d0");
    const blue = new THREE.Color(isLight ? "#1d4ed8" : "#60a5fa");

    for (let i = 0; i < count; i++) {
      const phi = Math.acos(-1 + (2 * i) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const ripple = 1 + Math.sin(i * 0.037) * 0.018;

      const x = radius * ripple * Math.sin(phi) * Math.cos(theta);
      const y = radius * ripple * Math.cos(phi);
      const z = radius * ripple * Math.sin(phi) * Math.sin(theta);

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      const color = teal.clone().lerp(i % 7 === 0 ? blue : cyan, seeded(i, 4) * 0.5);
      cols[i * 3] = color.r;
      cols[i * 3 + 1] = color.g;
      cols[i * 3 + 2] = color.b;
    }

    return [pos, cols];
  }, [isLight]);

  const orbitGeometry = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const radius = 2.64;
    for (let i = 0; i <= 180; i++) {
      const theta = (i / 180) * Math.PI * 2;
      const wave = Math.sin(theta * 3) * 0.045;
      points.push(new THREE.Vector3(Math.cos(theta) * (radius + wave), Math.sin(theta) * radius, 0));
    }
    return new THREE.BufferGeometry().setFromPoints(points);
  }, []);

  const skillNodes = useMemo(() => {
    return [
      new THREE.Vector3(1.52, 1.34, 1.08),
      new THREE.Vector3(-1.72, 0.92, -1.18),
      new THREE.Vector3(0.62, -1.92, 1.08),
      new THREE.Vector3(-1.06, -1.64, -1.36),
      new THREE.Vector3(1.34, -0.82, -1.62),
    ];
  }, []);

  const beamGeometries = useMemo(() => {
    return skillNodes.map((node, index) => {
      const end = skillNodes[(index + 2) % skillNodes.length];
      return new THREE.BufferGeometry().setFromPoints([node, end]);
    });
  }, [skillNodes]);

  const beamLines = useMemo(() => {
    return beamGeometries.map((geometry, index) => {
      return new THREE.Line(
        geometry,
        new THREE.LineBasicMaterial({
          color: index % 2 ? (isLight ? "#0f766e" : "#5eead4") : (isLight ? "#2563eb" : "#60a5fa"),
          transparent: true,
          opacity: 0.16,
        })
      );
    });
  }, [beamGeometries, isLight]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (pointsRef.current) {
      pointsRef.current.rotation.y = time * 0.065 + mouse.current.x * 0.08;
      pointsRef.current.rotation.x = THREE.MathUtils.lerp(
        pointsRef.current.rotation.x,
        mouse.current.y * 0.15,
        0.05
      );
    }

    if (orbitsRef.current) {
      orbitsRef.current.rotation.y = -time * 0.09;
      orbitsRef.current.rotation.z = Math.sin(time * 0.22) * 0.08;
    }

    if (beamsRef.current) {
      beamsRef.current.rotation.y = time * 0.055;
      beamsRef.current.children.forEach((child, index) => {
        const material = (child as THREE.Line).material as THREE.LineBasicMaterial;
        material.opacity = 0.16 + Math.sin(time * 1.4 + index) * 0.07;
      });
    }
  });

  return (
    <group>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.026}
          vertexColors
          depthWrite={false}
          transparent={true}
          opacity={isLight ? 0.42 : 0.76}
          blending={isLight ? THREE.NormalBlending : THREE.AdditiveBlending}
        />
      </points>

      <group ref={orbitsRef}>
        <lineLoop geometry={orbitGeometry}>
          <lineBasicMaterial color={isLight ? "#0d9488" : "#14b8a6"} transparent opacity={isLight ? 0.15 : 0.22} />
        </lineLoop>
        <lineLoop geometry={orbitGeometry} rotation={[Math.PI / 3, Math.PI / 5, 0]}>
          <lineBasicMaterial color={isLight ? "#0f766e" : "#5eead4"} transparent opacity={isLight ? 0.2 : 0.3} />
        </lineLoop>
        <lineLoop geometry={orbitGeometry} rotation={[-Math.PI / 4, Math.PI / 2.8, Math.PI / 6]}>
          <lineBasicMaterial color={isLight ? "#2563eb" : "#60a5fa"} transparent opacity={isLight ? 0.12 : 0.18} />
        </lineLoop>
        <lineLoop geometry={orbitGeometry} rotation={[Math.PI / 2.2, -Math.PI / 3, Math.PI / 8]}>
          <lineBasicMaterial color={isLight ? "#475569" : "#f8fafc"} transparent opacity={isLight ? 0.08 : 0.11} />
        </lineLoop>
      </group>

      <group ref={beamsRef}>
        {beamLines.map((line, index) => (
          <primitive key={index} object={line} />
        ))}
      </group>

      {skillNodes.map((node, index) => (
        <SkillNode key={index} position={node} index={index} />
      ))}
    </group>
  );
}

function SkillNode({ position, index }: { position: THREE.Vector3; index: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const isLight = useIsLight();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      const scale = 1 + Math.sin(time * 2.4 + index) * 0.18;
      meshRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[0.072, 24, 24]} />
      <meshBasicMaterial
        color={index % 2 ? (isLight ? "#2563eb" : "#60a5fa") : (isLight ? "#0d9488" : "#5eead4")}
        transparent
        opacity={isLight ? 0.65 : 0.88}
      />
    </mesh>
  );
}

function SpaceParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const isLight = useIsLight();

  const [positions, colors] = useMemo(() => {
    const count = 900;
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);
    const colorTeal = new THREE.Color(isLight ? "#0d9488" : "#14b8a6");
    const colorBlue = new THREE.Color(isLight ? "#2563eb" : "#2563eb");
    const colorWhite = new THREE.Color(isLight ? "#475569" : "#f8fafc");

    for (let i = 0; i < count; i++) {
      const radius = 5 + seeded(i, 1) * 9;
      const theta = seeded(i, 2) * Math.PI * 2;
      const phi = Math.acos(seeded(i, 3) * 2 - 1);

      pos[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = radius * Math.cos(phi);

      const mixedColor = colorBlue.clone().lerp(i % 5 === 0 ? colorWhite : colorTeal, seeded(i, 5) * 0.45);
      cols[i * 3] = mixedColor.r;
      cols[i * 3 + 1] = mixedColor.g;
      cols[i * 3 + 2] = mixedColor.b;
    }

    return [pos, cols];
  }, [isLight]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.rotation.y = time * 0.018;
      pointsRef.current.rotation.x = time * 0.005;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.038}
        vertexColors
        transparent
        opacity={isLight ? 0.22 : 0.36}
      />
    </points>
  );
}

export default function ThreeCanvas() {
  const isLight = useIsLight();

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <CameraRig />
        <ambientLight intensity={isLight ? 1.8 : 1.25} />
        <directionalLight position={[2, 3, 5]} intensity={isLight ? 2.2 : 1.8} color={isLight ? "#0d9488" : "#5eead4"} />
        <pointLight position={[-3, -2, 3]} intensity={isLight ? 2.5 : 2.1} color={isLight ? "#2563eb" : "#60a5fa"} />
        <InteractiveGlobe />
        <SpaceParticles />
      </Canvas>
    </div>
  );
}
