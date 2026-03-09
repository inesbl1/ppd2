import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const COLORS = {
  white: '#ffffff',
  smokyGray: '#94a3b8',
  skyBlue: '#0ea5e9',
};

function LargeSphere() {
  const meshRef = useRef<THREE.Group>(null);
  const outerSphere = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    
    meshRef.current.rotation.y = time * 0.1;
    meshRef.current.rotation.z = time * 0.05;
    
    if (outerSphere.current) {
      outerSphere.current.rotation.x = time * 0.15;
    }

    // Move gently
    meshRef.current.position.y = Math.sin(time * 0.3) * 0.5;
    meshRef.current.position.x = Math.cos(time * 0.2) * 0.3;
  });

  return (
    <group ref={meshRef}>
      {/* Main Elegant Sphere */}
      <mesh ref={outerSphere}>
        {/* Large sphere to feel fullscreen */}
        <sphereGeometry args={[12, 48, 48]} />
        <meshBasicMaterial 
          color={COLORS.smokyGray} 
          wireframe 
          transparent 
          opacity={0.08} 
          depthWrite={false}
        />
      </mesh>

      {/* Subtle Inner Detail (White) */}
      <mesh>
        <sphereGeometry args={[8, 32, 32]} />
        <meshBasicMaterial 
          color={COLORS.white} 
          wireframe 
          transparent 
          opacity={0.04} 
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

export function WebGLBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-white">
      <Canvas
        camera={{ position: [0, 0, 15], fov: 60 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1} />
        <LargeSphere />
      </Canvas>
    </div>
  );
}
