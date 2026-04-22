import React from "react";
import { RefreshCw, Cloud, Moon, Sun, RotateCcw } from "lucide-react";

interface OverlayUIProps {
  isRotating: boolean;
  setIsRotating: (val: boolean) => void;
  isNightMode: boolean;
  setIsNightMode: (val: boolean) => void;
  showClouds: boolean;
  setShowClouds: (val: boolean) => void;
  resetCamera: () => void;
}

export default function OverlayUI({
  isRotating,
  setIsRotating,
  isNightMode,
  setIsNightMode,
  showClouds,
  setShowClouds,
  resetCamera,
}: OverlayUIProps) {
  return (
    <div className="absolute z-10 bottom-6 right-6 flex gap-2 p-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 shadow-xl transition-all">
      <button
        onClick={() => setIsNightMode(!isNightMode)}
        className={`flex flex-col items-center justify-center p-2 rounded-full transition-colors hover:bg-white/20 text-white ${isNightMode ? "bg-white/20" : ""}`}
        title="Toggle Day/Night"
      >
        {isNightMode ? <Moon size={18} /> : <Sun size={18} />}
      </button>

      <button
        onClick={() => setShowClouds(!showClouds)}
        className={`flex flex-col items-center justify-center p-2 rounded-full transition-colors hover:bg-white/20 text-white ${showClouds ? "bg-white/20 text-blue-200" : "text-gray-400"}`}
        title="Toggle Clouds"
      >
        <Cloud size={18} />
      </button>

      <button
        onClick={() => setIsRotating(!isRotating)}
        className={`flex flex-col items-center justify-center p-2 rounded-full transition-colors hover:bg-white/20 text-white ${isRotating ? "bg-white/20 text-green-200" : "text-gray-400"}`}
        title="Toggle Rotation"
      >
        <RefreshCw
          size={18}
          className={isRotating ? "animate-spin-slow" : ""}
        />
      </button>

      <div className="w-px h-5 bg-white/20 self-center mx-1" />

      <button
        onClick={resetCamera}
        className="flex flex-col items-center justify-center p-2 rounded-full transition-colors hover:bg-white/20 text-white"
        title="Reset Camera"
      >
        <RotateCcw size={18} />
      </button>
    </div>
  );
}
