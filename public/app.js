// ══════════════════════════════════════════════
// CHRISTMAS JEOPARDY — Game Logic
// ══════════════════════════════════════════════

const API = '/api';

// ══════════════════════════════════════════════
// GAME STATE
// ══════════════════════════════════════════════
let teams = [];          // { name, score, playerId }
let currentClue = null;
let currentWager = 0;
let dailyDoubles = new Set();
let usedTiles = new Set();
let activeCategories = [];
let finalClue = null;
let activeTeam = -1;
let timerInterval = null;
let timerSeconds = 0;
let gameId = null;       // current game record in DB

const VALUES = [200, 400, 600, 800, 1000];
const TIMER_DURATION = 20;

// ══════════════════════════════════════════════
// API HELPERS
// ══════════════════════════════════════════════

async function apiFetch(path, opts = {}) {
  const res = await fetch(`${API}${path}`, {
    headers: { 'Content-Type': 'application/json', ...opts.headers },
    ...opts
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error || res.statusText);
  }
  return res.json();
}

// ══════════════════════════════════════════════
// GAME SETUP
// ══════════════════════════════════════════════

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

async function fetchCategories() {
  activeCategories = await apiFetch('/categories/random?count=5');
}

async function fetchFinalClue() {
  finalClue = await apiFetch('/final-jeopardy/random');
}

function placeDailyDoubles() {
  dailyDoubles.clear();
  const positions = [];
  const numCats = activeCategories.length;
  for (let c = 0; c < numCats; c++) {
    for (let r = 1; r < 5; r++) {
      positions.push(`${c}-${r}`);
    }
  }
  const shuffled = shuffle(positions);
  dailyDoubles.add(shuffled[0]);
  const cat1 = shuffled[0].split('-')[0];
  for (let i = 1; i < shuffled.length; i++) {
    if (shuffled[i].split('-')[0] !== cat1) {
      dailyDoubles.add(shuffled[i]);
      break;
    }
  }
}

// ══════════════════════════════════════════════
// SETUP SCREEN
// ══════════════════════════════════════════════

function addTeamInput() {
  const container = document.getElementById('team-inputs');
  const count = container.children.length + 1;
  const row = document.createElement('div');
  row.className = 'team-input-row';
  row.innerHTML = `<input type="text" placeholder="Team ${count}" value="Team ${count}" /><button class="remove-team" onclick="removeTeamInput(this)">✕</button>`;
  container.appendChild(row);
}

function removeTeamInput(btn) {
  const container = document.getElementById('team-inputs');
  if (container.children.length > 2) {
    btn.parentElement.remove();
  }
}

async function startGame() {
  const inputs = document.querySelectorAll('#team-inputs input');
  teams = [];

  // Create/find players in DB and build teams array
  for (const input of inputs) {
    const name = input.value.trim() || `Team ${teams.length + 1}`;
    const player = await apiFetch('/players/find-or-create', {
      method: 'POST',
      body: JSON.stringify({ name })
    });
    teams.push({ name: player.name, score: 0, playerId: player.id });
  }

  document.getElementById('setup-overlay').classList.add('hidden');

  // Fetch game data from API
  await Promise.all([fetchCategories(), fetchFinalClue()]);
  placeDailyDoubles();

  // Create game record in DB
  const game = await apiFetch('/games', {
    method: 'POST',
    body: JSON.stringify({
      playerIds: teams.map(t => t.playerId),
      categoryIds: activeCategories.map(c => c.id),
      finalClueId: finalClue.id
    })
  });
  gameId = game.id;

  renderScoreboard();
  renderBoard();
}

// ══════════════════════════════════════════════
// SCOREBOARD
// ══════════════════════════════════════════════

function renderScoreboard() {
  const sb = document.getElementById('scoreboard');
  sb.innerHTML = teams.map((t, i) => `
    <div class="team ${i === activeTeam ? 'active-team' : ''}" id="team-card-${i}" onclick="setActiveTeam(${i})">
      <input class="team-name" value="${t.name}" onchange="teams[${i}].name=this.value" onclick="event.stopPropagation()" />
      <div class="team-score ${t.score < 0 ? 'negative' : ''}">$${t.score.toLocaleString()}</div>
    </div>
  `).join('');
}

function setActiveTeam(i) {
  activeTeam = activeTeam === i ? -1 : i;
  renderScoreboard();
  updateTurnIndicator();
}

