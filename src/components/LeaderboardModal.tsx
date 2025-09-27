import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Player, GameSession } from "../App";

interface LeaderboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  players: Player[];
  sessions: GameSession[];
}

export default function LeaderboardModal({ isOpen, onClose, players, sessions }: LeaderboardModalProps) {
  // Sort players by win rate, then by total wins
  const sortedPlayers = [...players]
    .filter(player => player.totalGames > 0)
    .sort((a, b) => {
      const aWinRate = a.totalGames > 0 ? a.wins / a.totalGames : 0;
      const bWinRate = b.totalGames > 0 ? b.wins / b.totalGames : 0;
      
      if (bWinRate !== aWinRate) {
        return bWinRate - aWinRate;
      }
      return b.wins - a.wins;
    });

  // Recent sessions (last 5)
  const recentSessions = sessions
    .filter(session => session.winner) // Only show sessions with winners
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  const getRankIcon = (index: number) => {
    switch (index) {
      case 0: return "🥇";
      case 1: return "🥈";
      case 2: return "🥉";
      default: return `#${index + 1}`;
    }
  };

  const getWinRate = (player: Player) => {
    if (player.totalGames === 0) return 0;
    return Math.round((player.wins / player.totalGames) * 100);
  };

  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-black border-4 border-yellow-400 text-white max-w-md mx-auto font-mono max-h-[80vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="text-yellow-400 text-xl text-center font-bold">
            🏆 LEADERBOARD 🏆
          </DialogTitle>
          <DialogDescription className="text-gray-400 text-center">
            View fighter rankings and recent battle history
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {/* Rankings */}
          <div>
            <h3 className="text-yellow-400 font-bold mb-3 text-center">FIGHTER RANKINGS</h3>
            {sortedPlayers.length === 0 ? (
              <div className="text-center text-gray-400 py-8">
                <p>No matches played yet</p>
                <p className="text-sm">Start your first battle!</p>
              </div>
            ) : (
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {sortedPlayers.map((player, index) => (
                  <div 
                    key={player.id} 
                    className={`p-3 rounded border-2 ${
                      index === 0 
                        ? 'border-yellow-400 bg-yellow-400/20' 
                        : index === 1
                        ? 'border-gray-300 bg-gray-300/10'
                        : index === 2
                        ? 'border-orange-400 bg-orange-400/10'
                        : 'border-gray-600 bg-gray-900'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="text-lg font-bold min-w-[2rem]">
                          {getRankIcon(index)}
                        </span>
                        <div>
                          <p className="font-bold text-white">{player.name}</p>
                          <p className="text-sm text-gray-400">{player.character}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge 
                          variant="outline" 
                          className={`mb-1 ${
                            getWinRate(player) >= 70 
                              ? 'border-green-400 text-green-400'
                              : getWinRate(player) >= 50
                              ? 'border-yellow-400 text-yellow-400'
                              : 'border-red-400 text-red-400'
                          }`}
                        >
                          {getWinRate(player)}% WR
                        </Badge>
                        <p className="text-xs text-gray-400">
                          {player.wins}W-{player.losses}L
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Battles */}
          {recentSessions.length > 0 && (
            <div>
              <h3 className="text-yellow-400 font-bold mb-3 text-center">RECENT BATTLES</h3>
              <div className="space-y-2 max-h-32 overflow-y-auto">
                {recentSessions.map((session) => (
                  <div key={session.id} className="bg-gray-900 p-2 rounded border border-gray-600">
                    <div className="flex justify-between items-center text-sm">
                      <div>
                        <p className="text-green-400 font-bold">
                          🎯 {session.winner?.name || 'Unknown'}
                        </p>
                        <p className="text-gray-400 text-xs">
                          vs {session.players.filter(p => p.id !== session.winner?.id).map(p => p.name).join(', ')}
                        </p>
                      </div>
                      <div className="text-right text-xs text-gray-500">
                        {new Date(session.date).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Stats Summary */}
          <div className="bg-gray-900 p-3 rounded border border-gray-600">
            <div className="grid grid-cols-2 gap-4 text-center text-sm">
              <div>
                <p className="text-gray-400">Total Battles</p>
                <p className="text-yellow-400 font-bold text-lg">{sessions.length}</p>
              </div>
              <div>
                <p className="text-gray-400">Active Fighters</p>
                <p className="text-yellow-400 font-bold text-lg">{players.length}</p>
              </div>
            </div>
          </div>

          <Button 
            onClick={onClose}
            className="w-full bg-gradient-to-r from-yellow-600 to-orange-400 hover:from-yellow-700 hover:to-orange-500 text-white font-bold"
          >
            CLOSE
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}