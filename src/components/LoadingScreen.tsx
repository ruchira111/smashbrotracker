import React from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import Scene1Gif from "../assets/gifs/Scene-1.gif";

export default function LoadingScreen() {
  return (
    <div className="h-screen w-screen bg-black flex items-center justify-center overflow-hidden">
      <img
        src={Scene1Gif} 
        alt="Smash Bros Characters Loading"
        className="w-full h-full object-contain bg-black"
      />
    </div>
  );
}