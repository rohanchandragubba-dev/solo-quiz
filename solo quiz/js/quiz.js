// quiz.js — Quiz engine for MindSpace

let timerInterval;

function initQuiz() {
  const diff = DIFFICULTY_SETTINGS[AppState.selectedDifficulty || 'normal'];
  const topicIds = AppState.selectedTopics || [];
  
  let pool = [];
  topicIds.forEach(tId => {
    pool = pool.concat(getQuestionsForTopic(tId));
  });
  
  // Shuffle combined pool and pick 15
  pool.sort(() => Math.random() - 0.5);
  AppState.quizQuestions = pool.slice(0, 15);
  
  if (AppState.quizQuestions.length === 0) {
    showSystemAlert('DUNGEON EMPTY', 'No trials available in these dimensional rifts.');
    return;
  }
  
  AppState.quizActive = true;
  AppState.quizCurrentIdx = 0;
  AppState.quizScore = 0;
  AppState.quizTimeLeft = diff.time;
  
  // Update Header Labels
  let topicNameStr = "Mixed Rift";
  let topicColorStr = "#c084fc"; // purple-light
  let topicIconStr = "🌌";
  
  if (topicIds.length === 1) {
    const topicObj = TOPICS.find(t => t.id === topicIds[0]);
    if (topicObj) {
      topicNameStr = topicObj.name;
      topicColorStr = topicObj.color;
      topicIconStr = topicObj.icon;
    }
  } else if (topicIds.length > 1) {
    topicNameStr = `Dimensional Rift (${topicIds.length})`;
  }
  
  document.getElementById('quiz-topic-label').innerHTML = `<span style="color:${topicColorStr}">${topicIconStr} ${topicNameStr}</span>`;
  document.getElementById('quiz-hunter-label').textContent = `${AppState.currentHunter.name} [${AppState.currentHunter.rank}]`;
  
  // Trigger 3D Gate Animation
  if (window.DungeonGate) {
      const difficulty = AppState.selectedDifficulty || 'normal';
      DungeonGate.play(difficulty).then(() => {
          document.getElementById('quiz-setup-area').style.display = 'none';
          document.getElementById('quiz-play-area').style.display = 'block';
          showPage('quiz');
          renderQuestion();
          startTimer();
      });
  } else {
      document.getElementById('quiz-setup-area').style.display = 'none';
      document.getElementById('quiz-play-area').style.display = 'block';
      showPage('quiz');
      renderQuestion();
      startTimer();
  }
}

function renderQuestion() {
  const qIdx = AppState.quizCurrentIdx;
  const q = AppState.quizQuestions[qIdx];
  const total = AppState.quizQuestions.length;
  
  // counters and progress
  document.getElementById('quiz-q-counter').textContent = `${qIdx + 1} / ${total}`;
  document.getElementById('quiz-progress-fill').style.width = `${((qIdx) / total) * 100}%`;
  
  // score
  document.getElementById('quiz-live-score').textContent = AppState.quizScore;
  document.getElementById('quiz-live-total').textContent = total;
  
  // ui text
  document.getElementById('q-number').textContent = `Question ${qIdx + 1}`;
  document.getElementById('q-text').textContent = q.q;
  
  // Hide feedback, skip shows
  document.getElementById('feedback-overlay').classList.add('hidden');
  document.getElementById('skip-btn').style.display = 'inline-block';
  document.getElementById('next-btn').style.display = 'none';

  const optsHtml = q.opts.map((opt, i) => `
    <div class="opt-card option-btn" id="opt-${i}" onclick="submitAnswer(${i})">
      <div class="topic-radio" style="position:relative; top:auto; left:auto; margin-right: 0.5rem; flex-shrink: 0;"></div>
      <div class="opt-letter option-letter">${String.fromCharCode(65 + i)}</div>
      <div class="opt-text">${opt}</div>
    </div>
  `).join('');
  document.getElementById('options-grid').innerHTML = optsHtml;
}

