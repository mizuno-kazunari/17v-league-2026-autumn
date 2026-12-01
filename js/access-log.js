(function () {
  try {
    var endpoint = 'https://league-access-log.ichinana-v-league.workers.dev/';
    var path = location.pathname + location.search;
    var site = path.indexOf('/17v-league-2026-autumn-preview') !== -1
      ? 'preview'
      : (path.indexOf('/17v-league-2026-autumn') !== -1 ? 'production' : 'unknown');
    var payload = JSON.stringify({
      path: path,
      referrer: document.referrer || '',
      site: site
    });
    var blob = new Blob([payload], { type: 'text/plain' });
    if (navigator.sendBeacon) {
      navigator.sendBeacon(endpoint, blob);
    } else {
      fetch(endpoint, {
        method: 'POST',
        body: payload,
        headers: { 'Content-Type': 'text/plain' },
        keepalive: true,
        mode: 'cors',
        credentials: 'omit'
      }).catch(function () {});
    }
  } catch (e) {}
})();
