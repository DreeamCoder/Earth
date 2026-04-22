import React, { useState, useRef } from "react";
import EarthScene from "./components/EarthScene";
import OverlayUI from "./components/OverlayUI";

export default function App() {
  const [isRotating, setIsRotating] = useState(true);
  const [isNightMode, setIsNightMode] = useState(false);
  const [showClouds, setShowClouds] = useState(true);
  const controlsRef = useRef<any>(null);

  const resetCamera = () => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  };

  return (
    <div className="w-full h-screen bg-black overflow-hidden font-sans text-white relative">
      <div className="absolute top-6 left-6 z-10 pointer-events-none">
        <div className="px-4 py-2 bg-black/40 border border-white/10 backdrop-blur-md rounded-full shadow-lg inline-block">
          <h1 className="text-xs font-mono font-bold tracking-[0.3em] text-white/90 uppercase">
            Earth
          </h1>
        </div>
      </div>

      <OverlayUI
        isRotating={isRotating}
        setIsRotating={setIsRotating}
        isNightMode={isNightMode}
        setIsNightMode={setIsNightMode}
        showClouds={showClouds}
        setShowClouds={setShowClouds}
        resetCamera={resetCamera}
      />

      <EarthScene
        isRotating={isRotating}
        isNightMode={isNightMode}
        showClouds={showClouds}
        controlsRef={controlsRef}
      />
    </div>
  );
}
