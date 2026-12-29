// Deferred after analytics.js. The existing consent handler owns every storage and GA change.
(() => {
  const panel = document.getElementById('cookie-panel');
  const settings = document.getElementById('cookie-settings');
  const close = panel?.querySelector('[data-close-settings]');
  if (!panel || !settings || !close) return;

  const result = document.createElement('div');
  result.setAttribute('role', 'status');
  settings.after(result);
  settings.setAttribute('aria-controls', panel.id);
  settings.setAttribute('aria-expanded', String(!panel.hidden));
  let fromSettings = false;

  settings.addEventListener('click', () => {
    if (panel.hidden) return;
    fromSettings = true;
    settings.setAttribute('aria-expanded', 'true');
    result.textContent = '';
    panel.tabIndex = -1;
    panel.focus({ preventScroll: true });
    panel.scrollTop = 0;
  });
  close.addEventListener('click', () => {
    settings.setAttribute('aria-expanded', 'false');
    if (fromSettings) settings.focus({ preventScroll: true });
    fromSettings = false;
  });
  panel.addEventListener('keydown', event => {
    if (event.key === 'Escape') close.click();
  });
  panel.addEventListener('click', event => {
    const choice = event.target.closest('button[data-consent]')?.dataset.consent;
    if (!choice) return;
    // Leave storage failures and their localized warnings visible.
    try {
      if (localStorage.getItem('tiger-hill-ga-consent') !== choice) return;
      if (choice === 'yes' && sessionStorage.getItem('tiger-hill-ga-consent-session-denied') !== null) return;
    } catch { return; }
    result.textContent = document.getElementById('consent-status')?.textContent || '';
    close.click();
  });
})();
