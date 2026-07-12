import { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function AnimatedIcosahedron() {
  const meshRef = useRef();
  const wireframeRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    const speedMultiplier = hovered ? 3 : 1;
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.005 * speedMultiplier;
      meshRef.current.rotation.y += 0.01 * speedMultiplier;
    }
    if (wireframeRef.current) {
      wireframeRef.current.rotation.x += 0.003 * speedMultiplier;
      wireframeRef.current.rotation.y -= 0.008 * speedMultiplier;
      wireframeRef.current.scale.setScalar(THREE.MathUtils.lerp(wireframeRef.current.scale.x, hovered ? 1.05 : 1, 0.1));
    }
  });

  const glowColor = useMemo(() => new THREE.Color('#a78bfa'), []);
  const edgeColor = useMemo(() => new THREE.Color('#7c3aed'), []);

  return (
    <Float speed={hovered ? 3 : 1.5} rotationIntensity={hovered ? 0.6 : 0.3} floatIntensity={0.8}>
      <group 
        onPointerOver={() => setHovered(true)} 
        onPointerOut={() => setHovered(false)}
        className="cursor-pointer"
      >
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[1.8, 1]} />
          <MeshDistortMaterial color={glowColor} emissive={glowColor} emissiveIntensity={hovered ? 0.3 : 0.15} transparent opacity={0.08} distort={0.2} speed={hovered ? 4 : 2} roughness={0.8} />
        </mesh>
        <mesh ref={wireframeRef}>
          <icosahedronGeometry args={[2.2, 1]} />
          <meshBasicMaterial color={edgeColor} wireframe transparent opacity={0.2} />
        </mesh>
        {Array.from({ length: 40 }).map((_, i) => {
          const theta = (i / 40) * Math.PI * 2;
          const phi = Math.acos(2 * Math.random() - 1);
          const r = 3 + Math.random() * 1.5;
          return (
            <mesh key={i} position={[r * Math.sin(phi) * Math.cos(theta), r * Math.sin(phi) * Math.sin(theta), r * Math.cos(phi)]}>
              <sphereGeometry args={[0.015, 6, 6]} />
              <meshBasicMaterial color="#a78bfa" transparent opacity={0.3 + Math.random() * 0.4} />
            </mesh>
          );
        })}
      </group>
    </Float>
  );
}

export default function FloatingModel() {
  return (
    <div className="absolute inset-0 z-0 opacity-60 pointer-events-auto">
      <Canvas camera={{ position: [0, 0, 7], fov: 45 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }} style={{ background: 'transparent' }}>
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={0.5} color="#a78bfa" />
        <pointLight position={[-10, -10, -10]} intensity={0.3} color="#7c3aed" />
        <AnimatedIcosahedron />
      </Canvas>
    </div>
  );
}
