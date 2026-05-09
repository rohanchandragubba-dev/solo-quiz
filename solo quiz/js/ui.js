// ui.js — UI helpers for MindSpace

// ── HUNTER UI HELPERS ──────────────────────────────────────────

function updateSidebarHunter() {
  const h = AppState.currentHunter;
  const nameEl = document.getElementById('tn-hunter-name');
  const rankEl = document.getElementById('tn-hunter-rank');
  const avatarEl = document.getElementById('tn-hunter-avatar');
  const xpBar = document.getElementById('tn-xp-fill');

  if (h) {
    if (nameEl) nameEl.textContent = h.name;
    if (rankEl) rankEl.textContent = h.rank + '-RANK';
    if (avatarEl) avatarEl.textContent = h.name.charAt(0).toUpperCase();

    // XP calculation
    const currentRankXpLimit = RANK_XP[h.rank] || 100;
    const progress = Math.min((h.xp / currentRankXpLimit) * 100, 100);
    if (xpBar) xpBar.style.width = progress + '%';
    
    // Update Dungeon Entrance Status if visible
    updateDungeonStatus(h);
  } else {
    if (nameEl) nameEl.textContent = 'Guest';
    if (rankEl) rankEl.textContent = 'E-RANK';
    if (avatarEl) avatarEl.textContent = '?';
    if (xpBar) xpBar.style.width = '0%';
  }
}

function updateDungeonStatus(h) {
  const nameEl = document.getElementById('qb-status-name');
  const rankEl = document.getElementById('qb-status-rank');
  const progressEl = document.getElementById('qb-rank-progress-text');

  if (nameEl) nameEl.textContent = h.name;
  if (rankEl) rankEl.innerHTML = `Rank: <span class="rank-badge rank-${h.rank}">${h.rank}</span>`;
  
  const prog = getRankProgressInfo(h);
  if (progressEl) {
    if (prog) {
      progressEl.innerHTML = `PROGRESS TO ${prog.nextRank}-RANK:<br>${prog.current} / ${prog.needed} GATES CLEARED`;
    } else {
      progressEl.innerHTML = "MAX RANK REACHED<br>SHADOW MONARCH";
    }
  }
}

// Global System Alert UI helper
function showSystemAlert(title, msg) {
  const overlay = document.getElementById('system-alert-overlay');
  const titleEl = document.getElementById('system-alert-title');
  const msgEl = document.getElementById('system-alert-msg');
  const btn = document.getElementById('system-alert-confirm');
  
  if (overlay && titleEl && msgEl) {
    titleEl.textContent = title;
    msgEl.innerHTML = msg;
    overlay.classList.remove('hidden');
    
    if (btn) {
      btn.onclick = function() { overlay.classList.add('hidden'); };
    }
  } else {
    alert(title + '\n' + msg);
  }
}

// ── LEADERBOARD ────────────────────────────────────────────────────
async function renderLeaderboard(filterRank = 'all') {
  const listEl = document.getElementById('leaderboard-list');
  if (!listEl) return;

  listEl.innerHTML = '<div class="loading-spinner">📡 Syncing with Guild Vault...</div>';

  let hunters = [];
  if (window.DB_SERVICE && window.DB_SERVICE.getGlobalLeaderboard) {
    hunters = await window.DB_SERVICE.getGlobalLeaderboard();
  } else {
    // Fallback to local hunters
    hunters = typeof getHunters === 'function' ? getHunters() : [];
    // Sort by totalXp desc
    hunters.sort((a,b) => (b.totalXp || 0) - (a.totalXp || 0));
  }

  if (hunters.length === 0) {
    listEl.innerHTML = '<div class="empty-state">No hunters have recorded glory yet. Clear a dungeon to begin your legend!</div>';
    return;
  }

  const filtered = filterRank === 'all' ? hunters : hunters.filter(h => h.rank === filterRank);

  listEl.innerHTML = filtered.map((h, i) => `
    <div class="lb-item animate-item" style="animation-delay: ${i * 0.05}s">
      <div class="lb-rank ${i === 0 ? 'gold' : i === 1 ? 'silver' : i === 2 ? 'bronze' : ''}">${i + 1}</div>
      <div class="lb-info">
        <div style="display:flex; align-items:center; gap:8px;">
          <span class="rank-badge rank-${h.rank}">${h.rank}</span>
          <span class="lb-name">${h.name}</span>
        </div>
      </div>
      <div class="lb-score">
        <div class="lb-xp">${h.totalXp.toLocaleString()}</div>
        <div class="lb-pct">XP</div>
      </div>
    </div>
  `).join('');
}

