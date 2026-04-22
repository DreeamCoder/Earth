import React, { useRef } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import { TextureLoader, Mesh, DoubleSide } from "three";
import { TEXTURES } from "../lib/constants";

interface EarthProps {
  isRotating: boolean;
  isNightMode: boolean;
  showClouds: boolean;
  onEarthClick: (lat: number, lng: number) => void;
}

export default function Earth({
  isRotating,
  isNightMode,
  showClouds,
  onEarthClick,
}: EarthProps) {
  const earthRef = useRef<Mesh>(null);
  const cloudsRef = useRef<Mesh>(null);

  // Load Textures
  const [dayMap, nightMap, specularMap, normalMap, cloudsMap] = useLoader(
    TextureLoader,
    [
      TEXTURES.day,
      TEXTURES.night,
      TEXTURES.specular,
      TEXTURES.normal,
      TEXTURES.clouds,
    ],
  );

  // Use useFrame to rotate the earth
  useFrame(() => {
    if (isRotating && earthRef.current) {
      earthRef.current.rotation.y += 0.001;
    }
    if (isRotating && cloudsRef.current && showClouds) {
      cloudsRef.current.rotation.y += 0.0012; // Clouds move slightly faster
    }
  });

  const handlePointerDown = (e: any) => {
    e.stopPropagation();
    // Simplified lat/long calculation from point
    const point = e.point;
    // Normalize to radius 1 roughly for calculation, Earth radius is 2 here
    const p = point.clone().normalize();

    // Calculate lat & lon based on standard spherical coords
    const lat = 90 - (Math.acos(p.y) * 180) / Math.PI;
    const lng = ((270 + (Math.atan2(p.x, p.z) * 180) / Math.PI) % 360) - 180;

    onEarthClick(lat, lng);
  };

  return (
    <group>
      {/* Earth Sphere */}
      <mesh
        ref={earthRef}
        onPointerDown={handlePointerDown}
        castShadow
        receiveShadow
      >
        <sphereGeometry args={[2, 64, 64]} />
        <meshPhongMaterial
          map={isNightMode ? nightMap : dayMap}
          normalMap={
            isNightMode ? undefined : normalMap
          } /* Remove normal map at night for a flatter, clearer look as per the user's reference image */
          specularMap={
            isNightMode ? undefined : specularMap
          } /* Remove specular map at night so oceans stay completely black */
          shininess={isNightMode ? 0 : 15}
          color={isNightMode ? "#ffffff" : "#ffffff"}
        />
      </mesh>

      {/* Cloud Sphere (Slightly larger) */}
      {showClouds && (
        <mesh ref={cloudsRef} castShadow receiveShadow>
          <sphereGeometry args={[2.02, 64, 64]} />
          <meshPhongMaterial
            map={cloudsMap}
            transparent={true}
            opacity={
              isNightMode ? 0.05 : 0.4
            } /* Keep clouds very faint at night so they don't block city lights */
            blending={2}
            side={DoubleSide}
            depthWrite={false}
          />
        </mesh>
      )}
    </group>
  );
}
