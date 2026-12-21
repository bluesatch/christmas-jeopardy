// ══════════════════════════════════════════════
// CHRISTMAS JEOPARDY — Game Logic
// ══════════════════════════════════════════════

// ── Category Pool (10 clues each, 2 per difficulty tier) ──
// difficulty: 1 = $200 (easiest) → 5 = $1000 (hardest)
const categoryPool = [
  {
    name: "What the Elf?",
    clues: [
      { d: 1, clue: "The best way to spread Christmas cheer is singing loud for all to do this.", answer: 'What is "hear"?' },
      { d: 1, clue: "This actor stars as Buddy the Elf in the 2003 holiday classic.", answer: "Who is Will Ferrell?" },
      { d: 2, clue: "The four elf food groups are candy, candy canes, candy corn, and this.", answer: "What is syrup?" },
      { d: 2, clue: 'Buddy tells the department store Santa, "You sit on a throne of" these.', answer: "What are lies?" },
      { d: 3, clue: "Buddy was raised at the North Pole by this elf, played by Bob Newhart.", answer: "Who is Papa Elf?" },
      { d: 3, clue: "Buddy gets excited when he sees a diner window sign advertising this superlative claim about their coffee.", answer: 'What is "World\'s Best Cup of Coffee"?' },
      { d: 4, clue: "Buddy answers the phone at his dad's office with this greeting, which includes asking about a favorite color.", answer: 'What is "Buddy the Elf, what\'s your favorite color?"' },
      { d: 4, clue: "Jovie sings this classic holiday duet in the locker room shower at Gimbels.", answer: 'What is "Baby, It\'s Cold Outside"?' },
      { d: 5, clue: "This children's book author, played by Peter Dinklage, doesn't take kindly to being called an elf.", answer: "Who is Miles Finch?" },
      { d: 5, clue: "Walter Hobbs works at this publishing company in the Empire State Building.", answer: "What is Greenway Press?" }
    ]
  },
  {
    name: "Come Thru Jesus",
    clues: [
      { d: 1, clue: "At a wedding in Cana, Jesus performed his first miracle by turning water into this.", answer: "What is wine?" },
      { d: 1, clue: "Jesus fed 5,000 people with five loaves of bread and two of these.", answer: "What are fish?" },
      { d: 2, clue: "Jesus amazed his disciples by walking on the waters of this sea.", answer: "What is the Sea of Galilee?" },
      { d: 2, clue: "Jesus told a paralyzed man to pick up his mat and do this, and the man obeyed.", answer: "What is walk?" },
      { d: 3, clue: 'Jesus calmed a raging storm with just his words, telling the wind and waves "Peace, be" this.', answer: 'What is "still"?' },
      { d: 3, clue: "Jesus raised this friend from the dead four days after his burial in Bethany.", answer: "Who is Lazarus?" },
      { d: 4, clue: "Of the ten lepers Jesus healed, only this many returned to give thanks.", answer: "What is one?" },
      { d: 4, clue: "Jesus healed a man born with this disability, using mud and the Pool of Siloam.", answer: "What is blindness?" },
      { d: 5, clue: "Jesus restored this body part of the high priest's servant after Peter cut it off with a sword.", answer: "What is his ear?" },
      { d: 5, clue: 'Jesus raised the son of a widow in this town, telling the young man to "get up" from his funeral procession.', answer: "What is Nain?" }
    ]
  },
  {
    name: "Stocking Stuffers",
    clues: [
      { d: 1, clue: "This classic drawing toy lets you twist two knobs to create pictures, then shake to erase.", answer: "What is an Etch A Sketch?" },
      { d: 1, clue: "These interlocking plastic bricks from Denmark have been a Christmas morning staple for decades.", answer: "What are LEGOs?" },
      { d: 2, clue: "This spring toy, invented by accident by a naval engineer, is famous for walking down stairs.", answer: "What is a Slinky?" },
      { d: 2, clue: "This classic red wagon, made by the company of the same name, has been under Christmas trees since 1917.", answer: "What is a Radio Flyer?" },
      { d: 3, clue: "In 1983, parents literally fought in stores to get their kids one of these 'adoptable' dolls.", answer: "What are Cabbage Patch Kids?" },
      { d: 3, clue: "This cube-shaped puzzle, invented by a Hungarian professor, was a hot Christmas gift in the early '80s.", answer: "What is a Rubik's Cube?" },
      { d: 4, clue: "These small, furry robotic toys with big eyes and ears were the must-have Christmas gift of 1998.", answer: "What are Furbies?" },
      { d: 4, clue: "This talking toy bear with a cassette player in its back was the must-have gift of 1985.", answer: "Who is Teddy Ruxpin?" },
      { d: 5, clue: "This iconic doll, first sold in 1959, was named after the creator's daughter and came in a black-and-white swimsuit.", answer: "Who is Barbie?" },
      { d: 5, clue: "This handheld virtual pet from Japan had '90s kids feeding and cleaning up after digital creatures.", answer: "What is a Tamagotchi?" }
    ]
  },
  {
    name: "Christmas Carols",
    clues: [
      { d: 1, clue: 'In "Rudolph the Red-Nosed Reindeer," all the other reindeer used to laugh and call him these.', answer: "What are names?" },
      { d: 1, clue: 'In "Jingle Bells," you ride in a one-horse open this.', answer: "What is a sleigh?" },
      { d: 2, clue: "According to the song, Frosty the Snowman's nose was made of this.", answer: "What is a button?" },
      { d: 2, clue: 'Nat King Cole roasts these on an open fire in "The Christmas Song."', answer: "What are chestnuts?" },
      { d: 3, clue: 'In "The Christmas Song," Jack Frost is nipping at this body part.', answer: "What is your nose?" },
      { d: 3, clue: 'In "Let It Snow," the singer doesn\'t care about the weather because the fire is so this.', answer: "What is delightful?" },
      { d: 4, clue: '"Silent Night" was originally written and performed in this European language.', answer: "What is German?" },
      { d: 4, clue: '"Do You Hear What I Hear?" was written during this 1962 international crisis as a plea for peace.', answer: "What is the Cuban Missile Crisis?" },
      { d: 5, clue: "This now-famous Christmas carol was originally written as a Thanksgiving song in 1857.", answer: 'What is "Jingle Bells"?' },
      { d: 5, clue: "This Christmas song, first recorded by Bing Crosby in 1942, is the best-selling single of all time.", answer: 'What is "White Christmas"?' }
    ]
  },
  {
    name: "12 Days of Christmas",
    clues: [
      { d: 1, clue: "On the first day of Christmas, the partridge came perched in this type of fruit tree.", answer: "What is a pear tree?" },
      { d: 1, clue: "The five rings given on the fifth day are described as this shiny color.", answer: "What is gold (golden)?" },
      { d: 2, clue: "On the second day, my true love gave me two of these birds.", answer: "What are turtle doves?" },
      { d: 2, clue: "On the third day, three hens of this European nationality were given.", answer: "What is French?" },
      { d: 3, clue: 'Seven of these graceful birds were "a-swimming" on the seventh day.', answer: "What are swans?" },
      { d: 3, clue: 'On the sixth day, six of these farm birds were "a-laying."', answer: "What are geese?" },
      { d: 4, clue: "On the ninth day, nine of these women were dancing.", answer: "What are ladies?" },
      { d: 4, clue: 'On the eighth day, eight of these workers were "a-milking."', answer: "What are maids?" },
      { d: 5, clue: "On the twelfth day, twelve of these musicians were drumming.", answer: "What are drummers?" },
      { d: 5, clue: "If you count every individual gift given across all 12 days, the grand total is this number.", answer: "What is 364?" }
    ]
  },
  {
    name: "Yule Fuel",
    clues: [
      { d: 1, clue: "This classic holiday drink is made with milk, cream, sugar, eggs, and often spiked with rum.", answer: "What is eggnog?" },
      { d: 1, clue: "Leaving these two items out for Santa on Christmas Eve is a beloved tradition.", answer: "What are milk and cookies?" },
      { d: 2, clue: "These small, decorated cookies shaped like people are a holiday baking tradition.", answer: "What are gingerbread men?" },
      { d: 2, clue: "This dense, fruit-filled holiday cake has a reputation for being re-gifted year after year.", answer: "What is fruitcake?" },
      { d: 3, clue: "This holiday roast, often spiral-cut and glazed with brown sugar or honey, is a Christmas dinner staple.", answer: "What is ham?" },
      { d: 3, clue: "This warm, spiced drink made from pressed apples is a holiday party favorite.", answer: "What is (hot) apple cider?" },
      { d: 4, clue: "This chocolate dessert, shaped like a wooden log, is a traditional French Christmas treat.", answer: "What is a Yule log (Bûche de Noël)?" },
      { d: 4, clue: "These hook-shaped, red-and-white striped peppermint treats are the most iconic Christmas candy.", answer: "What are candy canes?" },
      { d: 5, clue: 'This warm, spiced wine served at European Christmas markets is known as "glühwein" in German.', answer: "What is mulled wine?" },
      { d: 5, clue: "This dome-shaped Italian Christmas bread, studded with dried fruits and candied orange peel, originated in Milan.", answer: "What is panettone?" }
    ]
  },
  {
    name: "Christmas Movies",
    clues: [
      { d: 1, clue: "In this 1990 film, 8-year-old Kevin McCallister defends his house from two bumbling burglars.", answer: "What is Home Alone?" },
      { d: 1, clue: "This animated Dr. Seuss character tries to steal Christmas from the Whos of Whoville.", answer: "Who is the Grinch?" },
      { d: 2, clue: "This 1983 movie follows Ralphie Parker's desperate quest for a Red Ryder BB gun.", answer: "What is A Christmas Story?" },
      { d: 2, clue: 'This 1946 Frank Capra film features the line, "Every time a bell rings, an angel gets his wings."', answer: "What is It's a Wonderful Life?" },
      { d: 3, clue: "Clark Griswold's holiday plans go hilariously wrong in this 1989 Chevy Chase film.", answer: "What is National Lampoon's Christmas Vacation?" },
      { d: 3, clue: "In this 1994 Tim Allen film, a dad accidentally causes Santa to fall off the roof and must take his place.", answer: "What is The Santa Clause?" },
      { d: 4, clue: "This 2004 animated film features Tom Hanks voicing characters on a magical train headed to the North Pole.", answer: "What is The Polar Express?" },
      { d: 4, clue: "This 1964 stop-motion TV special features Rudolph, Hermey the elf dentist, and the Island of Misfit Toys.", answer: "What is Rudolph the Red-Nosed Reindeer?" },
      { d: 5, clue: "In this 1988 Bruce Willis film — often debated as a Christmas movie — the hero fights terrorists in Nakatomi Plaza on Christmas Eve.", answer: "What is Die Hard?" },
      { d: 5, clue: "This 1966 animated TV special, narrated by Boris Karloff, tells the story of a green creature who hated Christmas.", answer: "What is How the Grinch Stole Christmas?" }
    ]
  },
  {
    name: "Ho Ho Who?",
    clues: [
      { d: 1, clue: "This jolly man in a red suit delivers presents to children around the world on Christmas Eve.", answer: "Who is Santa Claus?" },
      { d: 1, clue: "This red-nosed reindeer guides Santa's sleigh through foggy Christmas Eve weather.", answer: "Who is Rudolph?" },
      { d: 2, clue: 'This snowman, brought to life by a magic silk hat, says "Happy Birthday!" every time he comes alive.', answer: "Who is Frosty the Snowman?" },
      { d: 2, clue: "Santa's wife, often depicted baking cookies at the North Pole, goes by this name.", answer: "Who is Mrs. Claus?" },
      { d: 3, clue: "This green, cave-dwelling creature's heart grew three sizes when he finally understood the meaning of Christmas.", answer: "Who is the Grinch?" },
      { d: 3, clue: 'This Charles Dickens character says "Bah! Humbug!" and is visited by three ghosts on Christmas Eve.', answer: "Who is Ebenezer Scrooge?" },
      { d: 4, clue: "In 'It's a Wonderful Life,' this angel earns his wings by showing George Bailey the value of his life.", answer: "Who is Clarence?" },
      { d: 4, clue: "This wooden soldier toy, featured in a famous Tchaikovsky ballet, battles the Mouse King on Christmas Eve.", answer: "What is the Nutcracker?" },
      { d: 5, clue: "This real 4th-century Greek bishop, known for secret gift-giving, inspired the legend of Santa Claus.", answer: "Who is St. Nicholas?" },
      { d: 5, clue: "In German and Austrian folklore, this horned, demonic figure accompanies St. Nicholas to punish naughty children.", answer: "Who is Krampus?" }
    ]
  }
];

