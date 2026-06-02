/**
 * main.js — Application controller
 * Wires together Storage, Game logic, and UI
 */

(function () {
  /* ══════════════════════════════════
     App state
  ══════════════════════════════════ */
  let currentPlayer = null;  // player object from Storage
  let setupState = { category: 'animals', difficulty: 'medium' };

  /* ══════════════════════════════════
     Init
  ══════════════════════════════════ */
  function init() {
    wireAuthScreen();
    wireMenuScreen();
    wireSetupScreen();
    wireGameScreen();
    wireResultScreen();
    wireLeaderboardScreen();
    wireStatsScreen();
    wireKeyboard();

    // Auto-login if session saved
    const savedName = Storage.getCurrentPlayer();
    if (savedName) {
      const player = Storage.getPlayer(savedName);
      if (player) {
        currentPlayer = player;
        enterMenu();
        return;
      }
    }
    UI.showScreen('screen-auth');
  }

  /* ══════════════════════════════════
     AUTH screen
  ══════════════════════════════════ */
  function wireAuthScreen() {
    // Tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
      });
    });

    // Login
    document.getElementById('btn-login').addEventListener('click', () => {
      const name = document.getElementById('login-username').value.trim();
      if (!name) { UI.toast('Please enter a username.'); return; }
      if (name.length > 20) { UI.toast('Username too long (max 20 chars).'); return; }
      const existing = Storage.getPlayer(name);
      if (!existing) { UI.toast('Player not found. Register first!'); return; }
      loginAs(name);
    });
    document.getElementById('login-username').addEventListener('keydown', e => {
      if (e.key === 'Enter') document.getElementById('btn-login').click();
    });

    // Register
    document.getElementById('btn-register').addEventListener('click', () => {
      const name = document.getElementById('reg-username').value.trim();
      if (!name) { UI.toast('Please enter a username.'); return; }
      if (name.length < 2) { UI.toast('Username too short (min 2 chars).'); return; }
      if (name.length > 20) { UI.toast('Username too long (max 20 chars).'); return; }
      if (!/^[a-zA-Z0-9_]+$/.test(name)) { UI.toast('Only letters, numbers, underscore.'); return; }
      if (Storage.getPlayer(name)) { UI.toast('Username taken! Try another.'); return; }
      Storage.createPlayer(name);
      UI.toast('Account created! Welcome 🎉');
      loginAs(name);
    });
    document.getElementById('reg-username').addEventListener('keydown', e => {
      if (e.key === 'Enter') document.getElementById('btn-register').click();
    });

    // Guest
    document.getElementById('btn-guest').addEventListener('click', e => {
      e.preventDefault();
      const guestName = 'Guest_' + Math.floor(Math.random() * 9000 + 1000);
      Storage.createPlayer(guestName);
      loginAs(guestName);
    });
  }

  function loginAs(name) {
    currentPlayer = Storage.getPlayer(name) || Storage.createPlayer(name);
    Storage.setCurrentPlayer(name);
    enterMenu();
  }

  /* ══════════════════════════════════
     MENU screen
  ══════════════════════════════════ */
  function wireMenuScreen() {
    document.getElementById('btn-new-game').addEventListener('click', () => {
      UI.showScreen('screen-setup');
      renderSetup();
    });
    document.getElementById('btn-leaderboard').addEventListener('click', () => {
      UI.renderLeaderboard(currentPlayer?.name);
      UI.showScreen('screen-leaderboard');
    });
    document.getElementById('btn-stats').addEventListener('click', () => {
      const p = Storage.getPlayer(currentPlayer.name);
      UI.renderStats(p);
      UI.showScreen('screen-stats');
    });
    document.getElementById('btn-logout').addEventListener('click', () => {
      Storage.clearCurrentPlayer();
      currentPlayer = null;
      UI.showScreen('screen-auth');
    });
  }

  function enterMenu() {
    refreshPlayerData();
    document.getElementById('menu-player-name').textContent  = currentPlayer.name;
    document.getElementById('menu-player-score').textContent = currentPlayer.totalScore;
    UI.showScreen('screen-menu');
  }

  function refreshPlayerData() {
    currentPlayer = Storage.getPlayer(currentPlayer.name) || currentPlayer;
  }

  /* ══════════════════════════════════
     SETUP screen
  ══════════════════════════════════ */
  function wireSetupScreen() {
    document.getElementById('setup-back').addEventListener('click', () => enterMenu());

    document.querySelectorAll('.diff-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.diff-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        setupState.difficulty = btn.dataset.diff;
      });
    });

    document.getElementById('btn-start-game').addEventListener('click', () => {
      startNewGame();
    });
  }

  function renderSetup() {
    UI.buildCategoryGrid(setupState.category, (cat) => {
      setupState.category = cat;
    });
  }

  /* ══════════════════════════════════
     GAME screen
  ══════════════════════════════════ */
  function wireGameScreen() {
    document.getElementById('game-menu-btn').addEventListener('click', () => {
      enterMenu();
    });
    document.getElementById('btn-hint').addEventListener('click', () => {
      const hint = Game.useHint();
      if (!hint) {
        UI.toast('Hint already used!');
        return;
      }
      document.getElementById('hint-text').textContent = hint;
      document.getElementById('hint-box').classList.remove('hidden');
      document.getElementById('btn-hint').disabled = true;
      const state = Game.getState();
      UI.renderHudScore(state.roundScore);
      UI.toast('Hint revealed! (-20 pts)');
    });
  }

  function wireKeyboard() {
    UI.buildKeyboard(handleGuess);
    // Physical keyboard
    document.addEventListener('keydown', e => {
      const screen = document.querySelector('.screen.active');
      if (!screen || screen.id !== 'screen-game') return;
      const key = e.key.toUpperCase();
      if (/^[A-Z]$/.test(key)) handleGuess(key);
    });
  }

  function startNewGame() {
    const { category, difficulty } = setupState;
    const state = Game.newGame(category, difficulty, currentPlayer.name);

    // Reset UI
    document.getElementById('hint-box').classList.add('hidden');
    document.getElementById('btn-hint').disabled = false;
    document.getElementById('hud-category').textContent   = CATEGORIES.find(c => c.id === category)?.label || category;
    document.getElementById('hud-difficulty').textContent = DIFFICULTY_CONFIG[difficulty].label;

    // Re-build keyboard (fresh)
    UI.buildKeyboard(handleGuess);

    UI.renderWord(Game.getWordDisplay());
    UI.renderHangman(Game.getPartsToShow());
    UI.renderLives(state.livesLeft, state.maxLives);
    UI.renderWrongLetters([]);
    UI.renderHudScore(0);
    UI.showScreen('screen-game');
  }

  function handleGuess(letter) {
    const gameState = Game.getState();
    if (!gameState || gameState.status !== 'playing') return;

    const result = Game.guessLetter(letter);
    if (!result || result.result === 'already_guessed') {
      UI.toast('Already guessed!');
      return;
    }

    const state = Game.getState();

    if (result.result === 'correct') {
      UI.setKeyState(letter, 'correct');
      UI.renderWord(Game.getWordDisplay());
    } else {
      UI.setKeyState(letter, 'wrong');
      UI.renderWord(Game.getWordDisplay(), true);
    }

    UI.renderHangman(Game.getPartsToShow());
    UI.renderLives(state.livesLeft, state.maxLives);
    UI.renderWrongLetters(state.wrongLetters);
    UI.renderHudScore(Math.max(0, state.roundScore));

    if (state.status !== 'playing') {
      UI.disableAllKeys();
      setTimeout(() => finishGame(state.status), 900);
    }
  }

  function finishGame(status) {
    const summary = Game.endRound();
    const won = status === 'won';
    const roundScore = summary.roundScore;

    // Update player stats
    refreshPlayerData();
    const updates = {
      totalScore:     (currentPlayer.totalScore || 0) + roundScore,
      gamesPlayed:    (currentPlayer.gamesPlayed || 0) + 1,
      wins:           (currentPlayer.wins || 0) + (won ? 1 : 0),
      losses:         (currentPlayer.losses || 0) + (!won ? 1 : 0),
      correctGuesses: (currentPlayer.correctGuesses || 0) + (summary.word.length - summary.wrongLetters.length),
      wrongGuesses:   (currentPlayer.wrongGuesses || 0) + summary.wrongLetters.length,
      hintsUsed:      (currentPlayer.hintsUsed || 0) + (summary.hintUsed ? 1 : 0),
    };
    Storage.updatePlayer(currentPlayer.name, updates);
    Storage.addGameHistory(currentPlayer.name, {
      word:       summary.word,
      category:   summary.category,
      difficulty: summary.difficulty,
      result:     won ? 'win' : 'lose',
      score:      roundScore,
      date:       new Date().toISOString(),
    });

    refreshPlayerData();
    UI.showResult(won, summary.word, roundScore, currentPlayer.totalScore);
  }

  /* ══════════════════════════════════
     RESULT screen
  ══════════════════════════════════ */
  function wireResultScreen() {
    document.getElementById('btn-play-again').addEventListener('click', () => {
      startNewGame();
    });
    document.getElementById('btn-result-menu').addEventListener('click', () => {
      enterMenu();
    });
  }

  /* ══════════════════════════════════
     LEADERBOARD screen
  ══════════════════════════════════ */
  function wireLeaderboardScreen() {
    document.getElementById('lb-back').addEventListener('click', () => enterMenu());
  }

  /* ══════════════════════════════════
     STATS screen
  ══════════════════════════════════ */
  function wireStatsScreen() {
    document.getElementById('stats-back').addEventListener('click', () => enterMenu());
  }

  /* ══════════════════════════════════
     Boot
  ══════════════════════════════════ */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
