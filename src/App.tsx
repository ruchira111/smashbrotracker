import React, { useState, useCallback, useEffect } from "react";
import IPhone161 from "./imports/IPhone161";
import SbHomeIPhone164 from "./imports/SbHomeIPhone164";
import InteractiveSessionScreen from "./components/InteractiveSessionScreen";
import PlayerManagementModal from "./components/PlayerManagementModal";
import LeaderboardModal from "./components/LeaderboardModal";
import LoadingScreen from "./components/LoadingScreen";
import PlayerCard from "./components/PlayerCard";
import { savePlayers, loadPlayers, saveGameSessions, loadGameSessions } from "./utils/localStorage";
import { playButtonSound, playStartSound, playPauseSound } from "./utils/sounds";

// Mock data structures
export interface Player {
  id: string;
  name: string;
  character: string;
  wins: number;
  losses: number;
  totalGames: number;
}

export interface GameSession {
  id: string;
  date: string;
  players: Player[];
  winner?: Player;
  duration?: number;
  startTime: number;
}

type AppState =
  | "home"
  | "playerSelection"
  | "loading"
  | "liveSession";

export default function App() {
  const [appState, setAppState] = useState<AppState>("home");
  const [isPlayerManagementOpen, setIsPlayerManagementOpen] =
    useState(false);
  const [isLeaderboardOpen, setIsLeaderboardOpen] =
    useState(false);
  const [currentSession, setCurrentSession] =
    useState<GameSession | null>(null);
  const [selectedPlayers, setSelectedPlayers] = useState<
    Player[]
  >([]);
  const [elapsedTime, setElapsedTime] = useState(0);

  // Load players and game sessions from localStorage on startup
  const [players, setPlayers] = useState<Player[]>(() => loadPlayers());
  const [gameSessions, setGameSessions] = useState<GameSession[]>(() => loadGameSessions());

  // Save players to localStorage whenever players change
  useEffect(() => {
    savePlayers(players);
  }, [players]);

  // Save game sessions to localStorage whenever gameSessions change
  useEffect(() => {
    saveGameSessions(gameSessions);
  }, [gameSessions]);

  // Timer for live session
  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (appState === "liveSession" && currentSession) {
      interval = setInterval(() => {
        setElapsedTime(
          Math.floor(
            (Date.now() - currentSession.startTime) / 1000,
          ),
        );
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [appState, currentSession]);

  const handleStartSessionFlow = useCallback(() => {
    if (players.length === 0) {
      // Do nothing if no players - user should use profile button to add players
      return;
    }
    playButtonSound();
    setSelectedPlayers([]);
    setAppState("playerSelection");
  }, [players.length]);

  const handlePlayerToggle = useCallback((player: Player) => {
    playButtonSound();
    setSelectedPlayers((prev) => {
      const isSelected = prev.some((p) => p.id === player.id);
      if (isSelected) {
        return prev.filter((p) => p.id !== player.id);
      } else {
        return [...prev, player];
      }
    });
  }, []);

  const handleStartSession = useCallback(() => {
    if (selectedPlayers.length >= 2) {
      playStartSound();
      const newSession: GameSession = {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        players: selectedPlayers,
        startTime: Date.now(),
      };
      setCurrentSession(newSession);
      setElapsedTime(0);
      setAppState("loading");

      // Show loading for 2 seconds then go to live session
      setTimeout(() => {
        setAppState("liveSession");
      }, 2000);
    }
  }, [selectedPlayers]);

  const handleEndSession = useCallback(
    (winner?: Player) => {
      if (currentSession && winner) {
        const endedSession = { ...currentSession, winner };
        setGameSessions((prev) => [...prev, endedSession]);

        // Update player stats
        setPlayers((prev) =>
          prev.map((player) => {
            if (player.id === winner.id) {
              return {
                ...player,
                wins: player.wins + 1,
                totalGames: player.totalGames + 1,
              };
            } else if (
              currentSession.players.some(
                (p) => p.id === player.id,
              )
            ) {
              return {
                ...player,
                losses: player.losses + 1,
                totalGames: player.totalGames + 1,
              };
            }
            return player;
          }),
        );
      }

      setCurrentSession(null);
      setSelectedPlayers([]);
      setElapsedTime(0);
      setAppState("home");
    },
    [currentSession],
  );

  const handlePauseSession = useCallback(() => {
    if (!currentSession) return;

    playPauseSound();
    
    // Go directly to home without loading screen
    setAppState("home");
  }, [currentSession]);

  const handleAddPlayer = useCallback(
    (name: string, character: string) => {
      const newPlayer: Player = {
        id: Date.now().toString(),
        name,
        character,
        wins: 0,
        losses: 0,
        totalGames: 0,
      };
      setPlayers((prev) => [...prev, newPlayer]);
    },
    [],
  );

  const handleDeletePlayer = useCallback(
    (playerId: string) => {
      setPlayers((prev) => prev.filter((player) => player.id !== playerId));
    },
    []
  );

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Render based on current app state
  const renderCurrentScreen = () => {
    switch (appState) {
      case "home":
        return (
          <div className="absolute inset-0">
            <IPhone161 
              playerCount={players.length} 
              onPlayersClick={() => setIsPlayerManagementOpen(true)}
            />

            {/* Interactive Button Overlays */}
            <div className="absolute inset-0 pointer-events-none">
              {/* Play Button Overlay */}
              <button
                onClick={handleStartSessionFlow}
                className="absolute pointer-events-auto bg-transparent border-none outline-none cursor-pointer"
                style={{
                  bottom: "13.5px",
                  left: "calc(50% - 43.5px)",
                  width: "60px",
                  height: "60px",
                  borderRadius: "50%",
                }}
                aria-label="Start Game Session"
              />

              {/* Trophy Button Overlay */}
              <button
                onClick={() => {
                  playButtonSound();
                  setIsLeaderboardOpen(true);
                }}
                className="absolute pointer-events-auto bg-transparent border-none outline-none cursor-pointer"
                style={{
                  bottom: "13.5px",
                  left: "calc(50% + 8.5px)",
                  width: "60px",
                  height: "60px",
                  borderRadius: "50%",
                }}
                aria-label="View Leaderboard"
              />

              {/* Profile Button Overlay */}
              <button
                onClick={() => {
                  playButtonSound();
                  setIsPlayerManagementOpen(true);
                }}
                className="absolute pointer-events-auto bg-transparent border-none outline-none cursor-pointer"
                style={{
                  bottom: "111.5px",
                  left: "26.5px",
                  width: "48px",
                  height: "48px",
                  borderRadius: "50%",
                }}
                aria-label="Manage Players"
              />
            </div>

            {/* Display current session winner selection if session is paused */}
            {currentSession && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="bg-black/90 rounded-lg p-6 m-4 pointer-events-auto border-2 border-yellow-400 max-w-sm w-full">
                  <h2 className="text-yellow-400 text-xl text-center mb-4 font-['Pixelify_Sans:Bold',_sans-serif] font-bold">
                    SESSION ENDED
                  </h2>
                  <div className="text-white text-center mb-4">
                    <p className="mb-4">Who won the battle?</p>
                    <div className="flex flex-wrap justify-center gap-2 mb-4">
                      {currentSession.players.map((player, index) => {
                        const playerColors = ["#df0024", "#f3c300", "#2e6db4", "#16d8ca"];
                        return (
                          <div key={player.id} className="relative">
                            <PlayerCard
                              playerName={player.name}
                              playerCharacter={player.character}
                              colorCode={playerColors[index]}
                              position={{ left: "0px", top: "0px" }}
                              isSelected={false}
                              size="small"
                            />
                          </div>
                        );
                      })}
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    {currentSession.players.map((player) => (
                      <button
                        key={player.id}
                        onClick={() => handleEndSession(player)}
                        className="bg-gradient-to-r from-red-600 to-yellow-400 text-white px-4 py-2 rounded hover:from-red-700 hover:to-yellow-500 transition-all"
                      >
                        {player.name}
                      </button>
                    ))}
                    <button
                      onClick={() => handleEndSession()}
                      className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700 transition-all mt-2"
                    >
                      Cancel Session
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        );

      case "playerSelection":
        return (
          <InteractiveSessionScreen
            players={players}
            selectedPlayers={selectedPlayers}
            onPlayerToggle={handlePlayerToggle}
            onClose={() => setAppState("home")}
            onStart={handleStartSession}
          />
        );

      case "loading":
        return <LoadingScreen />;

      case "liveSession":
        return (
          <div className="absolute inset-0">
            <SbHomeIPhone164 
              players={currentSession?.players || []} 
              elapsedTime={elapsedTime} 
              onPlayersClick={() => setIsPlayerManagementOpen(true)}
            />

            {/* Pause Button Overlay */}
            <button
              onClick={handlePauseSession}
              className="absolute pointer-events-auto bg-transparent border-none outline-none cursor-pointer"
              style={{
                bottom: "13.5px",
                left: "calc(50% - 43.5px)",
                width: "60px",
                height: "60px",
                borderRadius: "50%",
              }}
              aria-label="Pause Session"
            />

            {/* Trophy Button Overlay */}
            <button
              onClick={() => {
                playButtonSound();
                setIsLeaderboardOpen(true);
              }}
              className="absolute pointer-events-auto bg-transparent border-none outline-none cursor-pointer"
              style={{
                bottom: "13.5px",
                left: "calc(50% + 8.5px)",
                width: "60px",
                height: "60px",
                borderRadius: "50%",
              }}
              aria-label="View Leaderboard"
            />

          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="h-screen bg-black overflow-hidden relative">
      {renderCurrentScreen()}

      {/* Modals */}
      <PlayerManagementModal
        isOpen={isPlayerManagementOpen}
        onClose={() => setIsPlayerManagementOpen(false)}
        players={players}
        onAddPlayer={handleAddPlayer}
        onDeletePlayer={handleDeletePlayer}
      />

      <LeaderboardModal
        isOpen={isLeaderboardOpen}
        onClose={() => setIsLeaderboardOpen(false)}
        players={players}
        sessions={gameSessions}
      />
    </div>
  );
}