// app.js — MindSpace Solo Leveling Quiz System
// Core application initializer

(function () {
  'use strict';

  function hideLoadingScreen() {
    var screen = document.getElementById('loading-screen');
    var bar    = document.getElementById('loading-bar');
    if (!screen) return;
    if (bar) bar.style.width = '100%';
    setTimeout(function () {
      screen.style.transition = 'opacity 0.6s ease';
      screen.style.opacity = '0';
      setTimeout(function () { screen.style.display = 'none'; }, 650);
    }, 400);
  }

  function init() {
    // Initialize particles background
    var particlesBg = document.getElementById('particles-bg');
    if (particlesBg) {
      for (var i = 0; i < 40; i++) {
        var dot = document.createElement('div');
        dot.style.cssText = [
          'position:absolute',
          'width:' + (Math.random() * 2 + 1) + 'px',
          'height:' + (Math.random() * 2 + 1) + 'px',
          'background:rgba(168, 85, 247,' + (Math.random() * 0.4 + 0.3) + ')',
          'border-radius:50%',
          'top:' + Math.random() * 100 + '%',
          'left:' + Math.random() * 100 + '%',
          'animation:float ' + (Math.random() * 6 + 4) + 's ease-in-out infinite alternate',
          'box-shadow: 0 0 8px rgba(168, 85, 247, 0.4)'
        ].join(';');
        particlesBg.appendChild(dot);
      }
    }

    // Hide loading screen
    hideLoadingScreen();
  }

  // Run on DOMContentLoaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

// ── Page Navigation ──────────────────────────────────────────
function showPage(pageId) {
  // Close mobile menu if open
  const menu = document.getElementById('top-nav-menu');
  if (menu) menu.classList.remove('active');

  document.querySelectorAll('.page').forEach(function (p) {
    p.classList.remove('active');
  });
  document.querySelectorAll('.nav-link').forEach(function (a) {
    a.classList.remove('active');
  });
  var target = document.getElementById('page-' + pageId);
  if (target) target.classList.add('active');
  var navLink = document.querySelector('[data-page="' + pageId + '"]');
  if (navLink) navLink.classList.add('active');
}

function toggleMobileMenu() {
  const menu = document.getElementById('top-nav-menu');
  if (menu) menu.classList.toggle('active');
}
