/* ══════════════════════════════════════════════
   DATA.JS — Storage Helpers & State
   ══════════════════════════════════════════════ */

const DB = {
  get(key, def = null) {
    try {
      const v = localStorage.getItem('mq_' + key);
      return v !== null ? JSON.parse(v) : def;
    } catch { return def; }
  },
  set(key, val) {
    try { localStorage.setItem('mq_' + key, JSON.stringify(val)); } catch {}
  },
  del(key) {
    try { localStorage.removeItem('mq_' + key); } catch {}
  }
};

/* ── RANK SYSTEM ── */
const RANKS = ['E', 'D', 'C', 'B', 'A', 'S'];
const RANK_REQUIREMENTS = {
  E: { nextRank: 'D', dungeonsNeeded: 2, minScore: 50,  label: 'Complete 2 dungeons with 50%+' },
  D: { nextRank: 'C', dungeonsNeeded: 3, minScore: 60,  label: 'Complete 3 dungeons with 60%+' },
  C: { nextRank: 'B', dungeonsNeeded: 4, minScore: 65,  label: 'Complete 4 dungeons with 65%+' },
  B: { nextRank: 'A', dungeonsNeeded: 4, minScore: 70,  label: 'Complete 4 dungeons with 70%+' },
  A: { nextRank: 'S', dungeonsNeeded: 5, minScore: 75,  label: 'Complete 5 dungeons with 75%+' },
  S: { nextRank: null, dungeonsNeeded: 0, minScore: 0,  label: 'S-Rank achieved. You are the Shadow Monarch.' }
};

const RANK_COLORS = { E:'#a8a8b3', D:'#4ade80', C:'#60a5fa', B:'#c084fc', A:'#f59e0b', S:'#7c3aed' };
const RANK_XP = { E: 100, D: 200, C: 350, B: 500, A: 750, S: 1000 };

function createHunter(name = 'Guest Hunter', id = null, email = '', password = '') {
  const hunterId = id || 'guest_' + Math.random().toString(36).substr(2, 9);
  return {
    id: hunterId,
    name: name.trim(),
    email: email || '',
    password: password || '',
    rank: 'E',
    xp: 0,
    totalXp: 0,
    dungeonRankProgress: { E:0, D:0, C:0, B:0, A:0, S:0 },
    createdAt: new Date().toISOString()
  };
}

/* ── APP STATE ── */
const AppState = {
  currentHunter: DB.get('currentHunter') || createHunter(),
  selectedTopic: null,
  selectedDifficulty: 'easy',
  quizActive: false,
  quizQuestions: [],
  quizCurrentIdx: 0,
  quizScore: 0,
  quizTimer: null,
  quizTimeLeft: 0,
  quizStartTime: null,
  lastResult: null,
};

// Auto-save initial hunter if new
if (!DB.get('currentHunter')) {
  DB.set('currentHunter', AppState.currentHunter);
}

/* ── HUNTERS DATA ── */
function getHunters() { return DB.get('hunters', []); }
function saveHunters(h) { DB.set('hunters', h); }
function getHunterById(id) { return getHunters().find(h => h.id === id) || null; }
function updateHunter(hunter) {
  const hunters = getHunters();
  const idx = hunters.findIndex(h => h.id === hunter.id);
  if (idx >= 0) { hunters[idx] = hunter; saveHunters(hunters); }
}

/* ── ATTEMPTS DATA ── */
function getAttempts() { return DB.get('attempts', []); }
function saveAttempts(a) { DB.set('attempts', a); }
function addAttempt(attempt) {
  const attempts = getAttempts();
  attempts.unshift(attempt);
  saveAttempts(attempts);
}

/* Check rank progression for a hunter */
function checkRankUp(hunter) {
  const attempts = getAttempts().filter(a => a.hunterId === hunter.id);
  const rankValues = { 'E':0, 'D':1, 'C':2, 'B':3, 'A':4, 'S':5 };
  let bestRank = hunter.rank;

  // Awakening Threshold Logic
  for (let a of attempts) {
    if (a.difficulty === 'hard' && a.percentage >= 95) {
      bestRank = 'S';
    } else if (a.difficulty === 'hard' && a.percentage >= 85 && rankValues[bestRank] < 4) {
      bestRank = 'A';
    } else if (a.difficulty === 'normal' && a.percentage >= 75 && rankValues[bestRank] < 3) {
      bestRank = 'B';
    }
  }

  if (rankValues[bestRank] > rankValues[hunter.rank]) {
    return bestRank;
  }

  // Fallback: Standard progression
  const req = RANK_REQUIREMENTS[hunter.rank];
  if (!req || !req.nextRank) return false;

  const validAttempts = attempts.filter(a => a.hunterRank === hunter.rank && a.percentage >= req.minScore);
  if (validAttempts.length >= req.dungeonsNeeded) {
    return req.nextRank;
  }
  
  return false;
}

function getRankProgressInfo(hunter) {
  const req = RANK_REQUIREMENTS[hunter.rank];
  if (!req || !req.nextRank) return null;
  const qualifying = getAttempts().filter(a =>
    a.hunterId === hunter.id &&
    a.hunterRank === hunter.rank &&
    a.percentage >= req.minScore
  ).length;
  return {
    current: qualifying,
    needed: req.dungeonsNeeded,
    minScore: req.minScore,
    nextRank: req.nextRank,
    label: req.label
  };
}

/* ── TOPICS ── */
const TOPICS = [
  { id: 'arrays',       name: 'Arrays',       icon: '📦', color: '#3b82f6' },
  { id: 'stacks',       name: 'Stacks',        icon: '🗂', color: '#8b5cf6' },
  { id: 'queues',       name: 'Queues',        icon: '🔄', color: '#06b6d4' },
  { id: 'loops',        name: 'Loops',         icon: '🔁', color: '#10b981' },
  { id: 'sorting',      name: 'Sorting',       icon: '🔃', color: '#f59e0b' },
  { id: 'searching',    name: 'Searching',     icon: '🔍', color: '#f97316' },
  { id: 'trees',        name: 'Trees',         icon: '🌳', color: '#22c55e' },
  { id: 'graphs',       name: 'Graphs',        icon: '🕸', color: '#ec4899' },
  { id: 'dp',           name: 'Dynamic Prog.', icon: '🧩', color: '#a855f7' },
  { id: 'hashing',      name: 'Hashing',       icon: '🔑', color: '#ef4444' },
  { id: 'numpy',        name: 'NumPy',         icon: '🔢', color: '#0284c7' },
  { id: 'pandas',       name: 'Pandas',        icon: '🐼', color: '#059669' },
  { id: 'linked_lists', name: 'Linked Lists',  icon: '🔗', color: '#7c3aed' },
  { id: 'recursion',    name: 'Recursion',     icon: '♻', color: '#d97706' },
  { id: 'strings',      name: 'Strings',       icon: '📝', color: '#db2777' },
];

const DIFFICULTY_SETTINGS = {
  easy:   { time: 300, label: 'Easy',   multiplier: 1.0 },
  normal: { time: 180, label: 'Normal', multiplier: 1.5 },
  hard:   { time: 120, label: 'Hard',   multiplier: 2.0 },
};
