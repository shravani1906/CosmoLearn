import { Canvas, useLoader } from "@react-three/fiber";
import { OrbitControls, Stars } from "@react-three/drei";
import { Suspense } from "react";
import * as THREE from "three";

function Planet({ texture }) {
  const map = useLoader(THREE.TextureLoader, texture);

  map.colorSpace = THREE.SRGBColorSpace;

  return (
    <mesh rotation={[0, 0, 0]}>
      <sphereGeometry args={[2, 64, 64]} />

      <meshStandardMaterial map={map} metalness={0} roughness={1} />
    </mesh>
  );
}

function Space3D({ selected }) {
  if (!selected) return null;

  const texturePath = `/textures/${selected.name.toLowerCase()}.jpg`;

  return (
    <div
      className="planet-3d-container"
      style={{ width: "100%", height: "500px" }}
    >
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
        {/* Lighting */}
        <ambientLight intensity={1.2} />

        <directionalLight position={[5, 5, 5]} intensity={2} />

        <pointLight position={[-10, -10, -10]} intensity={1} />

        {/* Stars */}
        <Stars
          radius={300}
          depth={60}
          count={12000}
          factor={7}
          saturation={0}
          fade
        />

        {/* Planet */}
        <Suspense fallback={null}>
          <Planet texture={texturePath} />
        </Suspense>

        {/* Controls */}
        <OrbitControls enableZoom={true} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
}

export default Space3D;
