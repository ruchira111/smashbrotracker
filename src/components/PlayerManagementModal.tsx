import React, { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Player } from "../App";

// Import character images
import donkeyKongImg from "../assets/characters/donkey kong.png";
import ganondorfImg from "../assets/characters/Ganondorf.png";
import kingKRoolImg from "../assets/characters/King K Rool.png";
import pyraMythraImg from "../assets/characters/pyra mythra.png";
import sephirothImg from "../assets/characters/sephiroth.png";

interface PlayerManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
  players: Player[];
  onAddPlayer: (name: string, character: string) => void;
  onDeletePlayer: (playerId: string) => void;
}

const smashCharacters = [
  { name: "Pyra/Mythra", image: pyraMythraImg },
  { name: "King K Rool", image: kingKRoolImg },
  { name: "Sephiroth", image: sephirothImg },
  { name: "Ganondorf", image: ganondorfImg },
  { name: "Donkey Kong", image: donkeyKongImg }
];

export default function PlayerManagementModal({ isOpen, onClose, players, onAddPlayer, onDeletePlayer }: PlayerManagementModalProps) {
  const [playerName, setPlayerName] = useState("");
  const [selectedCharacter, setSelectedCharacter] = useState("");
  const [view, setView] = useState<'list' | 'add'>('list');

  const handleAddPlayer = () => {
    if (playerName.trim() && selectedCharacter) {
      onAddPlayer(playerName.trim(), selectedCharacter);
      setPlayerName("");
      setSelectedCharacter("");
      setView('list');
    }
  };

  const handleDeletePlayer = (playerId: string) => {
    if (window.confirm('Are you sure you want to delete this player? This action cannot be undone.')) {
      onDeletePlayer(playerId);
    }
  };

  const handleClose = () => {
    setPlayerName("");
    setSelectedCharacter("");
    setView('list');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="bg-black border-4 border-cyan-400 text-white max-w-md mx-auto font-mono h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="text-cyan-400 text-xl text-center font-bold">
            PLAYER ROSTER
          </DialogTitle>
          <DialogDescription className="text-gray-400 text-center">
            Manage your fighters and view their battle statistics
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 flex flex-col space-y-4 overflow-hidden">
          {view === 'list' && (
            <>
              <div className="flex-1 space-y-2 overflow-y-auto min-h-0">
                {players.length === 0 ? (
                  <div className="text-center text-gray-400 py-8">
                    <p>No players added yet</p>
                    <p className="text-sm">Add your first fighter!</p>
                  </div>
                ) : (
                  players.map(player => (
                    <div key={player.id} className="bg-gray-900 p-4 rounded border-2 border-gray-600">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <p className="font-bold text-white">{player.name}</p>
                          <p className="text-cyan-400 text-sm">{player.character}</p>
                        </div>
                        <div className="text-right text-sm mr-2">
                          <p className="text-green-400">W: {player.wins}</p>
                          <p className="text-red-400">L: {player.losses}</p>
                          <p className="text-gray-400">Total: {player.totalGames}</p>
                        </div>
                        <Button
                          onClick={() => handleDeletePlayer(player.id)}
                          variant="outline"
                          size="sm"
                          className="border-red-500 text-red-400 hover:bg-red-500 hover:text-white transition-all"
                        >
                          ✕
                        </Button>
                      </div>
                      {player.totalGames > 0 && (
                        <div className="mt-2 bg-gray-800 rounded h-2 overflow-hidden">
                          <div 
                            className="bg-gradient-to-r from-green-500 to-green-400 h-full"
                            style={{ width: `${(player.wins / player.totalGames) * 100}%` }}
                          />
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>

              <div className="flex gap-2 flex-shrink-0">
                <Button 
                  onClick={handleClose}
                  variant="outline"
                  className="flex-1 border-gray-600 text-blue-400 hover:bg-gray-800 hover:text-blue-300"
                >
                  CLOSE
                </Button>
                <Button 
                  onClick={() => setView('add')}
                  className="flex-1 bg-gradient-to-r from-cyan-600 to-blue-400 hover:from-cyan-700 hover:to-blue-500 text-white font-bold"
                >
                  ADD FIGHTER
                </Button>
              </div>
            </>
          )}

          {view === 'add' && (
            <>
              <div className="flex-1 space-y-4 overflow-y-auto min-h-0">
                <div>
                  <Label htmlFor="playerName" className="text-cyan-400 font-bold">
                    PLAYER NAME
                  </Label>
                  <Input
                    id="playerName"
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    placeholder="Enter player name..."
                    className="bg-gray-900 border-gray-600 text-white placeholder-gray-400 focus:border-cyan-400"
                  />
                </div>

                <div>
                  <Label className="text-cyan-400 font-bold">SELECT CHARACTER</Label>
                  <div className="grid grid-cols-2 gap-4 mt-4">
                    {smashCharacters.map(character => (
                      <div
                        key={character.name}
                        className="relative cursor-pointer transition-all transform hover:scale-105"
                        onClick={() => setSelectedCharacter(character.name)}
                      >
                        {/* Character Card */}
                        <div className={`bg-white rounded-lg overflow-hidden border-2 shadow-lg transition-all ${
                          selectedCharacter === character.name
                            ? 'border-cyan-400'
                            : 'border-[#4c1c12]'
                        }`}>
                          {/* Character Image */}
                          <div className="h-32 bg-gray-100 flex items-center justify-center">
                            <img
                              src={character.image}
                              alt={character.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          {/* Character Name */}
                          <div className="bg-white p-3">
                            <p className="text-white font-bold text-sm text-center uppercase tracking-wide">
                              {character.name}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-2 flex-shrink-0">
                <Button 
                  onClick={() => setView('list')}
                  variant="outline"
                  className="flex-1 border-gray-600 text-blue-400 hover:bg-gray-800 hover:text-blue-300"
                >
                  BACK
                </Button>
                <Button 
                  onClick={handleAddPlayer}
                  disabled={!playerName.trim() || !selectedCharacter}
                  className="flex-1 bg-gradient-to-r from-green-600 to-cyan-400 hover:from-green-700 hover:to-cyan-500 text-white font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  ADD FIGHTER
                </Button>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}