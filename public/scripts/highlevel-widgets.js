(() => {
  const EMBED = 'https://link.msgsndr.com/js/form_embed.js';
  const TRACKING_KEYS = ['gclid', 'gbraid', 'wbraid', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'variante'];
  let embedLoaded = false;
  function withOrigin(base) {
    const url = new URL(base);
    const params = new URLSearchParams(location.search);
    url.searchParams.set('pagina', location.pathname);
    TRACKING_KEYS.forEach((key) => { if (params.get(key)) url.searchParams.set(key, params.get(key)); });
    return url.href;
  }
  function loadEmbed(force = false) {
    if (embedLoaded && !force) return;
    embedLoaded = true;
    const script = document.createElement('script');
    script.src = EMBED;
    script.async = true;
    document.body.appendChild(script);
  }
  document.querySelectorAll('[data-highlevel-form]').forEach((frame) => {
    if (frame.getAttribute('src')) return;
    frame.src = withOrigin(frame.dataset.puzzleSrc);
    frame.hidden = false;
    loadEmbed();
  });
  document.querySelectorAll('[data-highlevel-agenda]').forEach((card) => {
    const button = card.querySelector('[data-highlevel-open]');
    button?.addEventListener('click', () => {
      const frame = card.querySelector('[data-highlevel-booking]');
      if (!frame || frame.getAttribute('src')) return;
      frame.src = withOrigin(frame.dataset.puzzleSrc);
      frame.hidden = false;
      card.querySelector('.booking-start').hidden = true;
      loadEmbed(true);
    });
  });
})();