function submitAnswer(selectedIdx) {
  if (!AppState.quizActive) return;
  AppState.quizActive = false; // Lock out further clicks
  
  const q = AppState.quizQuestions[AppState.quizCurrentIdx];
  const isCorrect = selectedIdx === q.ans;
  
  const optionCards = document.querySelectorAll('.opt-card');
  optionCards.forEach(c => c.style.pointerEvents = 'none'); // disable all
  
  // Highlight correctness
  if (selectedIdx >= 0) {
    optionCards[selectedIdx].classList.add(isCorrect ? 'opt-correct' : 'opt-wrong');
  }
  optionCards[q.ans].classList.add('opt-correct'); // always show correct
  
  if (isCorrect) AppState.quizScore++;
  document.getElementById('quiz-live-score').textContent = AppState.quizScore;
  
  // Show Feedback Box
  const feedback = document.getElementById('feedback-overlay');
  const icon = document.getElementById('feedback-icon');
  const msg = document.getElementById('feedback-msg');
  const exp = document.getElementById('feedback-explanation');
  
  feedback.classList.remove('hidden');
  if (isCorrect) {
    icon.textContent = '✓';
    icon.style.color = '#4ade80';
    msg.textContent = 'Correct!';
    msg.style.color = '#4ade80';
  } else {
    icon.textContent = '✗';
    icon.style.color = '#f87171';
    msg.textContent = 'System Override — Overruled!';
    msg.style.color = '#f87171';
  }
  exp.textContent = q.exp || '';
  
  // Show Next Button
  document.getElementById('skip-btn').style.display = 'none';
  document.getElementById('next-btn').style.display = 'inline-block';
}

function skipQuestion() {
  submitAnswer(-1); // Check as wrong
}

function nextQuestion() {
  const qCard = document.getElementById('question-card');
  if (qCard) {
    qCard.classList.remove('float-in-up');
    qCard.classList.add('float-out-up');
  }

  setTimeout(() => {
    AppState.quizActive = true;
    AppState.quizCurrentIdx++;
    
    if (AppState.quizCurrentIdx >= AppState.quizQuestions.length) {
      if (qCard) qCard.classList.remove('float-out-up');
      finishQuiz();
    } else {
      renderQuestion();
      if (qCard) {
        qCard.classList.remove('float-out-up');
        qCard.classList.add('float-in-up');
      }
    }
  }, 400);
}

function startTimer() {
  clearInterval(timerInterval);
  const diff = DIFFICULTY_SETTINGS[AppState.selectedDifficulty || 'normal'];
  const maxTime = diff.time;
  
  const ring = document.getElementById('timer-ring');
  const text = document.getElementById('timer-text');
  
  timerInterval = setInterval(() => {
    AppState.quizTimeLeft--;
    
    // Update Text
    const m = Math.floor(AppState.quizTimeLeft / 60);
    const s = AppState.quizTimeLeft % 60;
    text.textContent = `${m}:${s < 10 ? '0' : ''}${s}`;
    
    // Update Ring (163.4 is dasharray length approx)
    const pct = AppState.quizTimeLeft / maxTime;
    ring.style.strokeDashoffset = 163.4 - (163.4 * pct);
    
    if (AppState.quizTimeLeft <= 10) {
      ring.style.stroke = '#ef4444'; // turn red
    } else {
      ring.style.stroke = '#00f3ff'; // cyan
    }
    
    if (AppState.quizTimeLeft <= 0) {
      clearInterval(timerInterval);
      showSystemAlert('TIME EXPIRED', 'The temporal gate has collapsed.');
      finishQuiz();
    }
  }, 1000);
}