function filterLeaderboard(rank, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderLeaderboard(rank);
}

// ── INIT ON LOAD ──────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function() {
  updateSidebarHunter();
  renderTopicsGrid();
  renderLeaderboard(); // Load global rankings
  
  // Populate profile inputs if they exist
  const profileInput = document.getElementById('profile-name-input');
  const profilePass  = document.getElementById('profile-pass-input');
  if (AppState.currentHunter) {
    if (profileInput) profileInput.value = AppState.currentHunter.name;
    if (profilePass)  profilePass.value  = AppState.currentHunter.password || '';
  }
});

// ── PROFILE LOGIC ──────────────────────────────────────────────────
window.updateHunterName = function() {
  const input = document.getElementById('profile-name-input');
  const passInput = document.getElementById('profile-pass-input');
  
  if (!input || !input.value.trim()) {
    if (window.addNotification) window.addNotification('Hunter name cannot be empty.', 'danger');
    return;
  }

  const newName = input.value.trim();
  const newPass = passInput ? passInput.value : '';
  
  AppState.currentHunter.name = newName;
  AppState.currentHunter.password = newPass;
  
  // Save to local storage
  DB.set('currentHunter', AppState.currentHunter);
  
  // Update UI components
  updateSidebarHunter();
  
  if (window.addNotification) {
    window.addNotification('Identity Registered. Arise, ' + newName + '.', 'success');
  } else {
    alert('Identity Registered: ' + newName);
  }
};

// ── QUEST BOARD ────────────────────────────────────────────────────
function renderTopicsGrid() {
  const grid = document.getElementById('topics-grid');
  if (!grid) return;

  // Render Select All button if missing
  const container = document.querySelector('#enter-dungeon .section-header');
  if (container && !document.getElementById('select-all-topics-btn')) {
    const btn = document.createElement('button');
    btn.id = 'select-all-topics-btn';
    btn.className = 'btn-secondary btn-sm';
    btn.style.marginLeft = '1rem';
    btn.textContent = '⚡ SELECT ALL';
    btn.onclick = (e) => {
      e.stopPropagation();
      AppState.selectedTopics = TOPICS.map(t => t.id);
      DB.set('selectedTopics', AppState.selectedTopics);
      renderTopicsGrid();
    };
    container.appendChild(btn);
  }

  // If the grid already has items, just update their classes instead of rebuilding HTML
  if (grid.children.length === TOPICS.length) {
    TOPICS.forEach((t, i) => {
      const card = grid.children[i];
      const isSelected = AppState.selectedTopics && AppState.selectedTopics.includes(t.id);
      
      if (isSelected) {
        card.classList.add('selected');
        card.style.border = `1px solid ${t.color}`;
        card.querySelector('.gate-selected-text').style.opacity = '1';
      } else {
        card.classList.remove('selected');
        card.style.border = `1px solid rgba(0, 195, 255, 0.2)`;
        card.querySelector('.gate-selected-text').style.opacity = '0';
      }
    });
    return;
  }

  // Initial rendering logic
  grid.innerHTML = TOPICS.map((t, i) => {
    const qCount = getQuestionCountForTopic(t.id);
    const isSelected = AppState.selectedTopics && AppState.selectedTopics.includes(t.id);
    
    return `
      <div class="topic-card ${isSelected ? 'selected' : ''} animate-item" 
           style="border:1px solid ${isSelected ? t.color : 'rgba(0, 195, 255, 0.2)'}; 
                  background: rgba(3, 7, 18, 0.95); 
                  padding: 2rem; 
                  display: flex; 
                  flex-direction: column; 
                  align-items: center; 
                  cursor: pointer; 
                  transition: all 0.3s;
                  animation-delay: ${i * 0.05}s;" 
           onclick="selectTopic('${t.id}')"
           data-topic-id="${t.id}">
        <div class="topic-radio"></div>
        <div style="font-size:3.5rem; margin-bottom:0.75rem; filter: drop-shadow(0 0 10px ${t.color}44); pointer-events: none;">${t.icon}</div>
        <h3 style="font-size:1.4rem; color:#e2d9f3; margin-bottom:0.5rem; font-family:'Exo 2', sans-serif; font-weight:800; text-transform:uppercase; letter-spacing:0.1em; text-align:center; pointer-events: none;">${t.name}</h3>
        <div style="font-size:1.0rem; color:#9ca3af; font-family:'Exo 2', sans-serif; font-weight:500; letter-spacing:0.05em; pointer-events: none;">${qCount} LOADED</div>
        <div class="gate-selected-text" style="margin-top:0.75rem; color:${t.color}; font-size:1rem; font-weight:800; letter-spacing: 0.15em; text-transform:uppercase; transition: opacity 0.3s; opacity: ${isSelected ? 1 : 0}; pointer-events: none;">GATE SELECTED</div>
      </div>
    `;
  }).join('');
}

