import React from "react";
import { Player } from "../App";
import svgPaths from "./svg-axgbl7tnts";
import imgTumblr91F98C78Ec93Adb00B51640B9114949104262D0A5001 from "figma:asset/bb8abca8eeebe0f46c06eba4eeffda913e0991fe.png";
import imgImage7 from "figma:asset/ebfb825e4dbf2e1ea3ccaf73a55713e227a4667a.png";
import SmashBrosGif from "../assets/gifs/smash-bros-characters.gif";
import PlayerCard from "../components/PlayerCard";

// Import reusable components from SbHomeIPhone162
// Helper function to calculate darker and lighter shades
function adjustColorBrightness(hex, percent) {
  // Remove # if present
  hex = hex.replace("#", "");
  
  // Convert to RGB
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  
  // Adjust brightness
  const newR = Math.max(0, Math.min(255, Math.round(r * (1 + percent))));
  const newG = Math.max(0, Math.min(255, Math.round(g * (1 + percent))));
  const newB = Math.max(0, Math.min(255, Math.round(b * (1 + percent))));
  
  // Convert back to hex
  const toHex = (n) => n.toString(16).padStart(2, "0");
  return `#${toHex(newR)}${toHex(newG)}${toHex(newB)}`;
}

function Frame32467Reusable({ colorCode, playerCharacter }) {
  return (
    <div
      className="absolute box-border content-stretch flex flex-col gap-[10px] h-[31px] items-center justify-end left-[16px] px-[10px] py-[4px] top-[89px] w-[88px]"
      style={{ backgroundColor: colorCode }}
    >
      <div
        aria-hidden="true"
        className="absolute border-[#4c1c12] border-[2px_2px_0px] border-solid inset-0 pointer-events-none"
      />
      <div className="font-['Jost:Bold',_sans-serif] font-bold leading-[0] relative shrink-0 text-[16px] text-center text-white tracking-[0.32px] uppercase w-full">
        <p className="leading-[normal]">{playerCharacter || "P1"}</p>
      </div>
    </div>
  );
}

// Frame32471 component from SbHomeIPhone162
interface Frame32471Props {
  playerName: string;
  playerCharacter: string;
  colorCode: string;
  position?: number;
  isSelected?: boolean;
}

function Frame32471({ playerName, playerCharacter, colorCode, position = 0, isSelected = false }: Frame32471Props) {
  const colorCode1 = colorCode;
  const colorCode2 = adjustColorBrightness(colorCode, -0.3); // 30% darker
  const colorCode3 = adjustColorBrightness(colorCode, 0.2); // 20% lighter

  // Define positions for the four player slots
  const positions = [
    { left: "19px", top: "126px" }, // First position
    { left: "186px", top: "126px" }, // Second position
    { left: "18px", top: "279px" }, // Third position
    { left: "185px", top: "279px" }, // Fourth position
  ];

  const currentPosition = positions[position] || positions[0];
  return (
    <div
      className="absolute rounded-[2px] size-[120px]"
      style={{
        backgroundColor: colorCode1,
        left: currentPosition.left,
        top: currentPosition.top,
      }}
    >
      <div className="overflow-clip relative size-[120px]">
        <div className="absolute flex h-[175.804px] items-center justify-center left-[-44px] top-[-21px] w-[111.47px]">
          <div className="flex-none rotate-[83.142deg]">
            <div
              className="h-[92.317px] relative w-[165.972px]"
              data-name="Vector"
            >
              <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 166 93"
              >
                <path
                  d={svgPaths.p335ab500}
                  fill={`var(--fill-0, ${colorCode3})`}
                  fillOpacity="0.6"
                  id="Vector"
                />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[136.782px] items-center justify-center left-[-18px] top-[-17px] w-[108.541px]">
          <div className="flex-none rotate-[110.148deg]">
            <div
              className="h-[71.832px] relative w-[119.356px]"
              data-name="Vector"
            >
              <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 120 72"
              >
                <path
                  d={svgPaths.p6573900}
                  fill={`var(--fill-0, ${colorCode3})`}
                  fillOpacity="0.6"
                  id="Vector"
                />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[136.921px] items-center justify-center left-[12px] top-[-21px] w-[132.969px]">
          <div className="flex-none rotate-[131.629deg]">
            <div
              className="h-[71.832px] relative w-[119.356px]"
              data-name="Vector"
            >
              <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 120 72"
              >
                <path
                  d={svgPaths.p6573900}
                  fill={`var(--fill-0, ${colorCode3})`}
                  fillOpacity="0.6"
                  id="Vector"
                />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[109.213px] items-center justify-center left-[8px] top-[-21px] w-[98.36px]">
          <div className="flex-none rotate-[120.563deg]">
            <div
              className="h-[60.399px] relative w-[91.177px]"
              data-name="Vector"
            >
              <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 92 61"
              >
                <path
                  d={svgPaths.p3773e400}
                  fill={`var(--fill-0, ${colorCode3})`}
                  fillOpacity="0.6"
                  id="Vector"
                />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[121.947px] items-center justify-center left-[31px] top-[5px] w-[139.271px]">
          <div className="flex-none rotate-[149.941deg]">
            <div
              className="h-[71.832px] relative w-[119.356px]"
              data-name="Vector"
            >
              <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 120 72"
              >
                <path
                  d={svgPaths.p6573900}
                  fill={`var(--fill-0, ${colorCode3})`}
                  fillOpacity="0.6"
                  id="Vector"
                />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute flex inset-[-10%_65.83%_33.75%_-20.83%] items-center justify-center">
          <div className="flex-none h-[55.539px] rotate-[97.376deg] w-[85.069px]">
            <div className="relative size-full" data-name="Vector">
              <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 86 56"
              >
                <path
                  d={svgPaths.p1d75f880}
                  fill={`var(--fill-0, ${colorCode2})`}
                  id="Vector"
                />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute flex inset-[-38.33%_32.8%_54.24%_-5.83%] items-center justify-center">
          <div className="flex-none h-[55.539px] rotate-[116.481deg] w-[85.069px]">
            <div className="relative size-full" data-name="Vector">
              <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 86 56"
              >
                <path
                  d={svgPaths.p1d75f880}
                  fill={`var(--fill-0, ${colorCode2})`}
                  id="Vector"
                />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute flex inset-[-17.5%_-21.53%_36.41%_37.5%] items-center justify-center">
          <div className="flex-none h-[55.539px] rotate-[139.843deg] w-[85.069px]">
            <div className="relative size-full" data-name="Vector">
              <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 86 56"
              >
                <path
                  d={svgPaths.p1d75f880}
                  fill={`var(--fill-0, ${colorCode2})`}
                  id="Vector"
                />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute flex inset-[21.67%_-28.74%_13.54%_47.5%] items-center justify-center">
          <div className="flex-none h-[55.539px] rotate-[163.205deg] w-[85.069px]">
            <div className="relative size-full" data-name="Vector">
              <svg
                className="block size-full"
                fill="none"
                preserveAspectRatio="none"
                viewBox="0 0 86 56"
              >
                <path
                  d={svgPaths.p1d75f880}
                  fill={`var(--fill-0, ${colorCode2})`}
                  id="Vector"
                />
              </svg>
            </div>
          </div>
        </div>
        <Frame32467Reusable colorCode={colorCode2} playerCharacter={playerCharacter} />
      </div>
      <div
        aria-hidden="true"
        className={`absolute border-[#4c1c12] border-solid inset-[-2px] pointer-events-none rounded-[4px] ${
          isSelected ? 'border-[5px]' : 'border-2'
        }`}
      />
    </div>
  );
}

