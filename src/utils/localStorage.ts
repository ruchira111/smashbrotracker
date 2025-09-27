import { Player, GameSession } from "../App";

const STORAGE_KEYS = {
  PLAYERS: 'smash_bro_players',
  GAME_SESSIONS: 'smash_bro_game_sessions',
} as const;

// Player data persistence
export const savePlayers = (players: Player[]): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.PLAYERS, JSON.stringify(players));
  } catch (error) {
    console.error('Failed to save players to localStorage:', error);
  }
};

export const loadPlayers = (): Player[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.PLAYERS);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Failed to load players from localStorage:', error);
    return [];
  }
};

// Game sessions persistence
export const saveGameSessions = (sessions: GameSession[]): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.GAME_SESSIONS, JSON.stringify(sessions));
  } catch (error) {
    console.error('Failed to save game sessions to localStorage:', error);
  }
};

export const loadGameSessions = (): GameSession[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.GAME_SESSIONS);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Failed to load game sessions from localStorage:', error);
    return [];
  }
};

// Clear all data (for debugging or reset functionality)
export const clearAllData = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEYS.PLAYERS);
    localStorage.removeItem(STORAGE_KEYS.GAME_SESSIONS);
  } catch (error) {
    console.error('Failed to clear localStorage:', error);
  }
};
