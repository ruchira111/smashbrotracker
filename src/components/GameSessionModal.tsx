import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Checkbox } from "./ui/checkbox";
import { Player } from "../App";

interface GameSessionModalProps {
  isOpen: boolean;
  onClose: () => void;
  players: Player[];
  onStartSession: (selectedPlayers: Player[]) => void;
}

export default function GameSessionModal({ isOpen, onClose, players, onStartSession }: GameSessionModalProps) {
  const [selectedPlayers, setSelectedPlayers] = useState<Player[]>([]);
  const [step, setStep] = useState<'date' | 'players' | 'confirm'>('date');
  const [sessionDate] = useState(new Date().toLocaleDateString());

  const handlePlayerToggle = (player: Player) => {
    setSelectedPlayers(prev => {
      const isSelected = prev.some(p => p.id === player.id);
      if (isSelected) {
        return prev.filter(p => p.id !== player.id);
      } else {
        return [...prev, player];
      }
    });
  };

  const handleStartSession = () => {
    if (selectedPlayers.length >= 2) {
      onStartSession(selectedPlayers);
      resetModal();
    }
  };

  const resetModal = () => {
    setSelectedPlayers([]);
    setStep('date');
  };

  const handleClose = () => {
    resetModal();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="bg-black border-4 border-yellow-400 text-white max-w-sm mx-auto font-mono">
        <DialogHeader>
          <DialogTitle className="text-yellow-400 text-xl text-center font-bold">
            START SESSION
          </DialogTitle>
          <DialogDescription className="text-gray-400 text-center">
            Configure and start a new battle session
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {step === 'date' && (
            <div className="text-center space-y-4">
              <div className="bg-gray-900 p-4 rounded border-2 border-gray-600">
                <p className="text-gray-300 text-sm mb-2">SESSION DATE</p>
                <p className="text-yellow-400 text-lg font-bold">{sessionDate}</p>
              </div>
              <Button 
                onClick={() => setStep('players')}
                className="w-full bg-gradient-to-r from-red-600 to-yellow-400 hover:from-red-700 hover:to-yellow-500 text-white font-bold py-3 rounded-lg border-2 border-yellow-600"
              >
                CONTINUE
              </Button>
            </div>
          )}

          {step === 'players' && (
            <div className="space-y-4">
              <div className="text-center">
                <p className="text-yellow-400 font-bold mb-4">SELECT PLAYERS</p>
                <p className="text-gray-300 text-sm mb-4">Choose 2 or more players</p>
              </div>
              
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {players.map(player => (
                  <div 
                    key={player.id}
                    className={`flex items-center space-x-3 p-3 rounded border-2 cursor-pointer transition-all ${
                      selectedPlayers.some(p => p.id === player.id)
                        ? 'border-yellow-400 bg-yellow-400/20'
                        : 'border-gray-600 bg-gray-900'
                    }`}
                    onClick={() => handlePlayerToggle(player)}
                  >
                    <Checkbox
                      checked={selectedPlayers.some(p => p.id === player.id)}
                      onChange={() => handlePlayerToggle(player)}
                      className="border-yellow-400 data-[state=checked]:bg-yellow-400 data-[state=checked]:border-yellow-400"
                    />
                    <div className="flex-1">
                      <p className="font-bold text-white">{player.name}</p>
                      <p className="text-sm text-gray-400">{player.character}</p>
                      <p className="text-xs text-gray-500">W: {player.wins} | L: {player.losses}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <Button 
                  onClick={() => setStep('date')}
                  variant="outline"
                  className="flex-1 border-gray-600 text-white hover:bg-gray-800"
                >
                  BACK
                </Button>
                <Button 
                  onClick={() => setStep('confirm')}
                  disabled={selectedPlayers.length < 2}
                  className="flex-1 bg-gradient-to-r from-red-600 to-yellow-400 hover:from-red-700 hover:to-yellow-500 text-white font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  NEXT
                </Button>
              </div>
            </div>
          )}

          {step === 'confirm' && (
            <div className="space-y-4">
              <div className="text-center">
                <p className="text-yellow-400 font-bold mb-4">CONFIRM SESSION</p>
              </div>
              
              <div className="bg-gray-900 p-4 rounded border-2 border-gray-600">
                <p className="text-gray-300 text-sm mb-2">DATE: {sessionDate}</p>
                <p className="text-gray-300 text-sm mb-2">PLAYERS:</p>
                {selectedPlayers.map(player => (
                  <p key={player.id} className="text-white ml-4">• {player.name} ({player.character})</p>
                ))}
              </div>

              <div className="flex gap-2">
                <Button 
                  onClick={() => setStep('players')}
                  variant="outline"
                  className="flex-1 border-gray-600 text-white hover:bg-gray-800"
                >
                  BACK
                </Button>
                <Button 
                  onClick={handleStartSession}
                  className="flex-1 bg-gradient-to-r from-green-600 to-blue-400 hover:from-green-700 hover:to-blue-500 text-white font-bold"
                >
                  START BATTLE!
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}