// ── Final Jeopardy Pool ──
const finalJeopardyPool = [
  { clue: "In Japan, eating a bucket of fried chicken from this American fast-food chain on Christmas Day has been a beloved tradition since the 1970s.", answer: "What is KFC?" },
  { clue: "In Australia, Christmas falls during this season, so many families celebrate with barbecues and trips to the beach.", answer: "What is summer?" },
  { clue: "In Venezuela, residents of Caracas have a tradition of traveling to Christmas morning Mass on these wheeled devices — streets are even closed to cars.", answer: "What are roller skates?" },
  { clue: "In the Netherlands, Santa Claus is known by this name and is said to arrive by steamboat from Spain each November.", answer: "Who is Sinterklaas?" },
  { clue: "In Ethiopia, Christmas is celebrated on January 7th and is known by this name, with everyone wearing traditional white clothing to church.", answer: "What is Ganna?" }
];

// ══════════════════════════════════════════════
// GAME STATE
// ══════════════════════════════════════════════
let teams = [];
let currentClue = null;
let currentWager = 0;
let dailyDoubles = new Set();
let usedTiles = new Set();
let activeCategories = []; // 8 categories with 5 selected clues each
let finalClue = null;
let activeTeam = -1; // -1 = no one selected
let timerInterval = null;
let timerSeconds = 0;

