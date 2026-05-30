import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Stars, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const CameraController = () => {
  const { camera } = useThree();
  
  useEffect(() => {
    // Initial camera position
    camera.position.set(0, 2, 8);
    camera.rotation.set(0, 0, 0);

    // Create a GSAP ScrollTrigger to fly the camera through the scene
    const ctx = gsap.context(() => {
      gsap.to(camera.position, {
        z: -5,
        y: 0.5,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        }
      });
      
      gsap.to(camera.rotation, {
        x: 0.2,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        }
      });
    });

    return () => ctx.revert();
  }, [camera]);
  
  return null;
};

const ParticleWave = () => {
  const pointsRef = useRef();
  
  // Create a grid of points for the wave
  const { positions, colors } = useMemo(() => {
    const count = 1600; // 40x40
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const color = new THREE.Color();
    
    let i = 0;
    for (let x = -20; x < 20; x++) {
      for (let z = -20; z < 20; z++) {
        if (i >= count * 3) break;
        
        positions[i] = x * 0.5 + (Math.random() - 0.5) * 0.2;
        positions[i + 1] = 0; // y will be animated
        positions[i + 2] = z * 0.5 + (Math.random() - 0.5) * 0.2;
        
        // Indigo to purple gradient based on x position
        const mixedColor = color.setHex(0x818cf8).lerp(new THREE.Color(0xc084fc), (x + 20) / 40);
        colors[i] = mixedColor.r;
        colors[i + 1] = mixedColor.g;
        colors[i + 2] = mixedColor.b;
        
        i += 3;
      }
    }
    return { positions, colors };
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.elapsedTime;
    
    const positions = pointsRef.current.geometry.attributes.position.array;
    for (let i = 0; i < positions.length; i += 3) {
      const x = positions[i];
      const z = positions[i + 2];
      
      // Create a flowing wave effect
      positions[i + 1] = Math.sin(x * 0.3 + time) * 0.5 + Math.cos(z * 0.2 + time * 0.8) * 0.5;
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true;
    
    // Slow rotation
    pointsRef.current.rotation.y = time * 0.05;
    
    // Slight mouse interaction
    const targetX = (state.pointer.x * state.viewport.width) / 10;
    const targetY = (state.pointer.y * state.viewport.height) / 10;
    
    pointsRef.current.position.x = THREE.MathUtils.lerp(pointsRef.current.position.x, targetX, 0.02);
    pointsRef.current.position.y = THREE.MathUtils.lerp(pointsRef.current.position.y, -3 + targetY, 0.02);
  });

  return (
    <points ref={pointsRef} position={[0, -3, -5]} rotation={[0.2, 0, 0]}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        vertexColors={true}
        transparent={true}
        opacity={0.8}
        sizeAttenuation={true}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

export const Scene3D = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-background">
      <Canvas 
        eventSource={document.body}
        eventPrefix="client"
      >
        <CameraController />
        <ambientLight intensity={0.5} />
        
        <ParticleWave />
        
        <Stars radius={100} depth={50} count={3000} factor={3} saturation={0} fade speed={1.5} />
        <Sparkles count={100} scale={15} size={1.5} speed={0.4} color="#a1a1aa" opacity={0.3} />
        
        <Environment preset="city" />
        <fog attach="fog" args={['#09090B', 5, 20]} />
      </Canvas>
    </div>
  );
};