function highlightTeamCard(index, correct) {
  const card = document.getElementById(`team-card-${index}`);
  if (!card) return;
  card.style.borderColor = correct ? '#27ae60' : '#c0392b';
  card.style.boxShadow = correct ? '0 0 14px rgba(39,174,96,0.4)' : '0 0 14px rgba(192,57,43,0.4)';
  setTimeout(() => { card.style.borderColor = ''; card.style.boxShadow = ''; }, 1500);
}

// ══════════════════════════════════════════════
// TIMER
// ══════════════════════════════════════════════

function startTimer() {
  stopTimer();
  timerSeconds = TIMER_DURATION;
  const bar = document.getElementById('timer-bar');
  const num = document.getElementById('timer-number');
  const container = document.getElementById('timer-container');
  container.style.display = 'block';
  bar.style.width = '100%';
  bar.className = 'timer-bar-fill';
  num.className = 'timer-number';
  num.textContent = timerSeconds;

  timerInterval = setInterval(() => {
    timerSeconds--;
    const pct = (timerSeconds / TIMER_DURATION) * 100;
    bar.style.width = pct + '%';

    if (timerSeconds <= 5) {
      bar.className = 'timer-bar-fill danger';
      num.className = 'timer-number danger';
    } else if (timerSeconds <= 10) {
      bar.className = 'timer-bar-fill warning';
    }

    if (timerSeconds <= 0) {
      stopTimer();
      num.className = 'timer-expired';
      num.textContent = "TIME'S UP!";
      document.getElementById('clue-overlay').classList.add('times-up');
      playBuzzer();
      return;
    }
    num.textContent = timerSeconds;
  }, 1000);
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  document.getElementById('clue-overlay').classList.remove('times-up');
}

function playBuzzer() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.type = 'square';
  osc.frequency.setValueAtTime(220, ctx.currentTime);
  osc.frequency.setValueAtTime(180, ctx.currentTime + 0.3);
  gain.gain.setValueAtTime(0.3, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.7);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.7);
}

// ══════════════════════════════════════════════
// BOARD
// ══════════════════════════════════════════════

function renderBoard() {
  const board = document.getElementById('board');
  board.innerHTML = '';
  activeCategories.forEach(cat => {
    const header = document.createElement('div');
    header.className = 'cat-header';
    header.textContent = cat.name;
    board.appendChild(header);
  });
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < activeCategories.length; c++) {
      const tile = document.createElement('div');
      const key = `${c}-${r}`;
      tile.className = `tile ${usedTiles.has(key) ? 'used' : ''}`;
      tile.textContent = `$${activeCategories[c].clues[r].value}`;
      tile.addEventListener('click', () => openTile(c, r));
      board.appendChild(tile);
    }
  }
}

// ══════════════════════════════════════════════
// CLUE FLOW
// ══════════════════════════════════════════════

function openTile(catIndex, clueIndex) {
  const key = `${catIndex}-${clueIndex}`;
  if (usedTiles.has(key)) return;
  usedTiles.add(key);

  const clue = activeCategories[catIndex].clues[clueIndex];
  currentClue = { ...clue, catIndex, clueIndex, isDD: dailyDoubles.has(key) };
  currentWager = clue.value;

  renderBoard();

  if (currentClue.isDD) {
    document.getElementById('dd-wager').value = '';
    document.getElementById('dd-overlay').classList.add('show');
    setTimeout(() => document.getElementById('dd-wager').focus(), 400);
  } else {
    showClue();
  }
}

function submitWager() {
  const input = document.getElementById('dd-wager');
  const val = parseInt(input.value) || 0;
  currentWager = Math.max(0, val);
  document.getElementById('dd-overlay').classList.remove('show');
  showClue();
}

function showClue() {
  const cat = activeCategories[currentClue.catIndex];
  document.getElementById('clue-category').textContent = cat.name;
  const label = currentClue.isDD ? `DAILY DOUBLE — $${currentWager.toLocaleString()} wager` : `$${currentClue.value}`;
  document.getElementById('clue-value-label').textContent = label;
  document.getElementById('clue-text').textContent = currentClue.clue;
  document.getElementById('answer-text').textContent = currentClue.answer;
  document.getElementById('answer-text').style.display = 'none';
  document.getElementById('btn-reveal').style.display = 'inline-block';
  document.getElementById('scoring-section').style.display = 'none';
  document.getElementById('clue-overlay').classList.add('show');
  updateTurnIndicator();
  startTimer();
}

