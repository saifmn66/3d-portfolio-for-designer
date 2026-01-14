import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Box, Octahedron, MeshWobbleMaterial } from '@react-three/drei';

const FloatingShapes = () => {
  const groupRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={2} rotationIntensity={1} floatIntensity={1}>
        <Box position={[-1, 1, 0]} args={[1, 1, 1]} rotation={[0.5, 0.5, 0]}>
          <MeshWobbleMaterial color="#ff7dc3" factor={0.6} speed={1} />
        </Box>
      </Float>
      
      <Float speed={3} rotationIntensity={2} floatIntensity={1.5}>
        <Octahedron position={[1.5, -0.5, 0]} args={[0.8]} rotation={[0, 0, 0.5]}>
          <meshStandardMaterial color="#c8a2ff" wireframe />
        </Octahedron>
      </Float>

      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
        <Box position={[0, -1.5, -1]} args={[0.5, 0.5, 0.5]} rotation={[0.2, 0.2, 0]}>
          <meshStandardMaterial color="#ffb8e0" />
        </Box>
      </Float>

      <ambientLight intensity={0.8} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
    </group>
  );
};

const ContactScene = () => {
  return (
    <div className="w-full h-full absolute inset-0 -z-10 opacity-60 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <FloatingShapes />
      </Canvas>
    </div>
  );
};

export default ContactScene;
