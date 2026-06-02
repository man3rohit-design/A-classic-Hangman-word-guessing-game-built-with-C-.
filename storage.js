/**
 * storage.js — Persistence layer using localStorage
 * Manages players, scores, and game history
 */

const Storage = (() => {
  const KEYS = {
    PLAYERS:  'hm_players',
    CURRENT:  'hm_current_player',
  };

  /* ── Internal helpers ── */
  function _load(key) {
    try { return JSON.parse(localStorage.getItem(key)) || null; } catch { return null; }
  }
  function _save(key, data) {
    try { localStorage.setItem(key, JSON.stringify(data)); } catch(e) { console.error('Storage error:', e); }
  }

  /* ── Players ── */
  function getPlayers() { return _load(KEYS.PLAYERS) || {}; }
  function savePlayers(players) { _save(KEYS.PLAYERS, players); }

  function getPlayer(name) {
    const players = getPlayers();
    return players[name] || null;
  }

  function createPlayer(name) {
    const players = getPlayers();
    if (!players[name]) {
      players[name] = {
        name,
        totalScore: 0,
        gamesPlayed: 0,
        wins: 0,
        losses: 0,
        correctGuesses: 0,
        wrongGuesses: 0,
        hintsUsed: 0,
        history: [],
        createdAt: new Date().toISOString(),
      };
      savePlayers(players);
    }
    return players[name];
  }

  function updatePlayer(name, updates) {
    const players = getPlayers();
    if (!players[name]) return null;
    Object.assign(players[name], updates);
    savePlayers(players);
    return players[name];
  }

  function addGameHistory(name, entry) {
    const players = getPlayers();
    if (!players[name]) return;
    players[name].history.unshift(entry);
    if (players[name].history.length > 50) players[name].history = players[name].history.slice(0, 50);
    savePlayers(players);
  }

  /* ── Current session ── */
  function getCurrentPlayer() { return _load(KEYS.CURRENT); }
  function setCurrentPlayer(name) { _save(KEYS.CURRENT, name); }
  function clearCurrentPlayer() { localStorage.removeItem(KEYS.CURRENT); }

  /* ── Leaderboard ── */
  function getLeaderboard() {
    const players = getPlayers();
    return Object.values(players)
      .sort((a, b) => b.totalScore - a.totalScore)
      .slice(0, 20);
  }

  return {
    getPlayer, createPlayer, updatePlayer, addGameHistory,
    getCurrentPlayer, setCurrentPlayer, clearCurrentPlayer,
    getLeaderboard,
  };
})();
