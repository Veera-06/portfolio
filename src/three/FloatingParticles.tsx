import { Float, RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function FloatingParticles() {
  const sceneRef = useRef<THREE.Group>(null!);
  const screenRef = useRef<THREE.Mesh>(null!);
  const cursorRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const elapsed = state.clock.elapsedTime;

    if (sceneRef.current) {
      sceneRef.current.rotation.y = Math.sin(elapsed * 0.18) * 0.18;
      sceneRef.current.rotation.x = -0.14 + Math.sin(elapsed * 0.22) * 0.04;
    }

    if (screenRef.current) {
      screenRef.current.position.y = Math.sin(elapsed * 0.9) * 0.04;
    }

    if (cursorRef.current) {
      cursorRef.current.scale.x = 1 + Math.sin(elapsed * 4) * 0.12;
    }
  });

  return (
    <group ref={sceneRef}>
      <ambientLight intensity={0.85} />
      <directionalLight position={[2.5, 3, 4]} intensity={2.5} color="#6ce5ff" />
      <directionalLight position={[-2, -1, 2]} intensity={1.2} color="#8b5cf6" />
      <gridHelper args={[10, 30, "#183247", "#0d1624"]} position={[0, -1.85, 0]} />

      <Float speed={1.2} rotationIntensity={0.45} floatIntensity={1}>
        <group>
          <RoundedBox args={[3.2, 2.1, 0.22]} radius={0.14} smoothness={8}>
            <meshStandardMaterial
              color="#08101c"
              metalness={0.55}
              roughness={0.2}
              emissive="#08131f"
              emissiveIntensity={0.7}
            />
          </RoundedBox>

          <RoundedBox ref={screenRef} args={[2.86, 1.6, 0.04]} radius={0.08} smoothness={8}>
            <meshStandardMaterial
              color="#091725"
              metalness={0.1}
              roughness={0.25}
              emissive="#0b2233"
              emissiveIntensity={1.4}
            />
          </RoundedBox>

          <mesh position={[-0.86, 0.45, 0.16]}>
            <boxGeometry args={[0.18, 0.18, 0.03]} />
            <meshStandardMaterial color="#6ce5ff" emissive="#6ce5ff" emissiveIntensity={1.2} />
          </mesh>
          <mesh position={[-0.58, 0.45, 0.16]}>
            <boxGeometry args={[0.18, 0.18, 0.03]} />
            <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={1.2} />
          </mesh>
          <mesh position={[-0.3, 0.45, 0.16]}>
            <boxGeometry args={[0.18, 0.18, 0.03]} />
            <meshStandardMaterial color="#2dd4bf" emissive="#2dd4bf" emissiveIntensity={1.1} />
          </mesh>

          <mesh position={[-0.92, 0.05, 0.17]}>
            <boxGeometry args={[1.7, 0.08, 0.04]} />
            <meshStandardMaterial color="#103149" emissive="#163b52" emissiveIntensity={1.5} />
          </mesh>
          <mesh position={[-0.82, -0.2, 0.17]}>
            <boxGeometry args={[1.28, 0.08, 0.04]} />
            <meshStandardMaterial color="#12263a" emissive="#1a3f5a" emissiveIntensity={1.35} />
          </mesh>
          <mesh position={[-0.56, -0.45, 0.17]}>
            <boxGeometry args={[0.82, 0.08, 0.04]} />
            <meshStandardMaterial color="#142e44" emissive="#204e6b" emissiveIntensity={1.3} />
          </mesh>

          <mesh ref={cursorRef} position={[-0.03, -0.45, 0.2]}>
            <boxGeometry args={[0.08, 0.16, 0.03]} />
            <meshStandardMaterial color="#6ce5ff" emissive="#6ce5ff" emissiveIntensity={2} />
          </mesh>
        </group>
      </Float>

      <Float speed={2.2} rotationIntensity={0.85} floatIntensity={1.2}>
        <RoundedBox position={[-2.6, 1.35, -0.2]} args={[0.95, 0.58, 0.12]} radius={0.08} smoothness={6}>
          <meshStandardMaterial color="#0d1624" emissive="#11334a" emissiveIntensity={0.65} />
        </RoundedBox>
      </Float>

      <Float speed={1.6} rotationIntensity={0.6} floatIntensity={1.1}>
        <RoundedBox position={[2.55, 0.9, 0.1]} args={[1.05, 0.68, 0.12]} radius={0.08} smoothness={6}>
          <meshStandardMaterial color="#0d1624" emissive="#1a2f45" emissiveIntensity={0.55} />
        </RoundedBox>
      </Float>

      <Float speed={1.8} rotationIntensity={0.65} floatIntensity={0.9}>
        <RoundedBox position={[1.7, -1.15, -0.1]} args={[0.78, 0.46, 0.1]} radius={0.06} smoothness={6}>
          <meshStandardMaterial color="#132033" emissive="#1e3950" emissiveIntensity={0.55} />
        </RoundedBox>
      </Float>
    </group>
  );
}
