import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import FloatingCube from "./FloatingCube";

export default function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 6] }}>
      <ambientLight intensity={3} />
      <directionalLight position={[2, 2, 2]} />

      <FloatingCube />

      <OrbitControls enableZoom={false} />
    </Canvas>
  );
}