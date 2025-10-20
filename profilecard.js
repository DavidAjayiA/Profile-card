// script.js — robust theme init + time + avatar handlers
(function () {
  const THEME_KEY = 'profile_theme';
  let lastObjectUrl = null;

  document.addEventListener('DOMContentLoaded', () => {
    const html = document.documentElement;
    const toggle = document.getElementById('theme-toggle');
    const timeEl = document.getElementById('user-time');
    const avatarImg = document.querySelector('img[data-testid="test-user-avatar"]');
    const avatarUrlInput = document.getElementById('avatar-url-input');
    const avatarUrlBtn = document.getElementById('avatar-url-button');
    const avatarFileInput = document.getElementById('avatar-file-input');

    // --- THEME INIT ---
    function applyTheme(theme, save = false) {
      if (theme === 'dark') {
        html.setAttribute('data-theme', 'dark');
        toggle.textContent = '☀️ Light Mode';
        toggle.setAttribute('aria-pressed', 'true');
      } else {
        html.removeAttribute('data-theme');
        toggle.textContent = '🌙 Dark Mode';
        toggle.setAttribute('aria-pressed', 'false');
      }
      if (save) localStorage.setItem(THEME_KEY, theme);
    }

    // determine initial theme: saved > prefers-color-scheme > light fallback
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') {
      applyTheme(saved, false);
    } else {
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      applyTheme(prefersDark ? 'dark' : 'light', false);
    }

    // toggle handler
    toggle.addEventListener('click', () => {
      const isDark = html.getAttribute('data-theme') === 'dark';
      applyTheme(isDark ? 'light' : 'dark', true);
    });

// --- TIME ---
const timeE = document.getElementById("user-time");

function updateTime() {
  if (timeE) {
    const now = new Date();
    // Convert to UTC digital format: HH:MM:SS
    const hours = String(now.getUTCHours()).padStart(2, "0");
    const minutes = String(now.getUTCMinutes()).padStart(2, "0");
    const seconds = String(now.getUTCSeconds()).padStart(2, "0");
    timeEl.textContent = `${hours}:${minutes}:${seconds} UTC`;
  }
}

updateTime();
setInterval(updateTime, 1000);

    // --- AVATAR: URL button ---
    if (avatarUrlBtn && avatarUrlInput && avatarImg) {
      avatarUrlBtn.addEventListener('click', () => {
        const url = avatarUrlInput.value && avatarUrlInput.value.trim();
        if (!url) return;
        // revoke previous object URL if any
        if (lastObjectUrl) {
          try { URL.revokeObjectURL(lastObjectUrl); } catch (e) {}
          lastObjectUrl = null;
        }
        avatarImg.src = url;
      });
    }

    // --- AVATAR: file upload ---
    if (avatarFileInput && avatarImg) {
      avatarFileInput.addEventListener('change', (evt) => {
        const file = (evt.target.files && evt.target.files[0]) || null;
        if (!file) return;
        // revoke previous object URL if any
        if (lastObjectUrl) {
          try { URL.revokeObjectURL(lastObjectUrl); } catch (e) {}
        }
        lastObjectUrl = URL.createObjectURL(file);
        avatarImg.src = lastObjectUrl;
      });
    }

    // Accessibility/UX niceties: pressing Enter on URL input triggers Use URL
    if (avatarUrlInput) {
      avatarUrlInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          avatarUrlBtn.click();
        }
      });
    }
  });
})();