function Group6() {
  return (
    <div className="h-[404px] relative w-[886px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 886 404">
        <g id="Group 6">
          <rect fill="var(--fill-0, #2C2E2E)" height="684" id="Rectangle 2" transform="rotate(90 883 8)" width="34" x="883" y="8" />
          <rect fill="var(--fill-0, #2C2E2E)" height="37" id="Rectangle 7" transform="rotate(90 883 42)" width="331" x="883" y="42" />
          <path d={svgPaths.p1a4a9a80} fill="var(--fill-0, #2C2E2E)" id="Rectangle 4" />
          <path d={svgPaths.p20dbc800} fill="var(--fill-0, #2C2E2E)" id="Rectangle 5" />
          <rect fill="var(--fill-0, #2C2E2E)" height="684" id="Rectangle 3" transform="rotate(90 886 367)" width="34" x="886" y="367" />
          <path d={svgPaths.p510dc00} fill="var(--fill-0, #2C2E2E)" id="Vector 124" />
          <path d={svgPaths.p2291f700} fill="var(--fill-0, #2C2E2E)" id="left frame 2" />
          <path d={svgPaths.p14cc880} fill="var(--fill-0, #2C2E2E)" id="left frame 3" />
        </g>
      </svg>
    </div>
  );
}

function Frame32460() {
  return (
    <div className="relative shrink-0 size-[60px]">
      <div className="absolute inset-[-3.333%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 64 64">
          <g id="Frame 32460">
            <g filter="url(#filter0_in_19_3068)" id="Ellipse 1">
              <circle cx="32" cy="32" fill="url(#paint0_radial_19_3068)" r="30" />
              <circle cx="32" cy="32" r="31" stroke="url(#paint1_linear_19_3068)" strokeWidth="2" />
            </g>
            <g id="Pause">
              <path d={svgPaths.p3e712a00} fill="var(--fill-0, #343330)" id="Vector" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="67" id="filter0_in_19_3068" width="64" x="0" y="-3">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="-4" />
              <feGaussianBlur stdDeviation="1.5" />
              <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.55 0" />
              <feBlend in2="shape" mode="normal" result="effect1_innerShadow_19_3068" />
              <feTurbulence baseFrequency="2 2" numOctaves="3" result="noise" seed="5927" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect1_innerShadow_19_3068" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect2_noise_19_3068">
                <feMergeNode in="effect1_innerShadow_19_3068" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
            <radialGradient cx="0" cy="0" gradientTransform="translate(32 25.3333) rotate(79.9475) scale(37.2383)" gradientUnits="userSpaceOnUse" id="paint0_radial_19_3068" r="1">
              <stop stopColor="white" />
              <stop offset="1" stopColor="#A0A0A0" />
            </radialGradient>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_19_3068" x1="62" x2="2" y1="48.5843" y2="15.4157">
              <stop offset="0.0384615" stopColor="#545151" stopOpacity="0.4" />
              <stop offset="0.275418" stopColor="#E5E4E4" stopOpacity="0.04" />
              <stop offset="1" stopColor="#050404" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Frame32463() {
  return (
    <div className="relative shrink-0 size-[60px]">
      <div className="absolute inset-[-3.333%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 64 64">
          <g id="Frame 32463">
            <g filter="url(#filter0_in_3_213)" id="Ellipse 1">
              <circle cx="32" cy="32" fill="url(#paint0_radial_3_213)" r="30" />
              <circle cx="32" cy="32" r="31" stroke="url(#paint1_linear_3_213)" strokeWidth="2" />
            </g>
            <g filter="url(#filter1_d_3_213)" id="Trophy">
              <path d={svgPaths.p1b018300} fill="var(--fill-0, black)" id="Vector" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="67" id="filter0_in_3_213" width="64" x="0" y="-3">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="-4" />
              <feGaussianBlur stdDeviation="1.5" />
              <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.55 0" />
              <feBlend in2="shape" mode="normal" result="effect1_innerShadow_3_213" />
              <feTurbulence baseFrequency="2 2" numOctaves="3" result="noise" seed="5927" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect1_innerShadow_3_213" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect2_noise_3_213">
                <feMergeNode in="effect1_innerShadow_3_213" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="29.2" id="filter1_d_3_213" width="29" x="18" y="18">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="1.2" />
              <feGaussianBlur stdDeviation="0.5" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.29 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_3_213" />
              <feBlend in="SourceGraphic" in2="effect1_dropShadow_3_213" mode="normal" result="shape" />
            </filter>
            <radialGradient cx="0" cy="0" gradientTransform="translate(32 25.3333) rotate(79.9475) scale(37.2383)" gradientUnits="userSpaceOnUse" id="paint0_radial_3_213" r="1">
              <stop stopColor="white" />
              <stop offset="1" stopColor="#A0A0A0" />
            </radialGradient>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_3_213" x1="62" x2="2" y1="48.5843" y2="15.4157">
              <stop offset="0.0384615" stopColor="#545151" stopOpacity="0.4" />
              <stop offset="0.275418" stopColor="#E5E4E4" stopOpacity="0.04" />
              <stop offset="1" stopColor="#050404" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Frame32462() {
  return (
    <div className="absolute bottom-[13.5px] content-stretch flex gap-[17px] items-center translate-x-[-50%]" style={{ left: "calc(50% + 0.5px)" }}>
      <Frame32460 />
      <Frame32463 />
    </div>
  );
}

function Frame32461() {
  return (
    <div className="absolute bottom-[111.5px] left-[26.5px] size-[48px]">
      <div className="absolute inset-[-4.17%_-4.58%_-4.58%_-4.17%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 53 53">
          <g id="Frame 32460">
            <g filter="url(#filter0_ddin_3_208)" id="Ellipse 1">
              <circle cx="26" cy="26" fill="url(#paint0_radial_3_208)" r="24" />
            </g>
            <g id="Users">
              <path d={svgPaths.p2e3fc832} fill="var(--fill-0, #C4C4C4)" id="Vector" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="53.2" id="filter0_ddin_3_208" width="52.2" x="0" y="-1">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dx="-1" dy="-1" />
              <feGaussianBlur stdDeviation="0.5" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0.0117647 0 0 0 0 0.4 0 0 0 0 0.47451 0 0 0 1 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_3_208" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dx="1.2" dy="1.2" />
              <feGaussianBlur stdDeviation="0.5" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0.0190794 0 0 0 0 0.435694 0 0 0 0 0.515626 0 0 0 1 0" />
              <feBlend in2="effect1_dropShadow_3_208" mode="normal" result="effect2_dropShadow_3_208" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="-4" />
              <feGaussianBlur stdDeviation="1.5" />
              <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.55 0" />
              <feBlend in2="shape" mode="normal" result="effect3_innerShadow_3_208" />
              <feTurbulence baseFrequency="2 2" numOctaves="3" result="noise" seed="5927" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect3_innerShadow_3_208" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect4_noise_3_208">
                <feMergeNode in="effect3_innerShadow_3_208" />
                <feMergeNode in="color1" />
              </feMerge>
              <feBlend in="effect4_noise_3_208" in2="effect2_dropShadow_3_208" mode="normal" result="effect4_noise_3_208" />
            </filter>
            <radialGradient cx="0" cy="0" gradientTransform="translate(26 20.6667) rotate(79.9475) scale(29.7907)" gradientUnits="userSpaceOnUse" id="paint0_radial_3_208" r="1">
              <stop stopColor="#666666" />
              <stop offset="1" stopColor="#161515" />
            </radialGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Frame32464() {
  return (
    <div className="absolute bottom-[110.5px] left-[316.5px] size-[48px]">
      <div className="absolute inset-[-4.167%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 52 52">
          <g id="Frame 32463">
            <g filter="url(#filter0_ddin_3_203)" id="Ellipse 1">
              <circle cx="26" cy="26" fill="url(#paint0_radial_3_203)" r="24" />
            </g>
            <g id="Gear">
              <path d={svgPaths.p16b51700} fill="var(--fill-0, #C4C4C4)" id="Vector" />
            </g>
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="53" id="filter0_ddin_3_203" width="52" x="0" y="-1">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dx="-1" dy="-1" />
              <feGaussianBlur stdDeviation="0.5" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0.715838 0 0 0 0 0.0499422 0 0 0 0 0.00416186 0 0 0 1 0" />
              <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_3_203" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dx="1" dy="1" />
              <feGaussianBlur stdDeviation="0.5" />
              <feComposite in2="hardAlpha" operator="out" />
              <feColorMatrix type="matrix" values="0 0 0 0 0.715838 0 0 0 0 0.0499422 0 0 0 0 0.00416186 0 0 0 1 0" />
              <feBlend in2="effect1_dropShadow_3_203" mode="normal" result="effect2_dropShadow_3_203" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="-4" />
              <feGaussianBlur stdDeviation="1.5" />
              <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.55 0" />
              <feBlend in2="shape" mode="normal" result="effect3_innerShadow_3_203" />
              <feTurbulence baseFrequency="2 2" numOctaves="3" result="noise" seed="5927" stitchTiles="stitch" type="fractalNoise" />
              <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
              <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                <feFuncA tableValues="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect3_innerShadow_3_203" operator="in" result="noise1Clipped" />
              <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
              <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
              <feMerge result="effect4_noise_3_203">
                <feMergeNode in="effect3_innerShadow_3_203" />
                <feMergeNode in="color1" />
              </feMerge>
              <feBlend in="effect4_noise_3_203" in2="effect2_dropShadow_3_203" mode="normal" result="effect4_noise_3_203" />
            </filter>
            <radialGradient cx="0" cy="0" gradientTransform="translate(26 20.6667) rotate(79.9475) scale(29.7907)" gradientUnits="userSpaceOnUse" id="paint0_radial_3_203" r="1">
              <stop stopColor="#666666" />
              <stop offset="1" stopColor="#161515" />
            </radialGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents left-[-0.5px] top-[662.5px]">
      <div className="absolute h-[192.174px] left-[-0.5px] top-[662.5px] w-[107.031px]" data-name="left frame 1">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 108 193">
          <g filter="url(#filter0_iin_3_232)" id="left frame 1">
            <path d={svgPaths.p28000100} fill="var(--fill-0, #00BCDD)" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="196.174" id="filter0_iin_3_232" width="110.031" x="-3" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dx="-3" />
              <feGaussianBlur stdDeviation="2" />
              <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
              <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
              <feBlend in2="shape" mode="normal" result="effect1_innerShadow_3_232" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="4" />
              <feGaussianBlur stdDeviation="2" />
              <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
              <feColorMatrix type="matrix" values="0 0 0 0 0.952941 0 0 0 0 0.976471 0 0 0 0 0.988235 0 0 0 0.6 0" />
              <feBlend in2="effect1_innerShadow_3_232" mode="normal" result="effect2_innerShadow_3_232" />
              <feTurbulence baseFrequency="2 2" numOctaves="3" result="noise" seed="4669" stitchTiles="stitch" type="fractalNoise" />
              <feComponentTransfer in="noise" result="coloredNoise1">
                <feFuncR intercept="-0.5" slope="2" type="linear" />
                <feFuncG intercept="-0.5" slope="2" type="linear" />
                <feFuncB intercept="-0.5" slope="2" type="linear" />
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect2_innerShadow_3_232" operator="in" result="noise1Clipped" />
              <feComponentTransfer in="noise1Clipped" result="color1">
                <feFuncA tableValues="0 0.11" type="table" />
              </feComponentTransfer>
              <feMerge result="effect3_noise_3_232">
                <feMergeNode in="effect2_innerShadow_3_232" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
          </defs>
        </svg>
      </div>
      <div className="absolute flex h-[194.583px] items-center justify-center right-[-4.5px] top-[662.5px] w-[114px]">
        <div className="flex-none rotate-[180deg] scale-y-[-100%]">
          <div className="h-[194.583px] relative w-[114px]" data-name="right frame 1">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 114 195">
              <g filter="url(#filter0_iin_3_239)" id="right frame 1">
                <path d={svgPaths.p3f3478f0} fill="var(--fill-0, #FF5C51)" />
              </g>
              <defs>
                <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="199.583" id="filter0_iin_3_239" width="116.997" x="0.00254061" y="-1">
                  <feFlood floodOpacity="0" result="BackgroundImageFix" />
                  <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                  <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                  <feOffset dx="3" dy="-1" />
                  <feGaussianBlur stdDeviation="2" />
                  <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                  <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                  <feBlend in2="shape" mode="normal" result="effect1_innerShadow_3_239" />
                  <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                  <feOffset dy="4" />
                  <feGaussianBlur stdDeviation="2" />
                  <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                  <feColorMatrix type="matrix" values="0 0 0 0 0.952941 0 0 0 0 0.976471 0 0 0 0 0.988235 0 0 0 0.6 0" />
                  <feBlend in2="effect1_innerShadow_3_239" mode="normal" result="effect2_innerShadow_3_239" />
                  <feTurbulence baseFrequency="2 2" numOctaves="3" result="noise" seed="4669" stitchTiles="stitch" type="fractalNoise" />
                  <feComponentTransfer in="noise" result="coloredNoise1">
                    <feFuncR intercept="-0.5" slope="2" type="linear" />
                    <feFuncG intercept="-0.5" slope="2" type="linear" />
                    <feFuncB intercept="-0.5" slope="2" type="linear" />
                    <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
                  </feComponentTransfer>
                  <feComposite in="coloredNoise1" in2="effect2_innerShadow_3_239" operator="in" result="noise1Clipped" />
                  <feComponentTransfer in="noise1Clipped" result="color1">
                    <feFuncA tableValues="0 0.11" type="table" />
                  </feComponentTransfer>
                  <feMerge result="effect3_noise_3_239">
                    <feMergeNode in="effect2_innerShadow_3_239" />
                    <feMergeNode in="color1" />
                  </feMerge>
                </filter>
              </defs>
            </svg>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[109.5px] items-center justify-center left-1/2 top-[744px] translate-x-[-50%] w-[290px]">
        <div className="flex-none rotate-[270deg]">
          <div className="h-[290px] relative w-[109.5px]" data-name="Union">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 110 290">
              <g filter="url(#filter0_in_3_234)" id="Union">
                <path d={svgPaths.p2cca1500} fill="var(--fill-0, black)" />
              </g>
              <defs>
                <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="294" id="filter0_in_3_234" width="109.5" x="0" y="0">
                  <feFlood floodOpacity="0" result="BackgroundImageFix" />
                  <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
                  <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                  <feOffset dy="5" />
                  <feGaussianBlur stdDeviation="2" />
                  <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
                  <feColorMatrix type="matrix" values="0 0 0 0 0.854022 0 0 0 0 0.835844 0 0 0 0 0.835844 0 0 0 0.5 0" />
                  <feBlend in2="shape" mode="normal" result="effect1_innerShadow_3_234" />
                  <feTurbulence baseFrequency="1.25 1.25" numOctaves="3" result="noise" seed="4531" stitchTiles="stitch" type="fractalNoise" />
                  <feColorMatrix in="noise" result="alphaNoise" type="luminanceToAlpha" />
                  <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                    <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
                  </feComponentTransfer>
                  <feComposite in="coloredNoise1" in2="effect1_innerShadow_3_234" operator="in" result="noise1Clipped" />
                  <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
                  <feComposite in="color1Flood" in2="noise1Clipped" operator="in" result="color1" />
                  <feMerge result="effect2_noise_3_234">
                    <feMergeNode in="effect1_innerShadow_3_234" />
                    <feMergeNode in="color1" />
                  </feMerge>
                </filter>
              </defs>
            </svg>
          </div>
        </div>
      </div>
      <Frame32462 />
      <Frame32461 />
      <Frame32464 />
    </div>
  );
}

function Frame32467() {
  return (
    <div className="absolute bg-[#b70d01] box-border content-stretch flex flex-col gap-[10px] h-[31px] items-center justify-end left-[16px] px-[10px] py-[4px] top-[89px] w-[88px]">
      <div aria-hidden="true" className="absolute border-[#4c1c12] border-[2px_2px_0px] border-solid inset-0 pointer-events-none" />
      <div className="font-['Jost:Bold',_sans-serif] font-bold leading-[0] relative shrink-0 text-[16px] text-center text-white tracking-[0.32px] uppercase w-full">
        <p className="leading-[normal]">P1</p>
      </div>
    </div>
  );
}



function Frame32470({ playerCharacter = "Mario" }) {
  return (
    <div className="absolute bg-[#fe4639] left-[19px] rounded-[2px] size-[120px] top-[126px]">
      <div className="overflow-clip relative size-[120px]">
        <div className="absolute flex h-[175.804px] items-center justify-center left-[-44px] top-[-21px] w-[111.47px]">
          <div className="flex-none rotate-[83.142deg]">
            <div className="h-[92.317px] relative w-[165.972px]" data-name="Vector">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 166 93">
                <path d={svgPaths.p335ab500} fill="var(--fill-0, #FE7167)" fillOpacity="0.6" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[136.782px] items-center justify-center left-[-18px] top-[-17px] w-[108.541px]">
          <div className="flex-none rotate-[110.148deg]">
            <div className="h-[71.832px] relative w-[119.356px]" data-name="Vector">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 120 72">
                <path d={svgPaths.p6573900} fill="var(--fill-0, #FE7167)" fillOpacity="0.6" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[136.921px] items-center justify-center left-[12px] top-[-21px] w-[132.969px]">
          <div className="flex-none rotate-[131.629deg]">
            <div className="h-[71.832px] relative w-[119.356px]" data-name="Vector">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 120 72">
                <path d={svgPaths.p6573900} fill="var(--fill-0, #FE7167)" fillOpacity="0.6" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[109.213px] items-center justify-center left-[8px] top-[-21px] w-[98.36px]">
          <div className="flex-none rotate-[120.563deg]">
            <div className="h-[60.399px] relative w-[91.177px]" data-name="Vector">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 92 61">
                <path d={svgPaths.p3773e400} fill="var(--fill-0, #FE7167)" fillOpacity="0.6" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[121.947px] items-center justify-center left-[31px] top-[5px] w-[139.271px]">
          <div className="flex-none rotate-[149.941deg]">
            <div className="h-[71.832px] relative w-[119.356px]" data-name="Vector">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 120 72">
                <path d={svgPaths.p6573900} fill="var(--fill-0, #FE7167)" fillOpacity="0.6" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute flex inset-[-10%_65.83%_33.75%_-20.83%] items-center justify-center">
          <div className="flex-none h-[55.539px] rotate-[97.376deg] w-[85.069px]">
            <div className="relative size-full" data-name="Vector">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 86 56">
                <path d={svgPaths.p1d75f880} fill="var(--fill-0, #B70D01)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute flex inset-[-38.33%_32.8%_54.24%_-5.83%] items-center justify-center">
          <div className="flex-none h-[55.539px] rotate-[116.481deg] w-[85.069px]">
            <div className="relative size-full" data-name="Vector">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 86 56">
                <path d={svgPaths.p1d75f880} fill="var(--fill-0, #B70D01)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute flex inset-[-17.5%_-21.53%_36.41%_37.5%] items-center justify-center">
          <div className="flex-none h-[55.539px] rotate-[139.843deg] w-[85.069px]">
            <div className="relative size-full" data-name="Vector">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 86 56">
                <path d={svgPaths.p1d75f880} fill="var(--fill-0, #B70D01)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute flex inset-[21.67%_-28.74%_13.54%_47.5%] items-center justify-center">
          <div className="flex-none h-[55.539px] rotate-[163.205deg] w-[85.069px]">
            <div className="relative size-full" data-name="Vector">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 86 56">
                <path d={svgPaths.p1d75f880} fill="var(--fill-0, #B70D01)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
        <Frame32467Reusable colorCode={adjustColorBrightness("#fe4639", -0.3)} playerCharacter={playerCharacter} />
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#4c1c12] border-solid inset-[-2px] pointer-events-none rounded-[4px]" />
    </div>
  );
}


function Frame32472() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.4)] box-border content-stretch flex flex-col gap-[10px] items-center justify-end left-[16px] px-[10px] py-[4px] top-[56px] w-[88px]">
      <div className="font-['Jost:Bold',_sans-serif] font-bold h-[20px] leading-[0] relative shrink-0 text-[16px] text-center text-white tracking-[0.8px] w-full">
        <p className="leading-[normal]">Player</p>
      </div>
    </div>
  );
}

function Frame32469() {
  return (
    <div className="absolute bg-[#f3c300] left-[186px] rounded-[2px] size-[120px] top-[126px]">
      <div className="overflow-clip relative size-[120px]">
        <div className="absolute flex h-[175.804px] items-center justify-center left-[-44px] top-[-21px] w-[111.47px]">
          <div className="flex-none rotate-[83.142deg]">
            <div className="h-[92.317px] relative w-[165.972px]" data-name="Vector">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 166 93">
                <path d={svgPaths.p335ab500} fill="var(--fill-0, #F2DB7D)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[136.782px] items-center justify-center left-[-18px] top-[-17px] w-[108.541px]">
          <div className="flex-none rotate-[110.148deg]">
            <div className="h-[71.832px] relative w-[119.356px]" data-name="Vector">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 120 72">
                <path d={svgPaths.p6573900} fill="var(--fill-0, #F2DB7D)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[136.921px] items-center justify-center left-[12px] top-[-21px] w-[132.969px]">
          <div className="flex-none rotate-[131.629deg]">
            <div className="h-[71.832px] relative w-[119.356px]" data-name="Vector">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 120 72">
                <path d={svgPaths.p6573900} fill="var(--fill-0, #F2DB7D)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[109.213px] items-center justify-center left-[8px] top-[-21px] w-[98.36px]">
          <div className="flex-none rotate-[120.563deg]">
            <div className="h-[60.399px] relative w-[91.177px]" data-name="Vector">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 92 61">
                <path d={svgPaths.p3773e400} fill="var(--fill-0, #F2DB7D)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[121.947px] items-center justify-center left-[31px] top-[5px] w-[139.271px]">
          <div className="flex-none rotate-[149.941deg]">
            <div className="h-[71.832px] relative w-[119.356px]" data-name="Vector">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 120 72">
                <path d={svgPaths.p6573900} fill="var(--fill-0, #F2DB7D)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute flex inset-[-10%_65.83%_33.75%_-20.83%] items-center justify-center">
          <div className="flex-none h-[55.539px] rotate-[97.376deg] w-[85.069px]">
            <div className="relative size-full" data-name="Vector">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 86 56">
                <path d={svgPaths.p1d75f880} fill="var(--fill-0, #D0A805)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute flex inset-[-38.33%_32.8%_54.24%_-5.83%] items-center justify-center">
          <div className="flex-none h-[55.539px] rotate-[116.481deg] w-[85.069px]">
            <div className="relative size-full" data-name="Vector">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 86 56">
                <path d={svgPaths.p1d75f880} fill="var(--fill-0, #D0A805)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute flex inset-[-17.5%_-21.53%_36.41%_37.5%] items-center justify-center">
          <div className="flex-none h-[55.539px] rotate-[139.843deg] w-[85.069px]">
            <div className="relative size-full" data-name="Vector">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 86 56">
                <path d={svgPaths.p1d75f880} fill="var(--fill-0, #D0A805)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute flex inset-[21.67%_-28.74%_13.54%_47.5%] items-center justify-center">
          <div className="flex-none h-[55.539px] rotate-[163.205deg] w-[85.069px]">
            <div className="relative size-full" data-name="Vector">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 86 56">
                <path d={svgPaths.p1d75f880} fill="var(--fill-0, #D0A805)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
        <Frame32471 
          playerName="Player 1"
          playerCharacter="Mario"
          colorCode="#df0024"
          position={0}
          isSelected={false}
        />
        <Frame32472 />
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#4c1c12] border-solid inset-[-2px] pointer-events-none rounded-[4px]" />
    </div>
  );
}

function Group7({ elapsedTime = 0 }) {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };
  return (
    <div className="absolute contents top-[430px] translate-x-[-50%]" style={{ left: "calc(50% - 12px)" }}>
      <div className="absolute size-[211px] top-[430px] translate-x-[-50%]" data-name="clock outside" style={{ left: "calc(50% - 12px)" }}>
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 211 211">
          <g filter="url(#filter0_iiin_19_3172)" id="clock outside">
            <circle cx="105.5" cy="105.5" fill="url(#paint0_radial_19_3172)" r="105.5" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="215" id="filter0_iiin_19_3172" width="217" x="-3" y="-1">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dx="-3" dy="1" />
              <feGaussianBlur stdDeviation="2" />
              <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
              <feColorMatrix type="matrix" values="0 0 0 0 0.296759 0 0 0 0 0.0602109 0 0 0 0 0.0439481 0 0 0 1 0" />
              <feBlend in2="shape" mode="normal" result="effect1_innerShadow_19_3172" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dx="3" dy="-1" />
              <feGaussianBlur stdDeviation="2" />
              <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
              <feColorMatrix type="matrix" values="0 0 0 0 0.296759 0 0 0 0 0.0602109 0 0 0 0 0.0439481 0 0 0 1 0" />
              <feBlend in2="effect1_innerShadow_19_3172" mode="normal" result="effect2_innerShadow_19_3172" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset dy="4" />
              <feGaussianBlur stdDeviation="1.5" />
              <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
              <feColorMatrix type="matrix" values="0 0 0 0 0.952941 0 0 0 0 0.976471 0 0 0 0 0.988235 0 0 0 0.6 0" />
              <feBlend in2="effect2_innerShadow_19_3172" mode="normal" result="effect3_innerShadow_19_3172" />
              <feTurbulence baseFrequency="2 2" numOctaves="3" result="noise" seed="4669" stitchTiles="stitch" type="fractalNoise" />
              <feComponentTransfer in="noise" result="coloredNoise1">
                <feFuncR intercept="-0.5" slope="2" type="linear" />
                <feFuncG intercept="-0.5" slope="2" type="linear" />
                <feFuncB intercept="-0.5" slope="2" type="linear" />
                <feFuncA tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " type="discrete" />
              </feComponentTransfer>
              <feComposite in="coloredNoise1" in2="effect3_innerShadow_19_3172" operator="in" result="noise1Clipped" />
              <feComponentTransfer in="noise1Clipped" result="color1">
                <feFuncA tableValues="0 0.11" type="table" />
              </feComponentTransfer>
              <feMerge result="effect4_noise_19_3172">
                <feMergeNode in="effect3_innerShadow_19_3172" />
                <feMergeNode in="color1" />
              </feMerge>
            </filter>
            <radialGradient cx="0" cy="0" gradientTransform="translate(98 110.5) rotate(-11.168) scale(118.749)" gradientUnits="userSpaceOnUse" id="paint0_radial_19_3172" r="1">
              <stop stopColor="#F2888D" />
              <stop offset="1" stopColor="#AC0B14" />
            </radialGradient>
          </defs>
        </svg>
      </div>
      <div className="absolute left-[79px] size-[162px] top-[457px]" data-name="click inside">
        <div className="absolute inset-[-2.47%_-1.85%_-2.47%_-1.23%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 167 170">
            <g filter="url(#filter0_dd_19_3170)" id="click inside">
              <circle cx="83" cy="85" fill="var(--fill-0, black)" r="81" />
            </g>
            <defs>
              <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="170" id="filter0_dd_19_3170" width="167" x="0" y="0">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dx="2" dy="3" />
                <feGaussianBlur stdDeviation="0.5" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow_19_3170" />
                <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                <feOffset dx="-1" dy="-3" />
                <feGaussianBlur stdDeviation="0.5" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                <feBlend in2="effect1_dropShadow_19_3170" mode="normal" result="effect2_dropShadow_19_3170" />
                <feBlend in="SourceGraphic" in2="effect2_dropShadow_19_3170" mode="normal" result="shape" />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <div className="absolute h-[37px] left-[139px] top-[487px] w-[42px]" data-name="smash-bros-gif">
        <img 
          src={SmashBrosGif} 
          alt="Smash Bros Characters" 
          className="w-full h-full object-cover rounded"
        />
      </div>
      <div className="absolute font-['Jost:Bold',_sans-serif] font-bold leading-[0] text-[35px] text-center text-nowrap text-white top-[519px] tracking-[0.7px] translate-x-[-50%] uppercase" style={{ left: "calc(50% - 12.5px)" }}>
        <p className="leading-[normal] whitespace-pre">{formatTime(elapsedTime)}</p>
      </div>
    </div>
  );
}

function Frame32466({ players = [], elapsedTime = 0 }: { players?: Player[], elapsedTime?: number }) {
  // Define different colors for each player slot
  const playerColors = [
    "#df0024",
    "#f3c300", 
    "#16d8ca",
    "#2E6DB4",
  ];

  return (
    <div className="absolute bg-[#bdf1ff] h-[611px] left-1/2 overflow-clip rounded-[10px] top-[33px] translate-x-[-50%] w-[345px]">
      <div className="absolute bg-center bg-cover bg-no-repeat h-[290px] left-1/2 opacity-30 top-[140px] translate-x-[-50%] w-[387px]" data-name="image 7" style={{ backgroundImage: `url('${imgImage7}')` }} />
      <div className="absolute font-['Jost:Bold_Italic',_sans-serif] font-bold italic leading-[0] left-[55px] text-[16px] text-black text-center text-nowrap top-[95px] tracking-[0.32px] translate-x-[-50%] uppercase">
        <p className="leading-[normal] whitespace-pre">PLAYERS</p>
      </div>
      
      {/* Dynamic player components - show up to 4 players */}
      {players.slice(0, 4).map((player, index) => {
        const positions = [
          { left: "19px", top: "126px" }, // First position
          { left: "186px", top: "126px" }, // Second position
          { left: "18px", top: "279px" }, // Third position
          { left: "185px", top: "279px" }, // Fourth position
        ];
        const position = positions[index] || positions[0];
        
        return (
          <div key={player.id}>
            <PlayerCard
              playerName={player.name}
              playerCharacter={player.character}
              colorCode={playerColors[index]}
              position={position}
              isSelected={false} // In live session, all players are "selected"
              size="medium"
            />
          </div>
        );
      })}
      
      <Group7 elapsedTime={elapsedTime} />
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute contents left-1/2 top-[32.5px] translate-x-[-50%]">
      <div className="absolute h-[60px] left-1/2 top-[32.5px] translate-x-[-50%] w-[200px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 200 60">
          <g filter="url(#filter0_i_3_201)" id="Rectangle 6">
            <path d="M0 0H200L187 60H12.5L0 0Z" fill="var(--fill-0, #1D1F1F)" />
          </g>
          <defs>
            <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="60" id="filter0_i_3_201" width="200" x="0" y="0">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" mode="normal" result="shape" />
              <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
              <feOffset />
              <feGaussianBlur stdDeviation="2" />
              <feComposite in2="hardAlpha" k2="-1" k3="1" operator="arithmetic" />
              <feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.65 0" />
              <feBlend in2="shape" mode="normal" result="effect1_innerShadow_3_201" />
            </filter>
          </defs>
        </svg>
      </div>
      <div className="absolute bg-clip-text bg-gradient-to-b font-['Pixelify_Sans:Bold',_sans-serif] font-bold from-[#df0024] leading-[0] text-[0px] text-center text-nowrap to-[#f3c300] top-[48.5px] tracking-[0.48px] translate-x-[-50%] uppercase" style={{ WebkitTextFillColor: "transparent", left: "calc(50% + 0.5px)" }}>
        <p className="leading-[normal] text-[24px] whitespace-pre">
          <span>{`PLAYERS: `}</span>
          <span className="bg-clip-text bg-gradient-to-b font-['Pixelify_Sans:Bold',_sans-serif] font-bold from-[#df0024] to-[#f3c300]" style={{ WebkitTextFillColor: "transparent" }}>
            2
          </span>
        </p>
      </div>
    </div>
  );
}

export default function SbHomeIPhone164({ players = [], elapsedTime = 0, onPlayersClick }: { players?: Player[], elapsedTime?: number, onPlayersClick?: () => void }) {
  return (
    <div className="bg-black relative size-full" data-name="SB-Home-iPhone 16 - 4">
      <div className="absolute flex h-[886px] items-center justify-center left-[-7.5px] top-[-3.5px] w-[404px]">
        <div className="flex-none rotate-[270deg]">
          <Group6 />
        </div>
      </div>
      <Group5 />
      <Frame32466 players={players} elapsedTime={elapsedTime} />
      <div className="absolute bg-clip-text bg-gradient-to-b font-['Pixelify_Sans:Bold',_sans-serif] font-bold from-[#df0024] leading-[normal] text-[28px] text-center text-nowrap to-[#f3c300] top-[670.5px] tracking-[0.56px] translate-x-[-50%] uppercase whitespace-pre" style={{ WebkitTextFillColor: "transparent", left: "calc(50% - 1.5px)" }}>
        <p className="mb-0">LIVE</p>
        <p className="font-['Pixelify_Sans:Bold',_sans-serif] font-bold">SESSION</p>
      </div>
      
      {/* Clickable Players Count */}
      <div 
        className="absolute bg-clip-text bg-gradient-to-b font-['Pixelify_Sans:Bold',_sans-serif] font-bold from-[#df0024] leading-[0] text-[0px] text-center text-nowrap to-[#f3c300] top-[48.5px] tracking-[0.48px] translate-x-[-50%] uppercase cursor-pointer hover:opacity-80 transition-opacity" 
        style={{ WebkitTextFillColor: "transparent", left: "calc(50% + 0.5px)" }}
        onClick={onPlayersClick}
      >
        <p className="leading-[normal] text-[24px] whitespace-pre">
          <span>{`PLAYERS: `}</span>
          <span className="bg-clip-text bg-gradient-to-b font-['Pixelify_Sans:Bold',_sans-serif] font-bold from-[#df0024] to-[#f3c300]" style={{ WebkitTextFillColor: "transparent" }}>
            {players.length}
          </span>
        </p>
      </div>
    </div>
  );
}