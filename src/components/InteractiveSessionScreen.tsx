import React from "react";
import { Player } from "../App";
import SbHomeIPhone162 from "../imports/SbHomeIPhone162";

interface InteractiveSessionScreenProps {
  players: Player[];
  selectedPlayers: Player[];
  onPlayerToggle: (player: Player) => void;
  onClose: () => void;
  onStart: () => void;
}

export default function InteractiveSessionScreen({ 
  players, 
  selectedPlayers, 
  onPlayerToggle, 
  onClose, 
  onStart 
}: InteractiveSessionScreenProps) {
  return (
    <div className="absolute inset-0">
      {/* Base Figma Design */}
      <SbHomeIPhone162 players={players} selectedPlayers={selectedPlayers} onPlayerToggle={onPlayerToggle}/>
      
      {/* Player Selection Overlays */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Player Cards Overlays */}
        {players.slice(0, 4).map((player, index) => {
          const positions = [
            { top: '159px', left: '35px' }, // P1 position (adjusted to center better)
            { top: '159px', left: '202px' }, // P2 position  
            { top: '312px', left: '34px' }, // P3 position
            { top: '312px', left: '201px' }, // P4 position
          ];
          
          // Define clickable overlay positions to match Frame32471 positions
          const clickablePositions = [
            { top: '126px', left: '19px' }, // P1 clickable position
            { top: '126px', left: '186px' }, // P2 clickable position
            { top: '279px', left: '18px' }, // P3 clickable position  
            { top: '279px', left: '185px' }, // P4 clickable position
          ];
          
          const position = positions[index];
          const clickablePosition = clickablePositions[index];
          if (!position || !clickablePosition) return null;
          
          const isSelected = selectedPlayers.some(p => p.id === player.id);
          
          return (
            <div key={player.id}>
              {/* Clickable overlay */}
              <button
                onClick={() => onPlayerToggle(player)}
                className="absolute pointer-events-auto bg-transparent border-transparent rounded transition-all duration-200 hover:opacity-80"
                style={{
                  top: clickablePosition.top,
                  left: clickablePosition.left,
                  width: '120px',
                  height: '120px',
                  borderRadius: '2px'
                }}
                aria-label={`Select ${player.name}`}
              />
              
            </div>
          );
        })}

        {/* Close Button Overlay */}
        <button
          onClick={onClose}
          className="absolute pointer-events-auto bg-transparent border-none outline-none cursor-pointer hover:scale-105 transition-transform"
          style={{
            top: '559px',
            left: '1px',
            width: '140px',
            height: '52px'
          }}
          aria-label="Close"
        />

        {/* Start Button Overlay */}
        <button
          onClick={onStart}
          disabled={selectedPlayers.length < 2}
          className="absolute pointer-events-auto bg-transparent border-none outline-none cursor-pointer hover:scale-105 transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            top: '559px',
            left: '207px',
            width: '140px',
            height: '52px'
          }}
          aria-label="Start Session"
        />
      </div>

    </div>
  );
}