const VALUES = [200, 400, 600, 800, 1000];
const TIMER_DURATION = 20;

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

function buildActiveCategories() {
  // Randomly pick 5 of the 8 categories each game
  const picked = shuffle(categoryPool).slice(0, 5);
  activeCategories = picked.map(cat => {
    const selected = [];
    for (let d = 1; d <= 5; d++) {
      const tier = cat.clues.filter(c => c.d === d);
      const pick = tier[Math.floor(Math.random() * tier.length)];
      selected.push({ value: VALUES[d - 1], clue: pick.clue, answer: pick.answer });
    }
    return { name: cat.name, clues: selected };
  });
}

function placeDailyDoubles() {
  dailyDoubles.clear();
  const positions = [];
  const numCats = activeCategories.length;
  for (let c = 0; c < numCats; c++) {
    for (let r = 1; r < 5; r++) { // $400–$1000 only
      positions.push(`${c}-${r}`);
    }
  }
  const shuffled = shuffle(positions);
  // Pick 2, not in the same category
  dailyDoubles.add(shuffled[0]);
  const cat1 = shuffled[0].split('-')[0];
  for (let i = 1; i < shuffled.length; i++) {
    if (shuffled[i].split('-')[0] !== cat1) {
      dailyDoubles.add(shuffled[i]);
      break;
    }
  }
}

