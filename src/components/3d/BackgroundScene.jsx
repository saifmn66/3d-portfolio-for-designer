import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useLoader } from '@react-three/fiber';
import { TextureLoader } from 'three';
import * as THREE from 'three';

const Rose = ({ position, speed, texture }) => {
  const mesh = useRef();
  
  // Random initial phase for rotation and movement
  const initialY = position[1];
  const randomPhase = useMemo(() => Math.random() * Math.PI * 2, []);
  const rotationSpeed = useMemo(() => (Math.random() - 0.5) * 0.02, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    
    // Sliding movement (diagonal or vertical)
    // Reset position when it goes off screen
    mesh.current.position.y -= speed * 0.01;
    mesh.current.rotation.z += rotationSpeed;
    mesh.current.rotation.x = Math.sin(t * 0.5 + randomPhase) * 0.1;
    
    if (mesh.current.position.y < -10) {
      mesh.current.position.y = 10;
      mesh.current.position.x = (Math.random() - 0.5) * 20;
    }
  });

  return (
    <mesh ref={mesh} position={position} rotation={[0, 0, Math.random() * Math.PI]}>
      <planeGeometry args={[1.5, 1.5]} />
      <meshStandardMaterial 
        map={texture} 
        transparent 
        opacity={0.6} 
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
};

const Roses = () => {
  const texture = useLoader(TextureLoader, '/assets/rose.png');
  
  const roses = useMemo(() => {
    return new Array(15).fill(0).map(() => ({
      position: [(Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20, (Math.random() - 0.5) * 5 - 5],
      speed: 0.5 + Math.random() * 1.5
    }));
  }, []);

  return (
    <group>
      {roses.map((props, i) => (
        <Rose key={i} {...props} texture={texture} />
      ))}
    </group>
  );
};

const BackgroundScene = () => {
  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none -z-50 bg-gradient-to-b from-background to-background/50">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <Roses />
        <fog attach="fog" args={['#fff', 5, 20]} /> 
      </Canvas>
    </div>
  );
};

export default BackgroundScene;
