(() => {
  const KEY = 'puzzle_cookie_consent';
  const VERSION = '3';
  const VALID_DAYS = 180;
  const GTM_ID = 'GTM-XXXXXXX'; // Sustituir por el ID real del contenedor.
  let loaded = false;
  window.dataLayer = window.dataLayer || [];
  function read() {
    try {
      const data = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (data && data.version !== VERSION) { localStorage.removeItem(KEY); return null; }
      if (!data || data.version !== VERSION || typeof data.analytics !== 'boolean' || typeof data.advertising !== 'boolean' || typeof data.date !== 'string') return null;
      const date = Date.parse(data.date);
      if (!Number.isFinite(date) || date > Date.now() || Date.now() - date >= VALID_DAYS * 86400000) return null;
      return data;
    } catch { return null; }
  }
  function publish(event, choice) {
    window.dataLayer.push({ event, puzzle_analytics: choice?.analytics ? 'granted' : 'denied', puzzle_advertising: choice?.advertising ? 'granted' : 'denied' });
  }
  function load(choice) {
    // No se conoce la configuración interna del contenedor: bloquearlo salvo
    // que ambas categorías estén autorizadas evita disparos cruzados.
    if (loaded || !choice?.analytics || !choice?.advertising || GTM_ID === 'GTM-XXXXXXX' || !/^GTM-[A-Z0-9]+$/.test(GTM_ID)) return;
    loaded = true;
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtm.js?id=' + encodeURIComponent(GTM_ID);
    document.head.appendChild(script);
  }
  let current = read();
  publish('puzzle_consent_ready', current);
  load(current);
  window.puzzleConsent = {
    read,
    save(analytics, advertising) {
      const choice = { analytics: !!analytics, advertising: !!advertising, date: new Date().toISOString(), version: VERSION };
      try { localStorage.setItem(KEY, JSON.stringify(choice)); } catch { return false; }
      current = choice;
      if (loaded && (!choice.analytics || !choice.advertising)) { window.location.reload(); return true; }
      publish('puzzle_consent_update', choice);
      window.dispatchEvent(new CustomEvent('puzzle-consent-change', { detail: choice }));
      load(choice);
      return true;
    }
  };
})();
