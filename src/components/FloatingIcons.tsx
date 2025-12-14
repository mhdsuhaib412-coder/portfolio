import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, MeshDistortMaterial } from "@react-three/drei";
import { Suspense, forwardRef } from "react";
import * as THREE from "three";

interface FloatingShapeProps {
  position: [number, number, number];
  color: string;
  geometry: "sphere" | "torus" | "octahedron" | "icosahedron";
}

const FloatingShape = forwardRef<THREE.Group, FloatingShapeProps>(({ 
  position, 
  color, 
  geometry 
}, ref) => {
  const geometryComponents = {
    sphere: <sphereGeometry args={[1, 32, 32]} />,
    torus: <torusGeometry args={[1, 0.4, 16, 100]} />,
    octahedron: <octahedronGeometry args={[1]} />,
    icosahedron: <icosahedronGeometry args={[1]} />,
  };

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <group ref={ref}>
        <mesh position={position} scale={0.5}>
          {geometryComponents[geometry]}
          <MeshDistortMaterial
            color={color}
            attach="material"
            distort={0.3}
            speed={2}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
      </group>
    </Float>
  );
});

FloatingShape.displayName = "FloatingShape";

const FloatingIcons = () => {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <pointLight position={[-10, -10, -5]} color="#a855f7" intensity={0.5} />
          <pointLight position={[10, -10, 5]} color="#3b82f6" intensity={0.5} />
          
          <FloatingShape position={[-4, 2, 0]} color="#a855f7" geometry="sphere" />
          <FloatingShape position={[4, -1, -2]} color="#3b82f6" geometry="torus" />
          <FloatingShape position={[-3, -2, -1]} color="#ec4899" geometry="octahedron" />
          <FloatingShape position={[3, 2.5, -1]} color="#06b6d4" geometry="icosahedron" />
          
          <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default FloatingIcons;
