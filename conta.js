// Conteggi anonimi delle pagine del quiz (log_visit su Supabase): niente cookie, niente identificativi, niente salvato sul dispositivo.
// Uso: conta('/quiz/<slug>') oppure conta('event:quiz_share_open:<slug>'). Ogni passo conta una volta per caricamento.
(function () {
  var API = 'https://oxwnwmfkjcomforyhjia.supabase.co/rest/v1/rpc/log_visit', KEY = 'sb_publishable_9N29QiNkIJ45q303pHiz4w_k1PniuE8';
  var n = navigator, fatti = {};
  // muto se il browser chiede di non essere tracciato, e per i robot che si dichiarano
  var muto = n.globalPrivacyControl === true || n.doNotTrack === '1' || n.webdriver || /bot|crawl|spider|headless|lighthouse|preview|externalhit/i.test(n.userAgent);
  var src = new URLSearchParams(location.search).get('src');
  if (!/^[a-z0-9_-]{1,20}$/.test(src || '')) src = null;
  window.conta = function (path) {
    // solo percorsi fissi: un indirizzo vero o un codice d'invito passati per sbaglio non partono
    if (muto || fatti[path] || !/^(\/quiz\/|event:quiz_[a-z_]+:)[a-z0-9-]+$/.test(path)) return;
    fatti[path] = 1;
    var ref = ''; try { ref = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {}
    fetch(API, { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json', apikey: KEY, Authorization: 'Bearer ' + KEY },
      body: JSON.stringify({ p_source: src, p_path: path, p_lang: document.documentElement.lang === 'it' ? 'it' : 'en', p_referrer: ref }) }).catch(function () {});
  };
})();
