import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial, Torus, Sparkles, Stars } from '@react-three/drei';
import * as THREE from 'three';

const Avatar = () => {
  const sphereRef = useRef();
  const torusRef = useRef();
  const groupRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Gentle rotation
    if (torusRef.current) {
      torusRef.current.rotation.x = time * 0.2;
      torusRef.current.rotation.y = time * 0.3;
    }

    // Mouse interaction
    if (groupRef.current) {
      const x = state.mouse.x * 0.5;
      const y = state.mouse.y * 0.5;
      
      // Scroll interaction
      const scrollY = window.scrollY;
      const scrollRotation = scrollY * 0.001;

      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, y + scrollRotation, 0.1);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, x + scrollRotation, 0.1);
    }
  });

  return (
    <group ref={groupRef} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
      <Float speed={4} rotationIntensity={1} floatIntensity={2}>
        {/* Main abstract shape representing the creative mind/avatar */}
        <Sphere ref={sphereRef} args={[1, 64, 64]} scale={hovered ? 1.3 : 1.2}>
          <MeshDistortMaterial
            color="#ff7dc3"
            attach="material"
            distort={0.6}
            speed={3}
            roughness={0.2}
            metalness={0.3}
          />
        </Sphere>
        
        {/* Floating rings */}
        <Torus ref={torusRef} args={[1.8, 0.1, 16, 100]} rotation={[1.5, 0, 0]}>
          <meshStandardMaterial color="#c8a2ff" wireframe emissive="#c8a2ff" emissiveIntensity={0.5} />
        </Torus>
      </Float>

      {/* Particles */}
      <Sparkles count={100} scale={6} size={4} speed={0.4} opacity={0.5} color="#ffb8e0" />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      
      {/* Ambient lights */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} color="#ffffff" />
      <pointLight position={[-10, -10, -5]} intensity={1} color="#ffb8e0" />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
    </group>
  );
};

export default Avatar;
