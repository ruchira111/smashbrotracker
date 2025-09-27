import React from "react";

interface PlayerCardProps {
  playerName: string;
  playerCharacter: string;
  colorCode: string;
  position?: { left: string; top: string };
  isSelected?: boolean;
  onClick?: () => void;
  size?: "small" | "medium" | "large";
}

// Helper function to calculate darker and lighter shades
function adjustColorBrightness(hex: string, percent: number): string {
  // Remove # if present
  const cleanHex = hex.replace("#", "");
  
  // Parse RGB values
  const r = parseInt(cleanHex.substr(0, 2), 16);
  const g = parseInt(cleanHex.substr(2, 2), 16);
  const b = parseInt(cleanHex.substr(4, 2), 16);
  
  // Adjust brightness
  const newR = Math.max(0, Math.min(255, Math.round(r + (r * percent))));
  const newG = Math.max(0, Math.min(255, Math.round(g + (g * percent))));
  const newB = Math.max(0, Math.min(255, Math.round(b + (b * percent))));
  
  // Convert back to hex
  const toHex = (n: number) => n.toString(16).padStart(2, "0");
  return `#${toHex(newR)}${toHex(newG)}${toHex(newB)}`;
}

export default function PlayerCard({ 
  playerName, 
  playerCharacter, 
  colorCode, 
  position = { left: "0px", top: "0px" },
  isSelected = false,
  onClick,
  size = "medium"
}: PlayerCardProps) {
  const colorCode1 = colorCode;
  const colorCode2 = adjustColorBrightness(colorCode, -0.3); // 30% darker
  const colorCode3 = adjustColorBrightness(colorCode, 0.2); // 20% lighter

  const sizeClasses = {
    small: "size-[80px]",
    medium: "size-[120px]",
    large: "size-[160px]"
  };

  const textSizeClasses = {
    small: "text-[10px]",
    medium: "text-[12px]",
    large: "text-[14px]"
  };

  const frameSizeClasses = {
    small: "h-[20px] w-[60px] text-[10px]",
    medium: "h-[31px] w-[88px] text-[16px]",
    large: "h-[40px] w-[120px] text-[20px]"
  };

  return (
    <div
      className={`absolute rounded-[2px] ${sizeClasses[size]} ${onClick ? 'cursor-pointer' : ''}`}
      style={{
        backgroundColor: colorCode1,
        left: position.left,
        top: position.top,
      }}
      onClick={onClick}
    >
      <div className={`overflow-clip relative ${sizeClasses[size]}`}>
        {/* Background decorative elements */}
        <div className="absolute flex h-[175.804px] items-center justify-center left-[-44px] top-[-21px] w-[111.47px]">
          <div className="flex-none rotate-[83.142deg]">
            <div className="h-[92.317px] relative w-[165.972px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 166 93">
                <path
                  d="M0 0h166v93H0z"
                  fill={colorCode3}
                  fillOpacity="0.6"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Player Name Frame */}
        <div
          className={`absolute box-border content-stretch flex flex-col gap-[10px] ${frameSizeClasses[size]} items-center justify-end left-[16px] px-[10px] py-[4px] top-[89px]`}
          style={{ backgroundColor: colorCode2 }}
        >
          <div
            aria-hidden="true"
            className="absolute border-[#4c1c12] border-[2px_2px_0px] border-solid inset-0 pointer-events-none"
          />
          <div className="font-['Jost:Bold',_sans-serif] font-bold leading-[0] relative shrink-0 text-center text-white tracking-[0.32px] uppercase w-full">
            <p className="leading-[normal]">{playerName || "Player"}</p>
          </div>
        </div>

        {/* Border */}
        <div
          aria-hidden="true"
          className={`absolute border-[#4c1c12] border-solid inset-[-2px] pointer-events-none rounded-[4px] ${
            isSelected ? 'border-[#4c1c12] border-[5px]' : 'border-2'
          }`}
        />

        {/* Player Character Name - Top Center */}
        <div className="absolute top-[4px] left-1/2 transform -translate-x-1/2 w-full px-2">
          <div className={`font-['Jost:Bold',_sans-serif] font-bold ${textSizeClasses[size]} text-center text-white tracking-[0.24px] uppercase leading-tight`}>
            <p className="leading-[normal] break-words">{playerCharacter}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