function finishQuiz() {
  clearInterval(timerInterval);
  AppState.quizActive = false;
  
  const total = AppState.quizQuestions.length;
  const score = AppState.quizScore;
  const percentage = Math.round((score / total) * 100);
  
  const hunter = AppState.currentHunter;
  
  let tName = "Mixed Rift";
  let tIdCombined = "mixed";
  if (AppState.selectedTopics.length === 1) {
    const t = TOPICS.find(t => t.id === AppState.selectedTopics[0]);
    tName = t.name;
    tIdCombined = t.id;
  } else {
    tName = `Combined Rift (${AppState.selectedTopics.length})`;
    tIdCombined = AppState.selectedTopics.join(',');
  }
  
  const diff = DIFFICULTY_SETTINGS[AppState.selectedDifficulty || 'normal'];
  
  // XP Calculation
  const xpGained = Math.round((score * 10) * diff.multiplier);
  hunter.totalXp += xpGained;
  hunter.xp += xpGained;
  
  // Points Calculation
  const totalTimeSpent = diff.time - AppState.quizTimeLeft;
  const avgTime = parseFloat((totalTimeSpent / total).toFixed(2));
  const totalPoints = Math.max(0, Math.round((score * 100) + (diff.multiplier * 10) - (avgTime * 2)));

  const attempt = {
    date: new Date().toISOString(),
    hunterId: hunter.id,
    hunterName: hunter.name,
    hunterRank: hunter.rank,
    topicId: tIdCombined,
    topicName: tName,
    difficulty: AppState.selectedDifficulty,
    score: score,
    total: total,
    percentage: percentage,
    totalPoints: totalPoints,
    xpGained: xpGained
  };
  
  addAttempt(attempt);
  if (window.DB_SERVICE && window.DB_SERVICE.saveAttemptToCloud) {
    window.DB_SERVICE.saveAttemptToCloud(attempt);
  }
  
  // Check Rank Up
  const nextRank = checkRankUp(hunter);
  if (nextRank) {
    if (typeof addNotification === 'function') {
      addNotification(`AWAKING ALERT: You have arisen to ${nextRank}-RANK!`, 'success');
    }
    hunter.rank = nextRank;
    hunter.xp = 0; // reset local XP
  }
  
  updateHunter(hunter);
  DB.set('currentHunter', hunter);
  updateSidebarHunter();
  
  // Reset UI views for the next run
  document.getElementById('quiz-setup-area').style.display = 'block';
  document.getElementById('quiz-play-area').style.display = 'none';
  
  // Show Results Page
  showResults(attempt, nextRank);
}

function showResults(attempt, rankUp) {
  showPage('results');
  
  const card = document.getElementById('last-result-card');
  card.classList.remove('hidden');
  
  document.getElementById('res-hunter-name').textContent = attempt.hunterName;
  document.getElementById('res-topic').innerHTML = `${attempt.topicName}`;
  document.getElementById('res-score').textContent = `${attempt.score} / ${attempt.total}`;
  document.getElementById('res-rank').innerHTML = `<span class="rank-badge rank-${attempt.hunterRank}">${attempt.hunterRank}</span>`;
  document.getElementById('res-xp').textContent = `+${attempt.xpGained} XP`;
  
  const pctEl = document.getElementById('result-pct');
  pctEl.textContent = `${attempt.percentage}%`;
  
  // Ring animation
  const circle = document.getElementById('result-circle-fill');
  setTimeout(() => {
    circle.style.strokeDashoffset = 314 - (314 * (attempt.percentage / 100));
    circle.style.stroke = attempt.percentage >= 75 ? '#4ade80' : attempt.percentage >= 50 ? '#f59e0b' : '#f87171';
  }, 100);
  
  if (rankUp) {
    showSystemAlert('RANK UPGRADE', `The System acknowledges your growth. You are now a [${rankUp}-RANK] Hunter.`);
  }
}

// ── KEYBOARD SUPPORT ─────────────────────────────────────────────
document.addEventListener('keydown', function(e) {
  // Only handle if quiz page is active
  const quizPage = document.getElementById('page-quiz');
  if (!quizPage || !quizPage.classList.contains('active')) return;

  const feedbackVisible = !document.getElementById('feedback-overlay').classList.contains('hidden');

  // Case 1: Post-answer feedback is visible -> Enter proceeds
  if (feedbackVisible) {
    if (e.key === 'Enter') {
      nextQuestion();
    }
    return;
  }

  // Case 2: During active question -> 1-4 or A-D selects answer
  if (AppState.quizActive) {
    const key = e.key.toLowerCase();
    if (key >= '1' && key <= '4') {
      submitAnswer(parseInt(key) - 1);
    } else if (key === 'a') {
      submitAnswer(0);
    } else if (key === 'b') {
      submitAnswer(1);
    } else if (key === 'c') {
      submitAnswer(2);
    } else if (key === 'd') {
      submitAnswer(3);
    }
  }
});

window.exitQuiz = function() {
  if (confirm("System Warning: Abandoning this raid will result in zero XP and the loss of all progress. Do you wish to retreat?")) {
    clearInterval(timerInterval);
    AppState.quizActive = false;
    document.getElementById('quiz-setup-area').style.display = 'block';
    document.getElementById('quiz-play-area').style.display = 'none';
    showPage('quiz');
  }
};
