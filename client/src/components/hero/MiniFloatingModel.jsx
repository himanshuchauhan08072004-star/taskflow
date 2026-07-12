import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Small, contained version of the hero's AnimatedIcosahedron,
// scaled down to live inside the empty-state card instead of
// covering a full hero section. FloatingModel.jsx itself is untouched.
function MiniIcosahedron() {
  const meshRef = useRef();
  const wireframeRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.004;
      meshRef.current.rotation.y += 0.008;
    }
    if (wireframeRef.current) {
      wireframeRef.current.rotation.x += 0.0025;
      wireframeRef.current.rotation.y -= 0.006;
    }
  });

  const glowColor = useMemo(() => new THREE.Color('#8b5cf6'), []);
  const edgeColor = useMemo(() => new THREE.Color('#a78bfa'), []);

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.6}>
      <group>
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[0.9, 1]} />
          <MeshDistortMaterial
            color={glowColor}
            emissive={glowColor}
            emissiveIntensity={0.18}
            transparent
            opacity={0.12}
            distort={0.2}
            speed={2}
            roughness={0.8}
          />
        </mesh>
        <mesh ref={wireframeRef}>
          <icosahedronGeometry args={[1.15, 1]} />
          <meshBasicMaterial color={edgeColor} wireframe transparent opacity={0.3} />
        </mesh>
      </group>
    </Float>
  );
}

export default function MiniFloatingModel({ size = 96 }) {
  return (
    <div style={{ width: size, height: size }} className="pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 4], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[5, 5, 5]} intensity={0.5} color="#8b5cf6" />
        <pointLight position={[-5, -5, -5]} intensity={0.3} color="#a78bfa" />
        <MiniIcosahedron />
      </Canvas>
    </div>
  );
}
