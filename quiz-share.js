// Sfida web: link d'invito, messaggio, condivisione e pulsanti degli store. Lo usa quiz.js (window.QuizShare).
(function () {
  // Dove portano gli inviti. Per avere il punteggio nell'anteprima diventa 'https://link.showmates.app', ma solo dopo
  // aver pubblicato il Worker e fatto i controlli di tools/link-worker/README.md: prima quei link portano alla home.
  var SHARE_HOST = 'https://showmates.app';

  // {s} = serie con l'intervallo fra parentesi, sempre: chi riceve deve sapere fin dove arrivano gli spoiler
  var T = {
    it: {
      season: 'stagione', seasons: 'stagioni', episode: 'anime, episodio', episodes: 'anime, episodi',
      first: 'Ho fatto {p}/{t} su {s}. Riesci a battermi?',
      full: 'Ho fatto {p}/{t} su {s}. Riesci a pareggiare?',
      low: 'Ho fatto {p}/{t} su {s}. Tu quante ne prendi?',
      win: 'Stavolta ho vinto io, {p} a {a} su {s}.', rematch: ' Rivincita su un’altra serie?',
      loss: 'Hai vinto tu, {a} a {p} su {s}.',
      tie: 'Siamo pari, {p} a testa su {s}.', tieFull: 'Siamo pari, {p} a testa su {s}. Tutte giuste.', tie0: 'Siamo pari, zero a testa su {s}.',
      pass: 'Mi hanno sfidato su {s}, ma sono indietro. Il punteggio da battere è {p}/{t}: ci provi tu?',
      passFull: 'Mi hanno sfidato su {s}, ma sono indietro. Il punteggio da eguagliare è {p}/{t}: ci provi tu?',
      play: 'Scarica da Google Play', ios: 'Scarica dall’App Store', age: 'App dai 16 anni'
    },
    en: {
      season: 'season', seasons: 'seasons', episode: 'anime, episode', episodes: 'anime, episodes',
      first: 'I got {p}/{t} on {s}. Can you beat me?',
      full: 'I got {p}/{t} on {s}. Can you match it?',
      low: 'I got {p}/{t} on {s}. How many can you get?',
      win: 'I won this one, {p} to {a} on {s}.', rematch: ' Rematch on another show?',
      loss: 'You win, {a} to {p} on {s}.',
      tie: 'We tied, {p} each on {s}.', tieFull: 'We tied, {p} each on {s}. All correct.', tie0: 'We tied, zero each on {s}.',
      pass: 'I got challenged on {s}, but I’m not caught up. The score to beat is {p}/{t}. Want to try?',
      passFull: 'I got challenged on {s}, but I’m not caught up. The score to match is {p}/{t}. Want to try?',
      play: 'Get it on Google Play', ios: 'Download on the App Store', age: 'App for ages 16+'
    }
  };
  function L(lang) { return lang === 'it' ? 'it' : 'en'; }

  function link(slug, lang, code) {
    // sul PC e in rete locale il link resta sul server di prova
    var host = location.hostname === 'showmates.app' ? SHARE_HOST : location.origin;
    return host + (L(lang) === 'it' ? '/it/sfida/' : '/en/challenge/') + slug + '/?s=' + encodeURIComponent(code);
  }

  /// "stagioni 1–4", "stagione 1", "anime, episodi 1–61" (a episodi vanno solo gli anime); vuoto se il quiz è su tutta la serie.
  function range(o, lang) {
    var t = T[L(lang)], k = o.unit === 'episode' ? 'episode' : 'season';
    return !o.from ? '' : o.from === o.to ? t[k] + ' ' + o.from : t[k + 's'] + ' ' + o.from + '–' + o.to;
  }
  function frase(k, o) {
    var v = { p: o.score, t: o.total, a: o.versus, s: o.show + (o.range ? ' (' + o.range + ')' : '') };
    return T[L(o.lang)][k].replace(/\{(\w)\}/g, function (_, n) { return v[n]; });
  }
  /// Testo senza link: lo aggiunge open(). versus solo se il messaggio va all'altro sfidante; rematch se la pagina offre un'altra serie.
  function message(o) {
    var p = o.score, v = o.versus, piena = p >= o.total;
    if (v == null) return frase(piena ? 'full' : p * 8 <= o.total * 3 ? 'low' : 'first', o); // basso fino a 3 su 8
    if (p > v) return frase('win', o) + (o.rematch ? T[L(o.lang)].rematch : '');
    return frase(p < v ? 'loss' : piena ? 'tieFull' : p ? 'tie' : 'tie0', o);
  }
  /// Per chi non ha visto la serie: passa ad altri la sfida ricevuta. score è il punteggio di chi l'ha mandata.
  function pass(o) { return frase(o.score >= o.total ? 'passFull' : 'pass', o); }

  // pagine http in rete locale e browser vecchi, dove navigator.clipboard non c'è
  function oldCopy(text) {
    var a = document.createElement('textarea'), before = document.activeElement, ok = false;
    a.value = text; a.readOnly = true;
    a.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px'; // 16px: iPhone non ingrandisce la pagina
    document.body.append(a);
    a.select(); a.setSelectionRange(0, text.length);
    try { ok = document.execCommand('copy'); } catch (e) {}
    a.remove();
    if (before && before.focus) before.focus();
    return ok;
  }
  function copy(text) {
    var manual = function () { return oldCopy(text) ? 'copied' : 'manual'; };
    if (!navigator.clipboard || !navigator.clipboard.writeText) return Promise.resolve(manual());
    // se gli appunti non rispondono, dopo un secondo e mezzo si passa alla copia a mano
    return Promise.race([navigator.clipboard.writeText(text), new Promise(function (_, no) { setTimeout(no, 1500); })]).then(function () { return 'copied'; }, manual);
  }
  /// Da chiamare dentro il tocco. Il link sta in fondo al testo: separati, su iPhone uno dei due può perdersi.
  /// 'shared' = affidato al sistema, non arrivato. 'manual': chi chiama mostra il campo da copiare a mano.
  function open(o) {
    var all = o.text + ' ' + o.url;
    if (!navigator.share) return copy(all);
    return new Promise(function (ok) { ok(navigator.share({ text: all })); }).then(function () { return 'shared'; }, function (e) {
      // menu chiuso, oppure già aperto da un secondo tocco: non è un errore
      return e && (e.name === 'AbortError' || e.name === 'InvalidStateError') ? 'cancelled' : copy(all);
    });
  }

  /// Pulsanti dell'app: su Android solo Google Play, su iPhone e iPad solo App Store, altrove entrambi.
  function stores(o) {
    var t = T[L(o.lang)], ua = navigator.userAgent, box = document.createElement('div'), age = document.createElement('p');
    var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1); // iPadOS si presenta come Mac
    var android = !ios && /Android/.test(ua);
    function add(text, href, event) {
      var a = document.createElement('a');
      a.className = 'pill alt'; a.textContent = text; a.href = href;
      a.addEventListener('click', function () { if (typeof window.conta === 'function') window.conta('event:' + event + ':' + o.slug); });
      box.append(a);
    }
    box.className = 'az';
    // il referrer arriva all'app (core/analytics.dart) e lì resta legato all'account: mai la serie, il codice d'invito o la partita
    if (!ios) add(t.play, 'https://play.google.com/store/apps/details?id=app.showmates&referrer=' + encodeURIComponent('utm_source=quiz&utm_medium=site&utm_content=' + (o.invited ? 'amico' : 'primo')), 'quiz_play_click');
    if (!android) add(t.ios, 'https://apps.apple.com/app/id6845506923', 'quiz_appstore_click');
    age.className = 'updated'; age.textContent = t.age;
    box.append(age);
    return box;
  }

  window.QuizShare = { range: range, link: link, message: message, pass: pass, copy: copy, open: open, stores: stores };
})();
