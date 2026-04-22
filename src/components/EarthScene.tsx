import React, { Suspense, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars, Html, useProgress } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import EarthGlobe from "./EarthGlobe";

interface EarthSceneProps {
  isRotating: boolean;
  isNightMode: boolean;
  showClouds: boolean;
  controlsRef: any;
}

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center justify-center bg-black/80 p-6 rounded-2xl border border-white/10 backdrop-blur-md">
        <div className="w-16 h-16 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mb-4"></div>
        <p className="text-white text-sm font-mono tracking-wider">
          LOADING ASSETS... {Math.round(progress)}%
        </p>
      </div>
    </Html>
  );
}

export default function EarthScene({
  isRotating,
  isNightMode,
  showClouds,
  controlsRef,
}: EarthSceneProps) {
  const [clickedCoord, setClickedCoord] = useState<{
    lat: number;
    lng: number;
  } | null>(null);

  const handleEarthClick = (lat: number, lng: number) => {
    setClickedCoord({ lat, lng });
    // Auto-clear the coordinate after 3 seconds
    setTimeout(() => setClickedCoord(null), 3000);
  };

  return (
    <div className="w-full h-full relative">
      {clickedCoord && (
        <div className="absolute top-6 right-6 z-10 bg-black/40 border border-white/10 backdrop-blur-md text-white px-3 py-1.5 rounded-full shadow-lg pointer-events-none transform transition-all animate-in fade-in slide-in-from-top-4 flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></div>
          <span className="text-[10px] text-gray-400 uppercase tracking-widest font-semibold border-r border-white/20 pr-2">
            Target
          </span>
          <p className="font-mono text-xs text-white/90">
            {Math.abs(clickedCoord.lat).toFixed(2)}°
            {clickedCoord.lat >= 0 ? "N" : "S"}{" "}
            {Math.abs(clickedCoord.lng).toFixed(2)}°
            {clickedCoord.lng >= 0 ? "E" : "W"}
          </p>
        </div>
      )}

      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ antialias: true, alpha: false }}
        dpr={[1, 2]} // Optimize performance for retina displays
      >
        <color attach="background" args={["#000005"]} />

        {/* Lights */}
        {/* Strong ambient light ensures the globe is evenly lit from all angles without dark sides */}
        <ambientLight intensity={isNightMode ? 2.0 : 2.5} />

        {/* Sun light - Directional lights provide the specular highlight/shininess, placed on opposite sides */}
        {/* In night mode, directional lights are not needed since we want an even flat look of the glowing cities map */}
        {!isNightMode && (
          <>
            <directionalLight
              position={[10, 5, 10]}
              intensity={1.5}
              color={"#ffffff"}
            />
            <directionalLight
              position={[-10, 5, -10]}
              intensity={1.5}
              color={"#ffffff"}
            />
          </>
        )}

        {/* Stars Background */}
        <Stars
          radius={300}
          depth={60}
          count={5000}
          factor={7}
          saturation={0}
          fade={true}
          speed={isRotating ? 1 : 0}
        />

        <Suspense fallback={<Loader />}>
          <EarthGlobe
            isRotating={isRotating}
            isNightMode={isNightMode}
            showClouds={showClouds}
            onEarthClick={handleEarthClick}
          />
        </Suspense>

        {/* Controls */}
        <OrbitControls
          ref={controlsRef}
          enablePan={false}
          enableZoom={true}
          enableRotate={true}
          zoomSpeed={0.6}
          rotateSpeed={0.5}
          minDistance={2.5}
          maxDistance={10}
          enableDamping={true}
          dampingFactor={0.05}
          // Prevent user from looking "upside down" completely, to keep north up roughly
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI - Math.PI / 4}
        />

        {/* Post-Processing Effects (Bloom makes the bright city lights dense and glowing) */}
        <EffectComposer>
          <Bloom
            luminanceThreshold={isNightMode ? 0.3 : 0.8}
            luminanceSmoothing={0.9}
            intensity={isNightMode ? 2.5 : 0.2}
            mipmapBlur
          />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
