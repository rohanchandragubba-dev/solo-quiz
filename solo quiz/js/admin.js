/* admin.js — Admin panel logic for MindSpace */

// Default Admin Password: "monarch"
const ADMIN_PASS = "monarch";

/**
 * Validates the admin password and unlocks the panel.
 */
function adminLogin() {
    const passInput = document.getElementById('admin-pass');
    const loginCard = document.getElementById('admin-login-card');
    const adminPanel = document.getElementById('admin-panel');

    if (passInput.value === ADMIN_PASS) {
        showNotification('Access Granted. Welcome, Monarch.', 'success');
        loginCard.classList.add('hidden');
        adminPanel.classList.remove('hidden');
        
        // Initialize Panel Data
        populateAdminTopics();
        renderAdminQuestions();
    } else {
        showNotification('Access Denied. Incorrect credentials.', 'error');
        // Add a small shake effect to the card
        loginCard.classList.add('shake');
        setTimeout(() => loginCard.classList.remove('shake'), 500);
    }
}

/**
 * Fills the topic dropdowns in the admin panel.
 */
function populateAdminTopics() {
    const topicSelect = document.getElementById('admin-topic');
    const filterSelect = document.getElementById('admin-filter-topic');
    
    if (!topicSelect || !filterSelect) return;

    // Reset
    topicSelect.innerHTML = '';
    filterSelect.innerHTML = '<option value="">All Topics</option>';

    TOPICS.forEach(topic => {
        const option = `<option value="${topic.id}">${topic.name}</option>`;
        topicSelect.innerHTML += option;
        filterSelect.innerHTML += option;
    });
}

/**
 * Adds a new question to the custom question bank.
 */
function addQuestion() {
    const topicId = document.getElementById('admin-topic').value;
    const qText = document.getElementById('admin-q-text').value;
    const optA = document.getElementById('admin-opt-a').value;
    const optB = document.getElementById('admin-opt-b').value;
    const optC = document.getElementById('admin-opt-c').value;
    const optD = document.getElementById('admin-opt-d').value;
    const correctIdx = parseInt(document.getElementById('admin-correct').value);
    const explanation = document.getElementById('admin-explanation').value;

    // Validation
    if (!qText || !optA || !optB || !optC || !optD) {
        showNotification('All fields (except explanation) are required.', 'error');
        return;
    }

    const newQuestion = {
        id: 'custom_' + Date.now(),
        topicId: topicId,
        q: qText,
        opts: [optA, optB, optC, optD],
        ans: correctIdx,
        exp: explanation || "System data provided no additional context.",
        builtin: false
    };

    const custom = getCustomQuestions();
    custom.push(newQuestion);
    saveCustomQuestions(custom);

    showNotification('Question added to the Vault.', 'success');
    
    // Reset Form
    document.getElementById('admin-q-text').value = '';
    document.getElementById('admin-opt-a').value = '';
    document.getElementById('admin-opt-b').value = '';
    document.getElementById('admin-opt-c').value = '';
    document.getElementById('admin-opt-d').value = '';
    document.getElementById('admin-explanation').value = '';

    renderAdminQuestions();
}

/**
 * Renders the question bank for viewing and deletion.
 */
function renderAdminQuestions() {
    const filterTopic = document.getElementById('admin-filter-topic').value;
    const searchQuery = document.getElementById('admin-search-q').value.toLowerCase();
    const listContainer = document.getElementById('admin-questions-list');
    const statsContainer = document.getElementById('admin-q-stats');

    if (!listContainer) return;

    // Collate all questions
    let allQuestions = [];
    TOPICS.forEach(t => {
        allQuestions = allQuestions.concat(getQuestionsForTopic(t.id));
    });

    // Filter
    const filtered = allQuestions.filter(q => {
        const matchesTopic = !filterTopic || q.topicId === filterTopic;
        const matchesSearch = !searchQuery || q.q.toLowerCase().includes(searchQuery);
        return matchesTopic && matchesSearch;
    });

    statsContainer.textContent = `${filtered.length} questions found`;

    if (filtered.length === 0) {
        listContainer.innerHTML = '<div class="empty-state">No questions found matching criteria.</div>';
        return;
    }

    listContainer.innerHTML = filtered.map(q => `
        <div class="admin-q-item ${q.builtin ? 'builtin' : 'custom'}">
            <div class="admin-q-info">
                <span class="q-topic-tag">${q.topicId.toUpperCase()}</span>
                <span class="q-type-tag">${q.builtin ? 'CORE' : 'CUSTOM'}</span>
                <p>${q.q}</p>
            </div>
            ${!q.builtin ? `<button class="btn-danger btn-sm" onclick="deleteQuestion('${q.id}')">🗑</button>` : ''}
        </div>
    `).join('');
}

/**
 * Removes a custom question.
 */
function deleteQuestion(id) {
    if (!confirm('Are you sure you want to remove this question from the System?')) return;

    let custom = getCustomQuestions();
    custom = custom.filter(q => q.id !== id);
    saveCustomQuestions(custom);

    showNotification('Question purged from system.', 'success');
    renderAdminQuestions();
}

/**
 * Exports all local data as a JSON file.
 */
function exportData() {
    const data = {
        hunter: DB.get('currentHunter'),
        custom_questions: getCustomQuestions(),
        attempts: getAttempts(),
        export_date: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mindspace_system_dump_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showNotification('System data exported successfully.', 'success');
}

/**
 * Clears only the hunter attempt logs.
 */
function clearAllAttempts() {
    if (!confirm('This will wipe all leaderboard history. Proceed?')) return;
    saveAttempts([]);
    showNotification('Hunter logs cleared.', 'success');
}

/**
 * Factory reset of the entire system.
 */
function resetSystem() {
    if (!confirm('WARNING: This will delete ALL progress, custom questions, and settings. This cannot be undone.')) return;
    
    // Clear all LocalStorage keys starting with 'mq_'
    Object.keys(localStorage).forEach(key => {
        if (key.startsWith('mq_')) {
            localStorage.removeItem(key);
        }
    });

    showNotification('System Purged. Redirecting...', 'success');
    setTimeout(() => window.location.reload(), 1500);
}