function updateTurnIndicator() {
  const el = document.getElementById('turn-indicator');
  if (activeTeam >= 0 && activeTeam < teams.length) {
    el.textContent = `${teams[activeTeam].name}'s turn`;
    el.style.display = 'block';
  } else {
    el.textContent = '';
    el.style.display = 'none';
  }
}

function revealAnswer() {
  stopTimer();
  document.getElementById('answer-text').style.display = 'block';
  document.getElementById('btn-reveal').style.display = 'none';
  const container = document.getElementById('scoring-buttons');
  container.innerHTML = teams.map((t, i) => `
    <div class="team-scoring-row">
      <span class="team-scoring-name">${t.name}</span>
      <button class="btn-team-correct" onclick="awardTeam(${i})">✓ Correct</button>
      <button class="btn-team-wrong" onclick="penalizeTeam(${i})">✗ Wrong</button>
    </div>
  `).join('') + `
    <div class="team-scoring-row" style="margin-top: 8px;">
      <button class="btn-nobody" onclick="closeClue()">Nobody — Back to Board</button>
    </div>
  `;
  document.getElementById('scoring-section').style.display = 'block';
}

function awardTeam(teamIndex) {
  if (!currentClue) return;
  const amount = currentClue.isDD ? currentWager : currentClue.value;
  teams[teamIndex].score += amount;
  // Correct answer earns board control
  activeTeam = teamIndex;
  renderScoreboard();
  highlightTeamCard(teamIndex, true);
  recordResult(teamIndex, true, amount);
  setTimeout(() => closeClue(), 800);
}

function penalizeTeam(teamIndex) {
  if (!currentClue) return;
  const amount = currentClue.isDD ? currentWager : currentClue.value;
  teams[teamIndex].score -= amount;
  renderScoreboard();
  highlightTeamCard(teamIndex, false);
  recordResult(teamIndex, false, -amount);
}

function recordResult(teamIndex, isCorrect, pointsAwarded) {
  if (!gameId || !currentClue?.id) return;
  apiFetch(`/games/${gameId}/results`, {
    method: 'POST',
    body: JSON.stringify({
      clueId: currentClue.id,
      playerId: teams[teamIndex].playerId,
      isCorrect,
      pointsAwarded,
      isDailyDouble: currentClue.isDD,
      wager: currentClue.isDD ? currentWager : null
    })
  }).catch(err => console.error('Failed to record result:', err));
}

function closeClue() {
  stopTimer();
  document.getElementById('clue-overlay').classList.remove('show');
  document.getElementById('scoring-section').style.display = 'none';
  document.getElementById('timer-container').style.display = 'none';
  currentClue = null;
}

// ══════════════════════════════════════════════
// FINAL JEOPARDY
// ══════════════════════════════════════════════

let fjWagers = {};
let fjStep = 'wager';

function startFinalJeopardy() {
  fjStep = 'wager';
  fjWagers = {};
  renderFinalJeopardy();
  document.getElementById('fj-overlay').classList.add('show');
}

function renderFinalJeopardy() {
  const screen = document.getElementById('fj-screen');

  if (fjStep === 'wager') {
    screen.innerHTML = `
      <div class="fj-title">Final Jeopardy!</div>
      <div class="fj-category">${finalClue.category}</div>
      <p style="color:#8899bb; margin-bottom:20px;">Each team, enter your wager:</p>
      <div class="fj-wager-grid">
        ${teams.map((t, i) => `
          <div class="fj-wager-row">
            <label>${t.name}</label>
            <input type="number" id="fj-wager-${i}" placeholder="$0" min="0" max="${Math.max(0, t.score)}" />
          </div>
        `).join('')}
      </div>
      <button class="btn-fj" onclick="fjSubmitWagers()">Show the Clue!</button>
    `;
    return;
  }

  if (fjStep === 'clue') {
    screen.innerHTML = `
      <div class="fj-title">Final Jeopardy!</div>
      <div class="fj-category">${finalClue.category}</div>
      <div class="fj-clue">${finalClue.clue}</div>
      <p style="color:#8899bb; margin-bottom:16px;">Give the teams time to write their answers...</p>
      <button class="btn-fj" onclick="fjRevealAnswer()">Reveal Answer</button>
    `;
    return;
  }

  if (fjStep === 'answer') {
    screen.innerHTML = `
      <div class="fj-title">Final Jeopardy!</div>
      <div class="fj-category">${finalClue.category}</div>
      <div class="fj-clue">${finalClue.clue}</div>
      <div class="fj-answer" style="display:block">${finalClue.answer}</div>
      <p style="color:#8899bb; margin-bottom:12px;">Score each team:</p>
      <div style="display:flex; flex-direction:column; gap:8px; align-items:center; margin-bottom:16px;">
        ${teams.map((t, i) => `
          <div class="fj-team-result">
            <span>${t.name} ($${(fjWagers[i] || 0).toLocaleString()})</span>
            <button class="btn-fj-correct" onclick="fjScoreTeam(${i}, true)">✓ Correct</button>
            <button class="btn-fj-wrong" onclick="fjScoreTeam(${i}, false)">✗ Wrong</button>
          </div>
        `).join('')}
      </div>
      <button class="btn-fj-secondary" onclick="endGame()">End Game</button>
    `;
    return;
  }
}