function pickFinalClue() {
  finalClue = finalJeopardyPool[Math.floor(Math.random() * finalJeopardyPool.length)];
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

function startGame() {
  const inputs = document.querySelectorAll('#team-inputs input');
  teams = [];
  inputs.forEach(input => {
    const name = input.value.trim() || `Team ${teams.length + 1}`;
    teams.push({ name, score: 0 });
  });
  document.getElementById('setup-overlay').classList.add('hidden');
  buildActiveCategories();
  placeDailyDoubles();
  pickFinalClue();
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
  activeTeam = activeTeam === i ? -1 : i; // toggle off if same team clicked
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
  renderScoreboard();
  highlightTeamCard(teamIndex, true);
  setTimeout(() => closeClue(), 800);
}

function penalizeTeam(teamIndex) {
  if (!currentClue) return;
  const amount = currentClue.isDD ? currentWager : currentClue.value;
  teams[teamIndex].score -= amount;
  renderScoreboard();
  highlightTeamCard(teamIndex, false);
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
let fjStep = 'wager'; // wager → clue → answer → score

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
      <div class="fj-category">Christmas Around the World</div>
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
      <div class="fj-category">Christmas Around the World</div>
      <div class="fj-clue">${finalClue.clue}</div>
      <p style="color:#8899bb; margin-bottom:16px;">Give the teams time to write their answers...</p>
      <button class="btn-fj" onclick="fjRevealAnswer()">Reveal Answer</button>
    `;
    return;
  }

  if (fjStep === 'answer') {
    screen.innerHTML = `
      <div class="fj-title">Final Jeopardy!</div>
      <div class="fj-category">Christmas Around the World</div>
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
      <button class="btn-fj-secondary" onclick="closeFinalJeopardy()">End Game</button>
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
