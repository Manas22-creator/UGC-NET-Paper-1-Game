(() => {
  const key = 'recallQuest.theme.v1';
  const button = document.getElementById('theme-toggle');
  const apply = theme => {
    document.documentElement.dataset.theme = theme;
    if (button) {
      button.innerHTML = theme === 'dark' ? '☀️ <span>Light</span>' : '🌙 <span>Dark</span>';
      button.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'dark' ? '#101326' : '#f4f7fb';
  };
  let saved = 'dark';
  try {
    const stored = localStorage.getItem(key);
    if (stored === 'dark' || stored === 'light') saved = stored;
  } catch (_) {}
  apply(saved);
  button?.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(key, next); } catch (_) {}
    apply(next);
  });
})();
