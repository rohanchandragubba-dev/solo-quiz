/* ══════════════════════════════════════════════
   NOTIFICATIONS.JS — Alerts and System Messages
   ══════════════════════════════════════════════ */

/**
 * Adds a system notification (toast) and saves to persistent alerts list.
 * @param {string} msg 
 * @param {string} type - 'info', 'success', 'warning', 'danger'
 */
function addNotification(msg, type = 'info') {
  const container = document.getElementById('notification-container');
  if (!container) return;

  // Create Toast
  const toast = document.createElement('div');
  toast.className = `notif-toast notif-${type}`;
  
  const iconMap = { info: '📡', success: '⚔', warning: '⚠', danger: '🔥' };
  
  toast.innerHTML = `
    <div class="notif-icon">${iconMap[type] || '🔔'}</div>
    <div class="notif-content">
      <div class="notif-title">SYSTEM ALERT</div>
      <div class="notif-msg">${msg}</div>
    </div>
  `;

  container.appendChild(toast);

  // Auto-remove toast
  setTimeout(() => {
    toast.classList.add('notif-fade-out');
    setTimeout(() => toast.remove(), 500);
  }, 4000);

  // Save to persistent alerts
  const alerts = DB.get('system_alerts', []);
  alerts.unshift({
    id: Date.now(),
    msg: msg,
    type: type,
    read: false,
    timestamp: new Date().toISOString()
  });
  
  // Keep only last 50
  DB.set('system_alerts', alerts.slice(0, 50));
  
  // Re-render full list if on notifications page
  renderNotificationsList();
}

/**
 * Renders the full list of alerts on the Notifications page.
 */
function renderNotificationsList() {
  const listEl = document.getElementById('notifications-full-list');
  if (!listEl) return;

  const alerts = DB.get('system_alerts', []);
  
  if (alerts.length === 0) {
    listEl.innerHTML = '<div class="empty-state">The dimensional logs are empty.</div>';
    return;
  }

  listEl.innerHTML = alerts.map(a => `
    <div class="notif-full-item animate-item ${a.read ? 'read' : 'unread'}">
      <div class="nf-type-line nf-${a.type}"></div>
      <div class="nf-content">
        <div class="nf-header">
          <span class="nf-time">${new Date(a.timestamp).toLocaleString()}</span>
          ${!a.read ? '<span class="nf-new-badge">NEW</span>' : ''}
        </div>
        <div class="nf-message">${a.msg}</div>
      </div>
    </div>
  `).join('');
}

function markAllRead() {
  const alerts = DB.get('system_alerts', []);
  alerts.forEach(a => a.read = true);
  DB.set('system_alerts', alerts);
  renderNotificationsList();
}

function clearNotifications() {
  DB.set('system_alerts', []);
  renderNotificationsList();
}

// Global scope expose
window.addNotification = addNotification;
window.markAllRead = markAllRead;
window.clearNotifications = clearNotifications;

// Initialize when DOM ready
document.addEventListener('DOMContentLoaded', () => {
    renderNotificationsList();
});
