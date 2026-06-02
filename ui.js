/**
 * ui.js — UI rendering and screen management
 */

const UI = (() => {

  /* ── Screen management ── */
  function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const el = document.getElementById(id);
    if (el) el.classList.add('active');
  }

  /* ── Toast ── */
  let toastTimer = null;
  function toast(msg, duration = 2200) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), duration);
  }

  /* ── Keyboard ── */
  function buildKeyboard(onKey) {
    const kb = document.getElementById('keyboard');
    kb.innerHTML = '';
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach(letter => {
      const btn = document.createElement('button');
      btn.className = 'key';
      btn.id = `key-${letter}`;
      btn.textContent = letter;
      btn.addEventListener('click', () => onKey(letter));
      kb.appendChild(btn);
    });
  }

  function setKeyState(letter, state) {
    const btn = document.getElementById(`key-${letter.toUpperCase()}`);
    if (!btn) return;
    btn.classList.remove('correct', 'wrong');
    if (state === 'correct') btn.classList.add('correct');
    if (state === 'wrong')   btn.classList.add('wrong');
    btn.disabled = (state !== null);
  }

  function disableAllKeys() {
    document.querySelectorAll('.key').forEach(k => { k.disabled = true; });
  }

  /* ── Word display ── */
  function renderWord(displayData, shake = false) {
    const container = document.getElementById('word-display');
    container.innerHTML = '';
    displayData.forEach(({ letter, revealed }) => {
      const slot = document.createElement('div');
      slot.className = 'letter-slot';
      const char = document.createElement('span');
      char.className = 'letter-char';
      char.id = `lc-${letter}-${Math.random()}`;
      if (revealed) {
        char.textContent = letter;
        char.classList.add('reveal');
      }
      const line = document.createElement('div');
      line.className = 'letter-line';
      slot.appendChild(char);
      slot.appendChild(line);
      container.appendChild(slot);
    });
    if (shake) container.classList.add('shake');
    setTimeout(() => container.classList.remove('shake'), 400);
  }

  /* ── Hangman SVG ── */
  function renderHangman(partsToShow) {
    document.querySelectorAll('.man-part').forEach(p => p.classList.remove('visible'));
    partsToShow.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.classList.add('visible');
    });
  }

  /* ── Lives ── */
  function renderLives(livesLeft, maxLives) {
    const el = document.getElementById('hud-lives-icons');
    el.innerHTML = '';
    for (let i = 0; i < maxLives; i++) {
      const span = document.createElement('span');
      span.textContent = i < livesLeft ? '❤️' : '🖤';
      el.appendChild(span);
    }
  }

  /* ── Wrong letters ── */
  function renderWrongLetters(letters) {
    const el = document.getElementById('wrong-letters');
    el.textContent = letters.length > 0
      ? `Wrong: ${letters.join(' · ')}`
      : '';
  }

  /* ── Score in HUD ── */
  function renderHudScore(score) {
    const el = document.getElementById('hud-score');
    if (el) el.textContent = score;
  }

  /* ── Setup screen ── */
  function buildCategoryGrid(selectedCat, onSelect) {
    const grid = document.getElementById('category-grid');
    grid.innerHTML = '';
    CATEGORIES.forEach(cat => {
      const btn = document.createElement('button');
      btn.className = 'cat-btn' + (cat.id === selectedCat ? ' active' : '');
      btn.dataset.cat = cat.id;
      btn.innerHTML = `<span class="cat-icon">${cat.icon}</span><span>${cat.label}</span>`;
      btn.addEventListener('click', () => {
        document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        onSelect(cat.id);
      });
      grid.appendChild(btn);
    });
  }

  /* ── Leaderboard ── */
  function renderLeaderboard(currentPlayerName) {
    const list = document.getElementById('leaderboard-list');
    list.innerHTML = '';
    const players = Storage.getLeaderboard();
    if (players.length === 0) {
      list.innerHTML = '<p style="color:var(--muted);font-family:var(--font-mono);font-size:.8rem;">No scores yet. Play some games!</p>';
      return;
    }
    players.forEach((p, i) => {
      const row = document.createElement('div');
      const rank = i + 1;
      const cls = rank <= 3 ? ` top-${rank}` : '';
      const mine = p.name === currentPlayerName ? ' mine' : '';
      row.className = `lb-row${cls}${mine}`;
      const medals = ['🥇','🥈','🥉'];
      const rankDisplay = rank <= 3 ? medals[rank-1] : rank;
      row.innerHTML = `
        <span class="lb-rank">${rankDisplay}</span>
        <span class="lb-name">${p.name}${p.name === currentPlayerName ? ' ★' : ''}</span>
        <span class="lb-score">${p.totalScore}</span>
      `;
      list.appendChild(row);
    });
  }

  /* ── Stats ── */
  function renderStats(player) {
    const grid = document.getElementById('stats-grid');
    const accuracy = player.correctGuesses + player.wrongGuesses > 0
      ? Math.round(player.correctGuesses / (player.correctGuesses + player.wrongGuesses) * 100)
      : 0;
    const winRate = player.gamesPlayed > 0
      ? Math.round(player.wins / player.gamesPlayed * 100)
      : 0;

    grid.innerHTML = `
      <div class="stat-card"><span class="stat-val">${player.gamesPlayed}</span><span class="stat-lbl">Games Played</span></div>
      <div class="stat-card"><span class="stat-val">${player.wins}</span><span class="stat-lbl">Wins</span></div>
      <div class="stat-card"><span class="stat-val">${player.losses}</span><span class="stat-lbl">Losses</span></div>
      <div class="stat-card"><span class="stat-val">${winRate}%</span><span class="stat-lbl">Win Rate</span></div>
      <div class="stat-card"><span class="stat-val">${accuracy}%</span><span class="stat-lbl">Accuracy</span></div>
      <div class="stat-card"><span class="stat-val">${player.totalScore}</span><span class="stat-lbl">Total Score</span></div>
    `;

    const histList = document.getElementById('history-list');
    histList.innerHTML = '';
    if (!player.history || player.history.length === 0) {
      histList.innerHTML = '<p style="color:var(--muted);font-family:var(--font-mono);font-size:.8rem;">No game history yet.</p>';
      return;
    }
    player.history.slice(0, 15).forEach(h => {
      const row = document.createElement('div');
      row.className = 'hist-row';
      const date = new Date(h.date).toLocaleDateString();
      row.innerHTML = `
        <span class="hist-word">${h.word}</span>
        <span class="hist-cat">${h.category}</span>
        <span class="hist-result ${h.result}">${h.result.toUpperCase()}</span>
        <span class="hist-score">+${h.score}</span>
        <span class="hist-date">${date}</span>
      `;
      histList.appendChild(row);
    });
  }

  /* ── Result screen ── */
  function showResult(won, word, roundScore, totalScore) {
    document.getElementById('result-icon').textContent  = won ? '🎉' : '💀';
    const titleEl = document.getElementById('result-title');
    titleEl.textContent = won ? 'CONGRATULATIONS!' : 'GAME OVER!';
    titleEl.className = 'result-title ' + (won ? 'win' : 'lose');
    document.getElementById('result-word-val').textContent  = word;
    document.getElementById('res-round-score').textContent  = roundScore;
    document.getElementById('res-total-score').textContent  = totalScore;

    if (won) spawnConfetti();
    showScreen('screen-result');
  }

  /* ── Confetti ── */
  function spawnConfetti() {
    const container = document.getElementById('confetti-container');
    container.innerHTML = '';
    const colors = ['#e8c547','#e05c3a','#4caf76','#6fa8e8','#b87ded','#f0ede6'];
    for (let i = 0; i < 80; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      piece.style.left     = Math.random() * 100 + 'vw';
      piece.style.width    = (8 + Math.random() * 8) + 'px';
      piece.style.height   = (8 + Math.random() * 8) + 'px';
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
      piece.style.animationDuration  = (1.5 + Math.random() * 2) + 's';
      piece.style.animationDelay     = Math.random() * 0.8 + 's';
      piece.style.borderRadius        = Math.random() > 0.5 ? '50%' : '2px';
      container.appendChild(piece);
    }
  }

  return {
    showScreen, toast,
    buildKeyboard, setKeyState, disableAllKeys,
    renderWord, renderHangman, renderLives, renderWrongLetters, renderHudScore,
    buildCategoryGrid, renderLeaderboard, renderStats, showResult,
  };
})();