function fjSubmitWagers() {
  teams.forEach((t, i) => {
    const input = document.getElementById(`fj-wager-${i}`);
    const val = parseInt(input?.value) || 0;
    fjWagers[i] = Math.max(0, Math.min(val, Math.max(0, t.score)));
  });
  fjStep = 'clue';
  renderFinalJeopardy();
}

function fjRevealAnswer() {
  fjStep = 'answer';
  renderFinalJeopardy();
}

function fjScoreTeam(index, correct) {
  const wager = fjWagers[index] || 0;
  teams[index].score += correct ? wager : -wager;
  renderScoreboard();
  highlightTeamCard(index, correct);
}

function endGame() {
  if (gameId) {
    const finalScores = teams.map(t => ({
      playerId: t.playerId,
      score: t.score
    }));
    apiFetch(`/games/${gameId}/end`, {
      method: 'PUT',
      body: JSON.stringify({ finalScores })
    }).catch(err => console.error('Failed to end game:', err));
  }
  document.getElementById('fj-overlay').classList.remove('show');
  showWinner();
}

function showWinner() {
  const sorted = [...teams].sort((a, b) => b.score - a.score);
  const winner = sorted[0];
  const isTie = sorted.length > 1 && sorted[0].score === sorted[1].score;

  const screen = document.getElementById('winner-screen');
  screen.innerHTML = `
    <div class="winner-confetti">🎄🏆🎄</div>
    <div class="winner-label">${isTie ? 'It\'s a Tie!' : 'Winner'}</div>
    <div class="winner-name">${isTie ? sorted.filter(t => t.score === winner.score).map(t => t.name).join(' & ') : winner.name}</div>
    <div class="winner-score">$${winner.score.toLocaleString()}</div>
    <div class="winner-standings">
      ${sorted.map((t, i) => `
        <div class="standing">
          ${i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}.`}
          <span>${t.name}</span> — $${t.score.toLocaleString()}
        </div>
      `).join('')}
    </div>
    <div>
      <a href="/leaderboard.html"><button class="btn-winner">🏆 Leaderboard</button></a>
      <button class="btn-winner-secondary" onclick="closeWinner()">Close</button>
    </div>
  `;
  document.getElementById('winner-overlay').classList.add('show');
}

function closeWinner() {
  document.getElementById('winner-overlay').classList.remove('show');
}

function closeFinalJeopardy() {
  document.getElementById('fj-overlay').classList.remove('show');
}

// ══════════════════════════════════════════════
// KEYBOARD SHORTCUTS
// ══════════════════════════════════════════════

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeClue();
    document.getElementById('dd-overlay').classList.remove('show');
    closeFinalJeopardy();
  }
  if (e.key === ' ' && document.getElementById('clue-overlay').classList.contains('show')) {
    e.preventDefault();
    if (document.getElementById('answer-text').style.display === 'none') {
      revealAnswer();
    } else {
      closeClue();
    }
  }
  if (e.key === 'Enter' && document.getElementById('dd-overlay').classList.contains('show')) {
    submitWager();
  }
});

// ══════════════════════════════════════════════
// SNOWFLAKES
// ══════════════════════════════════════════════

(function createSnowflakes() {
  const container = document.getElementById('snowflakes');
  const flakes = ['❄', '❅', '❆', '✦'];
  for (let i = 0; i < 30; i++) {
    const el = document.createElement('div');
    el.className = 'snowflake';
    el.textContent = flakes[Math.floor(Math.random() * flakes.length)];
    el.style.left = Math.random() * 100 + '%';
    el.style.fontSize = (0.6 + Math.random() * 1) + 'rem';
    el.style.animationDuration = (5 + Math.random() * 10) + 's';
    el.style.animationDelay = Math.random() * 10 + 's';
    el.style.opacity = 0.1 + Math.random() * 0.25;
    container.appendChild(el);
  }
})();
