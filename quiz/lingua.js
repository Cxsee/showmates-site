// /quiz/: mostra una lingua sola, quella del telefono o di ?lang=. Nessun rimando: il tasto indietro torna da dove si è venuti.
(function () {
  var l = new URLSearchParams(location.search).get('lang'), h = document.documentElement;
  h.lang = h.dataset.lingua = l === 'it' || l === 'en' ? l : /^it/i.test(navigator.language) ? 'it' : 'en';
})();