function selectTopic(topicId) {
  if (!AppState.selectedTopics) AppState.selectedTopics = [];
  const idx = AppState.selectedTopics.indexOf(topicId);
  
  if (idx !== -1) {
    AppState.selectedTopics.splice(idx, 1);
  } else {
    AppState.selectedTopics.push(topicId);
  }
  
  DB.set('selectedTopics', AppState.selectedTopics);
  renderTopicsGrid();
}

// ── OTHER STUBS ──────────────────────────────────────────────────
function onHunterSelect() {}
window.selectDifficulty = function(diff) {
  console.log("System: Switching difficulty to " + diff);
  document.querySelectorAll('.diff-option').forEach(function(el){ el.classList.remove('active'); });
  var el = document.querySelector('[data-diff="' + diff + '"]');
  if (el) el.classList.add('active');
  AppState.selectedDifficulty = diff;
  DB.set('selectedDifficulty', diff);
};

function startDungeon() { 
  if (!AppState.currentHunter) {
    showSystemAlert('ACCESS DENIED', 'Please select or awaken a Hunter first.');
    return;
  }
  if (!AppState.selectedTopics || AppState.selectedTopics.length === 0) {
    showSystemAlert('INCOMPLETE PARAMETERS', 'You must select at least one Topic from the Dungeon Entrance.');
    return;
  }
  
  // All good, initialize Quiz
  if (typeof initQuiz === 'function') {
    initQuiz();
  } else {
    showSystemAlert('SYSTEM LOCKED', 'Quiz Module missing or not implemented.');
  }
}

// Functions moved/implemented in quiz.js or admin.js

async function loadPerformance() {
  // Auto display current hunter from session — no dropdown needed
  const hunter = AppState.currentHunter || getHunters()[0] || null;
  
  const nameEl  = document.getElementById('perf-hunter-display-name');
  const rankEl  = document.getElementById('perf-hunter-display-rank');
  if (nameEl && hunter) nameEl.textContent = hunter.name;
  if (rankEl && hunter) rankEl.textContent  = hunter.rank || 'E';
  
  if (!hunter) {
    ['perf-total-attempts','perf-avg-score','perf-high-score','perf-low-score'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = id.includes('score') ? '0%' : '0';
    });
    return;
  }

  let allAttempts = getAttempts ? getAttempts() : DB.get('attempts', []);
  const attempts  = allAttempts.filter(a => a.hunterId === hunter.id);
  
  const totAtt  = document.getElementById('perf-total-attempts');
  const avgSc   = document.getElementById('perf-avg-score');
  const highSc  = document.getElementById('perf-high-score');
  const lowSc   = document.getElementById('perf-low-score');
  
  if (!attempts.length) {
    if (totAtt) totAtt.textContent = '0';
    if (avgSc)  avgSc.textContent  = '0%';
    if (highSc) highSc.textContent = '0%';
    if (lowSc)  lowSc.textContent  = '0%';
    const tb = document.getElementById('topic-breakdown');
    if (tb) tb.innerHTML = '<div class="empty-state">No dungeon data available yet.</div>';
    if (window.renderCharts) window.renderCharts([], [], { labels: [], data: [] });
    return;
  }

  let totalPct = 0, maxPct = -1, minPct = 101;
  const topicMap = {};
  attempts.forEach(a => {
    totalPct += a.percentage;
    maxPct = Math.max(maxPct, a.percentage);
    minPct = Math.min(minPct, a.percentage);
    if (!topicMap[a.topicId]) topicMap[a.topicId] = { name: a.topicName, sum: 0, count: 0, highest: 0 };
    topicMap[a.topicId].sum     += a.percentage;
    topicMap[a.topicId].count   += 1;
    topicMap[a.topicId].highest  = Math.max(topicMap[a.topicId].highest, a.percentage);
  });

  if (totAtt) totAtt.textContent = attempts.length;
  if (avgSc)  avgSc.textContent  = Math.round(totalPct / attempts.length) + '%';
  if (highSc) highSc.textContent = maxPct + '%';
  if (lowSc)  lowSc.textContent  = (minPct === 101 ? 0 : minPct) + '%';

  const tb = document.getElementById('topic-breakdown');
  const topicLabels = [], topicAvgs = [];
  let tbHtml = '<div style="display:grid; grid-template-columns:repeat(auto-fill,minmax(200px,1fr)); gap:1rem;">';
  for (const tid in topicMap) {
    const tm = topicMap[tid];
    const avg = Math.round(tm.sum / tm.count);
    topicLabels.push(tm.name); topicAvgs.push(avg);
    tbHtml += `<div style="background:rgba(255,255,255,0.04);padding:1rem;border-radius:8px;border:1px solid rgba(255,255,255,0.1);"><h3 style="font-size:.9rem;margin-bottom:.5rem;">${tm.name}</h3><div style="display:flex;justify-content:space-between;font-size:.8rem;color:#9ca3af;margin-bottom:.25rem;"><span>Attempts:</span><span style="color:#fff;">${tm.count}</span></div><div style="display:flex;justify-content:space-between;font-size:.8rem;color:#9ca3af;margin-bottom:.25rem;"><span>Average:</span><span style="color:#fff;">${avg}%</span></div><div style="display:flex;justify-content:space-between;font-size:.8rem;color:#9ca3af;"><span>Best:</span><span style="color:#4ade80;">${tm.highest}%</span></div></div>`;
  }
  tbHtml += '</div>';
  if (tb) tb.innerHTML = tbHtml;

  if (window.renderCharts) {
    // Check if element is visible enough for ChartJS
    const chartContainer = document.getElementById('score-chart');
    if (chartContainer && chartContainer.offsetParent !== null) {
      const dates  = attempts.map(a => new Date(a.date).toLocaleDateString());
      const scores = attempts.map(a => a.percentage);
      window.renderCharts(dates, scores, { labels: topicLabels, data: topicAvgs });
    } else {
      // Retry in a tick if CSS animation is still revealing it
      requestAnimationFrame(() => {
        const dates  = attempts.map(a => new Date(a.date).toLocaleDateString());
        const scores = attempts.map(a => a.percentage);
        window.renderCharts(dates, scores, { labels: topicLabels, data: topicAvgs });
      });
    }
  }
}



let currentDSATopic = '';
let currentDSAPage = 0;

window.openDSAModal = function(topicKey) {
  currentDSATopic = topicKey;
  currentDSAPage = 0;
  
  const bubbles = document.getElementById('dsa-bubbles');
  const view    = document.getElementById('dsa-enlarged-view');
  
  if (bubbles) bubbles.classList.add('hidden');
  if (view)    { view.classList.remove('hidden'); view.classList.add('active-modal'); }
  
  updateDSAModal();
};

window.updateDSAModal = function() {
  const content = document.getElementById('dsa-modal-content');
  const pageIdx = document.getElementById('dsa-current-page');
  const totalIdx = document.getElementById('dsa-total-pages');
  
  if (!window.DSA_COMPENDIUM) return;
  
  const topicData = window.DSA_COMPENDIUM[currentDSATopic];
  
  // Handle both array and string (legacy) formats
  let pageContent = '';
  let totalPages = 1;
  
  if (Array.isArray(topicData)) {
    pageContent = topicData[currentDSAPage];
    totalPages = topicData.length;
  } else {
    pageContent = topicData || '<p>Notes coming soon to the vault.</p>';
    totalPages = 1;
  }
  
  if (content) content.innerHTML = pageContent;
  if (pageIdx) pageIdx.innerText = currentDSAPage + 1;
  if (totalIdx) totalIdx.innerText = totalPages;
  
  // Update button states
  const prevBtn = document.getElementById('dsa-prev-btn');
  const nextBtn = document.getElementById('dsa-next-btn');
  if (prevBtn) {
    prevBtn.style.opacity = currentDSAPage === 0 ? '0.3' : '1';
    prevBtn.disabled = currentDSAPage === 0;
  }
  if (nextBtn) {
    nextBtn.style.opacity = currentDSAPage === totalPages - 1 ? '0.3' : '1';
    nextBtn.disabled = currentDSAPage === totalPages - 1;
  }

  // Scroll to top
  const card = document.querySelector('.dsa-enlarged-card');
  if (card) card.scrollTop = 0;
};

window.nextDSAPage = function() {
  console.log("SYSTEM: Next Page Requested", { topic: currentDSATopic, current: currentDSAPage });
  if (!currentDSATopic) {
    console.error("SYSTEM ERROR: currentDSATopic is not set");
    return;
  }
  const topicData = window.DSA_COMPENDIUM[currentDSATopic];
  const total = Array.isArray(topicData) ? topicData.length : 1;
  if (currentDSAPage < total - 1) {
    currentDSAPage++;
    window.updateDSAModal();
  } else {
    console.warn("SYSTEM: Already at last page", { current: currentDSAPage, total });
  }
};

window.prevDSAPage = function() {
  console.log("SYSTEM: Prev Page Requested", { topic: currentDSATopic, current: currentDSAPage });
  if (currentDSAPage > 0) {
    currentDSAPage--;
    window.updateDSAModal();
  }
};

/* Dynamic backgrounds handled by app.js showPage function */

window.closeDSAModal = function() {
  const bubbles = document.getElementById('dsa-bubbles');
  const view    = document.getElementById('dsa-enlarged-view');
  if (bubbles) bubbles.classList.remove('hidden');
  if (view)    { view.classList.add('hidden'); view.classList.remove('active-modal'); }
};

// Auto-load performance when page-performance becomes visible
document.addEventListener('DOMContentLoaded', () => {
  AppState.selectedTopics = DB.get('selectedTopics', []);

  // Patch showPage to auto-trigger loadPerformance and background changes
  const _origShowPage = window.showPage;
  if (typeof _origShowPage === 'function') {
    window.showPage = function(page) {
      _origShowPage(page);
      
      // Dynamic Background Switching
      if (page === 'quiz' || page === 'register') {
        // Full brightness Cartenon background — no overlay
        document.body.style.background = "url('images/cartenon-anime-bg-shiny.png') no-repeat center center fixed";
      } else {
        // Earlier Monarch background
        document.body.style.background = "linear-gradient(rgba(10, 5, 25, 0.5), rgba(10, 5, 25, 0.5)), url('images/monarch-bg.png') no-repeat center center fixed";
      }
      document.body.style.backgroundSize = "cover";

      // Remove black background from Hunter Profile card (runs every time page is shown)
      if (page === 'register') {
        setTimeout(function() {
          document.querySelectorAll('#page-register .card').forEach(function(el) {
            el.style.setProperty('background', 'transparent', 'important');
            el.style.setProperty('backdrop-filter', 'none', 'important');
            el.style.setProperty('-webkit-backdrop-filter', 'none', 'important');
            el.style.setProperty('box-shadow', 'none', 'important');
          });
          // Kill the ::before dark panel via injected style
          if (!document.getElementById('register-card-fix')) {
            const s = document.createElement('style');
            s.id = 'register-card-fix';
            s.textContent = '#page-register .card::before, #page-register .card::after { display: none !important; background: transparent !important; }';
            document.head.appendChild(s);
          }
        }, 10);
      }

      if (page === 'performance') setTimeout(loadPerformance, 100);
      
      // Shadow Monarch Inventory Logic
      if (page === 'dsa') {
        document.body.style.background = "#03030a"; // Near black for the inventory
        if (typeof window.initBubbleMap === 'function') window.initBubbleMap();
      }
    };
    
    // Set initial background based on current page
    const currentPage = document.querySelector('.page.active')?.id?.replace('page-', '') || 'home';
    window.showPage(currentPage);
  }
});


