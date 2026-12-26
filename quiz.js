// Sfida web: si gioca il quiz, si riceve un invito, si confrontano i punteggi. Disegna solo dentro #gioco.
// Punteggio e risposte giuste arrivano dal server dopo la consegna. Il segreto della partita (play) non va mai in un indirizzo.
(function () {
  // stessa chiave pubblica di try.html
  var API = 'https://oxwnwmfkjcomforyhjia.supabase.co/rest/v1/rpc/', KEY = 'sb_publishable_9N29QiNkIJ45q303pHiz4w_k1PniuE8';
  var T = {
    it: {
      spoilerS: 'Le domande arrivano alla fine della stagione {y}, non oltre. Se ne hai visto meno, trovi spoiler.',
      spoilerE: 'Le domande arrivano all’episodio {y} dell’anime, non oltre. Se ne hai visto meno, trovi spoiler.',
      spoiler0: 'Le domande possono riguardare tutta la serie, finale compreso.',
      ready: 'Prima di iniziare', start: 'Inizia il quiz', resume: 'Riprendi il quiz',
      note: 'Si gioca qui, senza installare nulla e senza account.',
      noteInvite: 'Chi ha questo link vedrà il tuo punteggio, senza nome.',
      noteAgain: 'Ogni link che hai già mandato tiene il suo risultato. Per ritrovare i punteggi di chi gioca da lì, riapri quel link da questo browser.',
      noteRe: 'Chi ti ha sfidato vedrà il nuovo risultato solo se gli rispondi.',
      dared: 'Ti hanno sfidato su', beatTitle: 'Il punteggio da battere', matchTitle: 'Il punteggio da eguagliare',
      beat: 'A te le stesse domande', match: 'Puoi ancora pareggiare', facts: '{t} domande\u00a0· senza timer\u00a0· gratis\u00a0· senza account',
      gia: 'Ho già giocato: mostrami i punteggi', giaTop: 'I punteggi di questa sfida', giaPrimo: 'Chi ha lanciato la sfida', giaAltri: 'Chi ha giocato dal suo link', giaNessuno: 'Ancora nessuno.',
      giaTesto: 'Qui non possiamo riconoscerti: il tuo risultato si riapre solo dal browser dove hai giocato, che può essere quello dentro un’app come Instagram o TikTok. Apri il link lì per rivedere le risposte o rispondere.',
      nonAncora: 'Non ho ancora giocato', giaPlay: 'Rigioca qui', giaNota: 'Se rigiochi qui, questi punteggi non cambiano, ma da questo browser non li rivedrai.',
      accept: 'Accetta la sfida', notYet: 'Devo ancora arrivarci', later: 'Meglio arrivarci prima',
      laterText: 'Il link resta valido fino al {d}: riaprilo quando sei in pari.', back2: 'Torna alla sfida', pass: 'Passala a chi l’ha vista', passed: 'Chi ti ha sfidato vedrà il punteggio di chi gioca, senza nome.', toResult: 'Torna al tuo risultato',
      loading: 'Carico le domande…', progress: 'Domanda {n} di {t}', target: 'da battere: {a}', target2: 'da eguagliare: {a}',
      back: 'Indietro', next: 'Avanti', submit: 'Consegna', pick: 'Scegli una risposta per andare avanti.',
      sending: 'Calcolo il punteggio…', resubmit: 'Riprova a consegnare',
      notSent: 'Non siamo riusciti a consegnare. Le risposte sono ancora qui: riprova quando torna la rete.',
      notSent2: 'Qualcosa non ha funzionato da parte nostra. Le risposte sono ancora qui: riprova tra poco.',
      gone: 'La partita che avevi iniziato è scaduta: dura 24 ore. Puoi ricominciare da qui.',
      result: 'Il tuo risultato', of: '{p} su {t}', kicker: 'Quiz',
      r0: ['Zero, stavolta', 'Chi conosci che la sa a memoria?'], r1: ['È un inizio', 'Chi ne sa più di te su questa serie?'],
      r4: ['A metà strada', 'Con chi ne parli di solito?'], r7: ['La sai lunga', 'Chi dice di saperne più di te?'],
      r10: ['Perfetto', 'Le hai prese tutte. Chi può arrivarci?'],
      win: 'Hai vinto tu', tie: 'Pari', tieFull: 'Pari perfetto', lossNear: 'Hai perso di poco', loss: 'Stavolta hai perso',
      winText: '{p} a {a} per te.', tieText: '{p} a testa.', lossText: '{p} a {a}.',
      you: 'Tu', them: 'Chi ti ha sfidato', replied: 'Chi ti ha risposto', repliedOn: 'Ti hanno risposto su',
      played: 'Hai già giocato questo quiz: vale il primo risultato.', already: 'Avevi già consegnato: vale il primo risultato.',
      share: 'Sfida un amico', reply: 'Rispondi alla sfida', third: 'Sfida un altro amico', replyBack: 'Rispondi',
      how: 'Manda le stesse domande: poi vedi qui chi ha vinto.', notice: 'Chi ti ha sfidato non riceve avvisi: scrivi tu com’è finita.',
      copy: 'Copia il link', copiedLink: 'Link copiato. Incollalo dove vuoi.', copied: 'Messaggio e link copiati. Incollali nella chat.', manual: 'Copia questo messaggio con il link.', manualLink: 'Copia il link da qui.',
      sent: 'Dopo la partita, il punteggio compare qui {d}. Lo stesso link vale per più persone.', below: 'sotto', above: 'sopra',
      sentReply: 'Con lo stesso link puoi sfidare anche altre persone: i loro punteggi compaiono qui sotto.',
      card: 'Crea un’immagine del risultato', story: 'Storia', square: 'Quadrata', cardAlt: 'Anteprima dell’immagine: {s}, {p} su {t}', cardSend: 'Condividi immagine', cardSave: 'Salva immagine',
      cardHow: 'Da sola l’immagine non si può giocare. Copia il link e aggiungilo alla storia con l’adesivo Link, o mandalo in chat.',
      cardHold: 'Se il salvataggio non parte, tieni premuto sull’immagine oppure fai uno screenshot.', cardShut: 'La condivisione non si è aperta. Salva l’immagine, o tieni premuto sull’anteprima.',
      cardFail: 'Qui non riusciamo a creare l’immagine. La sfida funziona lo stesso: copia il link e mandalo.',
      mine: 'Il tuo link di sfida',
      board0: 'Chi gioca dal tuo link', board1: 'Dal tuo link ha giocato una persona', boardN: 'Dal tuo link hanno giocato in {n}',
      empty: 'Ancora nessuno. I punteggi compaiono qui, senza nomi. Per ritrovarli riapri questa pagina o il tuo link, sempre da questo browser.',
      keep: 'Se cancelli i dati del sito li perdi. Su iPhone può farlo Safari, se lo usi per sette giorni senza tornare qui. Il tuo link vale lo stesso. Chi aveva già giocato non compare, ma può mandarti il suo.', last: 'Gli ultimi {n} punteggi:',
      better: 'ti ha battuto', same: 'pari', worse: 'hai vinto tu', refresh: 'Aggiorna i punteggi', refreshed: 'Punteggi aggiornati.',
      review: 'Rivedi le risposte (spoiler)', rightA: 'Risposta giusta', yourA: 'La tua risposta',
      again: 'Gioca da capo su questo dispositivo', other: 'Prova un’altra serie', rematch: 'Rivincita su un’altra serie',
      appTitle: 'E sulle serie che guardi adesso?',
      app: 'Showmates è un’app gratuita per segnare gli episodi che guardi, anche per conto tuo. Per sfidarti lì con qualcuno dovete averla in due e seguirvi a vicenda. Questo quiz invece si gioca dal browser, senza account.',
      appNote: 'Il risultato di questo quiz non passa nell’app.',
      retry: 'Riprova', toQuiz: 'Vai al quiz', home: 'Vai su Showmates',
      offline: ['Non riusciamo a collegarci', 'Può essere la tua connessione oppure un problema nostro. Riprova tra poco.'],
      error: ['Qualcosa non ha funzionato', 'È un problema nostro. Riprova tra poco.'],
      limit: ['Troppe partite tutte insieme', 'In questo momento non possiamo aprirne un’altra. Riprova più tardi.'],
      limitInvite: 'In questo momento non possiamo aprirne un’altra. La sfida non è persa: questo link resta valido fino al {d}. Riprova da qui o riaprilo più tardi.',
      expired: ['Questa sfida è scaduta', 'Le sfide restano aperte 30 giorni. Puoi giocare il quiz e mandare tu il prossimo link.'],
      missing: ['Non troviamo questa sfida', 'Controlla di aver copiato tutto il link. Se ha più di 30 giorni è scaduto. Intanto puoi giocare il quiz.'],
      off: ['Questo quiz al momento non è disponibile', 'Riprova un altro giorno.']
    },
    en: {
      spoilerS: 'The questions go up to the end of season {y}, no further. If you’ve seen less, expect spoilers.',
      spoilerE: 'The questions go up to episode {y} of the anime, no further. If you’ve seen less, expect spoilers.',
      spoiler0: 'The questions may cover the whole show, including the ending.',
      ready: 'Before you start', start: 'Start the quiz', resume: 'Resume the quiz',
      note: 'Play right here: nothing to install, no account.',
      noteInvite: 'Anyone with this link will see your score, without a name.',
      noteAgain: 'Each link you’ve already sent keeps its own score. To find the scores of people who play from it, open that link again in this browser.',
      noteRe: 'Your challenger will only see your new score if you reply.',
      dared: 'You’ve been challenged on', beatTitle: 'The score to beat', matchTitle: 'The score to match',
      beat: 'You get the same questions', match: 'You can still tie', facts: '{t} questions\u00a0· no time limit\u00a0· free\u00a0· no account',
      gia: 'I’ve already played: show me the scores', giaTop: 'Scores in this challenge', giaPrimo: 'Who started the challenge', giaAltri: 'Who’s played from their link', giaNessuno: 'No one yet.',
      giaTesto: 'We can’t recognize you here: you can only reopen your result in the browser where you played, which may be the one inside an app like Instagram or TikTok. Open the link there to review your answers or reply.',
      nonAncora: 'I haven’t played yet', giaPlay: 'Play again here', giaNota: 'If you play again here, these scores won’t change, but you won’t see them again in this browser.',
      accept: 'Accept the challenge', notYet: 'I’m not there yet', later: 'Catch up first',
      laterText: 'The link works until {d}: open it again when you’re caught up.', back2: 'Back to the challenge', pass: 'Pass it to someone who’s seen it', passed: 'Your challenger will see the score of anyone who plays, without a name.', toResult: 'Back to your score',
      loading: 'Loading the questions…', progress: 'Question {n} of {t}', target: 'to beat: {a}', target2: 'to match: {a}',
      back: 'Back', next: 'Next', submit: 'Submit', pick: 'Pick an answer to continue.',
      sending: 'Working out your score…', resubmit: 'Try submitting again',
      notSent: 'We couldn’t submit. Your answers are still here: try again when you’re back online.',
      notSent2: 'Something went wrong on our side. Your answers are still here: try again in a moment.',
      gone: 'The game you started has expired: it lasts 24 hours. You can start over from here.',
      result: 'Your score', of: '{p} out of {t}', kicker: 'Quiz',
      r0: ['Zero, this time', 'Do you know anyone who knows it by heart?'], r1: ['It’s a start', 'Who knows this show better than you?'],
      r4: ['Halfway there', 'Who do you usually talk about it with?'], r7: ['You know your stuff', 'Who says they know it better?'],
      r10: ['Perfect score', 'You got them all. Who could match that?'],
      win: 'You win', tie: 'It’s a tie', tieFull: 'A perfect tie', lossNear: 'You barely lost', loss: 'You lost this one',
      winText: '{p} to {a}, in your favor.', tieText: '{p} each.', lossText: '{p} to {a}.',
      you: 'You', them: 'Your challenger', replied: 'Your friend', repliedOn: 'You got a reply on',
      played: 'You’ve already played this quiz. Your first score counts.', already: 'You’d already submitted. Your first score counts.',
      share: 'Challenge a friend', reply: 'Reply to the challenge', third: 'Challenge another friend', replyBack: 'Reply',
      how: 'Send them the same questions, then see here who won.', notice: 'Your challenger won’t get a notification: tell them how it went.',
      copy: 'Copy link', copiedLink: 'Link copied. Paste it wherever you like.', copied: 'Message and link copied. Paste them in your chat.', manual: 'Copy this message with the link.', manualLink: 'Copy the link from here.',
      sent: 'Once they’ve played, the score shows up {d}. The same link works for more than one person.', below: 'below', above: 'above',
      sentReply: 'You can challenge other people with the same link: their scores show up below.',
      card: 'Make an image of your score', story: 'Story', square: 'Square', cardAlt: 'Image preview: {s}, {p} out of {t}', cardSend: 'Share image', cardSave: 'Save image',
      cardHow: 'The image can’t be played on its own. Copy the link and add it to your story with the Link sticker, or send it in a chat.',
      cardHold: 'If it doesn’t save, press and hold the image or take a screenshot.', cardShut: 'Sharing didn’t open. Save the image, or press and hold the preview.',
      cardFail: 'We can’t make the image here. The challenge still works: copy the link and send it.',
      mine: 'Your challenge link',
      board0: 'Who’s played from your link', board1: 'One person has played from your link', boardN: '{n} people have played from your link',
      empty: 'No one yet. Scores show up here, without names. To find them again, open this page or your link, always in this browser.',
      keep: 'Clear the site’s data and you lose them. On iPhone, Safari may do it for you after seven days of use without a visit here. Your link still works. Anyone who’d already played won’t show up, but they can send you theirs.', last: 'The last {n} scores:',
      better: 'beat you', same: 'tie', worse: 'you won', refresh: 'Refresh the scores', refreshed: 'Scores refreshed.',
      review: 'Review the answers (spoilers)', rightA: 'Right answer', yourA: 'Your answer',
      again: 'Start over on this device', other: 'Try another show', rematch: 'Rematch on another show',
      appTitle: 'What about the shows you’re watching now?',
      app: 'Showmates is a free app for tracking the episodes you watch, even on your own. To challenge someone there, you both need it and have to follow each other. This quiz just needs a browser, no account.',
      appNote: 'Your score here won’t carry over to the app.',
      retry: 'Try again', toQuiz: 'Go to the quiz', home: 'Go to Showmates',
      offline: ['We can’t connect', 'It could be your connection or a problem on our side. Try again in a moment.'],
      error: ['Something went wrong', 'It’s on our side. Try again in a moment.'],
      limit: ['Too many games at once', 'We can’t open another one right now. Try again later.'],
      limitInvite: 'We can’t open another one right now. You haven’t lost the challenge: this link works until {d}. Try again here, or open it again later.',
      expired: ['This challenge has expired', 'Challenges stay open for 30 days. You can play the quiz and send the next link yourself.'],
      missing: ['We can’t find this challenge', 'Check that you copied the whole link. If it’s more than 30 days old, it has expired. You can play the quiz in the meantime.'],
      off: ['This quiz isn’t available right now', 'Try again another day.']
    }
  };
  var main = document.querySelector('main[data-quiz]'), root = document.getElementById('gioco');
  if (!main || !root) return;
  var live = document.getElementById('live') || document.createElement('p');
  var lang = document.documentElement.lang === 'it' ? 'it' : 'en', slug = main.dataset.quiz, invito = main.dataset.mode === 'invite';
  var capo = main.querySelector('h1'), capoTesto = capo.textContent, altri = document.getElementById('altri');
  var url = new URLSearchParams(location.search), titolo = document.title, cassetto = 'quiz:' + slug;
  function sedici(k) { return invito ? (/^[\w-]{16}/.exec((url.get(k) || '').trim()) || [null])[0] : null; }
  var codice = sedici('s'), aChi = sedici('r'); // l'invito aperto; se è una risposta, la sfida a cui risponde. Sempre 16 caratteri: ciò che in chat resta attaccato dopo non conta
  var src = /^[a-z0-9_-]{1,20}$/.test(url.get('src') || '') ? url.get('src') : null;

  var P = null;       // partita com'è sul server
  var sfida = null;   // invito aperto (non il proprio)
  var qui = codice && codice + (aChi || ''); // il link esatto aperto: due risposte dello stesso amico possono avere lo stesso codice e una sfida diversa
  var picks = [], daChi = null;   // risposte scelte; link d'invito da cui è partita la partita aperta
  var ancora = false; // si rigioca: fuori dalle misure
  var altrove = false; // ha già giocato in un altro browser: lo dice chi gioca, e la partita vale come rigiocata
  var mie = [];       // {v, at, c, p, f}: versione, scadenza, codice, segreto e link di partenza delle partite finite su questo browser, dalla prima. Le successive sono rigiocate
  var visto = null;   // memoria del browser come l'ha letta questa pagina
  var occupato = false, mosso = false, disegnato = 0;

  function t(k, v) { return T[lang][k].replace(/\{(\w)\}/g, function (_, n) { return v[n]; }); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function btn(cls, text, fn) { var b = el('button', cls, text); b.type = 'button'; b.addEventListener('click', fn); return b; }
  function vai(cls, text, href) { var a = el('a', cls, text); a.href = href; return a; }
  function gruppo(cls, nodi) { var d = el('div', cls); nodi.forEach(function (n) { if (n) d.append(n); }); return d; }
  function loc(q, k) { return lang === 'en' && q[k + '_en'] != null ? q[k + '_en'] : q[k]; }
  function conta(path) { try { if (window.conta) window.conta(path); } catch (e) {} }
  function contro() { return codice || (daChi || '').slice(0, 16); } // la sfida a cui si risponde, anche dalla pagina pubblica
  function pubblica() { return '/' + lang + '/quiz/' + slug + '/' + (src ? '?src=' + src : ''); }

  // ---- memoria del browser: può mancare, essere piena o rovinata, e si gioca lo stesso ----
  function grezzo() { try { return localStorage.getItem(cassetto); } catch (e) { return null; } }
  function leggi() {
    visto = grezzo();
    var s = null; try { s = JSON.parse(visto); } catch (e) {}
    var tutte = s && Array.isArray(s.mie) ? s.mie : [];
    mie = tutte.filter(function (x) { return x && x.v && x.at > Date.now() && segreto(x.p); });
    if (mie.length < tutte.length) riponi(s); // scaduta una partita, il suo segreto non resta nel browser
    // se una partita a metà è scaduta lo dice il server, così chi torna legge perché ricomincia
    if (s && segreto(s.play) && (s.at > Date.now() || !s.code)) {
      s.picks = Array.isArray(s.picks) ? s.picks : [];
      var k = s.picks.findIndex(function (x) { return x !== 0 && x !== 1 && x !== 2 && x !== 3; });
      if (k >= 0) s.picks.length = k;
      return s;
    }
    if (visto != null) dimentica();
    return ultima();
  }
  function scrivi() {
    // un'altra finestra ha già finito, questa partita o un'altra: il suo risultato non si cancella
    try { var s = JSON.parse(grezzo()); if (!P.finished && s.code && (s.play === P.play || grezzo() !== visto)) return; s.mie.forEach(function (m) { if (!trova('p', m.p)) mie.push(m); }); } catch (e) {}
    var o = { play: P.play, code: P.code || null, at: Date.parse(P.expires_at) };
    if (daChi) o.from = daChi;
    if (P.finished && !trova('p', P.play)) mie.push({ v: P.quiz.version, at: o.at, c: P.code, p: P.play, f: daChi || undefined });
    if (mie.length) o.mie = mie;
    if (!P.finished) o.picks = picks;
    try { localStorage.setItem(cassetto, JSON.stringify(o)); } catch (e) {}
    visto = grezzo();
  }
  function trova(k, x) { return mie.find(function (m) { return x && m[k] === x; }); }
  function giaFatta(v) { return !!trova('v', v); }
  function segreto(x) { return /^[0-9a-f-]{36}$/i.test(x); }
  function ultima() { var m = mie[mie.length - 1]; return m ? { play: m.p, code: m.c, at: m.at, from: m.f } : null; }
  function riponi(o) {
    if (grezzo() !== visto) return; // l'ha già cambiata un'altra finestra
    if (o) o.mie = mie;
    try { localStorage.removeItem(cassetto); if (o) localStorage.setItem(cassetto, JSON.stringify(o)); } catch (e) {} // prima si toglie: se è piena, la voce persa non torna all'infinito
    visto = grezzo();
  }
  function dimentica() { riponi(ultima()); } // persa o scaduta quella aperta, torna l'ultima finita
  function rigiocata() { var m = trova('v', P.quiz.version); return !!m && m.p !== P.play; }

  // ---- server ----
  function api(nome, dati) {
    var c = new AbortController(), timer = setTimeout(function () { c.abort(); }, 10000);
    return fetch(API + nome, { method: 'POST', signal: c.signal, headers: { 'Content-Type': 'application/json', apikey: KEY, Authorization: 'Bearer ' + KEY }, body: JSON.stringify(dati) })
      .then(function (r) {
        return r.text().then(function (x) {
          var d; try { d = JSON.parse(x); } catch (e) { throw { msg: 'illeggibile' }; }
          if (!r.ok) throw { msg: String((d && d.message) || r.status) };
          return d;
        });
      })
      .then(function (d) { clearTimeout(timer); return d; }, function (e) { clearTimeout(timer); throw e.msg ? e : { msg: 'offline' }; });
  }
  function causa(e) {
    return { offline: 'offline', 'try later': 'limit', 'quiz unavailable': 'off', 'invite not found': 'missing', 'invite expired': 'expired' }[e.msg] || 'error';
  }
  function perduta(e) { return e.msg === 'play not found' || e.msg === 'play expired'; }

  // ---- disegno ----
  // focus sul titolo a ogni cambio di schermata, mai al caricamento; lo scorrimento riporta solo in cima al gioco
  function mostra(nodi, fuoco, stato, intesta, nuovoCapo) {
    root.textContent = '';
    nodi.forEach(function (n) { if (n) root.append(n); });
    root.setAttribute('aria-busy', 'false');
    if (stato) root.dataset.stato = stato; else delete root.dataset.stato; // inizio, domanda, fine, avviso
    main.classList.toggle('in-gioco', stato === 'domanda' || stato === 'fine');
    main.classList.toggle('riquadrato', !!root.querySelector('.quadro'));
    capo.textContent = nuovoCapo || capoTesto;
    document.title = (intesta ? intesta + ' · ' : '') + (nuovoCapo ? nuovoCapo + ' · Showmates' : titolo);
    disegnato = Date.now();
    if (!mosso || !fuoco) return;
    fuoco.tabIndex = -1; fuoco.focus({ preventScroll: true });
    if (main.getBoundingClientRect().top < 0) main.scrollIntoView();
  }
  function attesa() { live.textContent = ''; mostra([el('p', 'updated', T[lang].loading)]); root.setAttribute('aria-busy', 'true'); }
  // schermata ferma: una frase e un'uscita
  function ferma(k, riprova) {
    var h = el('h2', null, T[lang][k][0]), testo = k === 'limit' && sfida ? t('limitInvite', { d: scade() }) : T[lang][k][1];
    live.textContent = T[lang][k][0] + '. ' + testo;
    mostra([h, el('p', null, testo), gruppo('az', [
      k === 'missing' || k === 'expired' ? vai('pill', T[lang].toQuiz, pubblica())
        : k === 'off' ? vai('pill', T[lang].home, '/') : btn('pill', T[lang].retry, riprova),
      k !== 'limit' && riprova !== giaGiocato ? null : ancora ? btn('pill alt', T[lang].toResult, function () { apri(); }) : sfida ? btn('pill alt', T[lang].back2, function () { inizio(); }) : null])], h, 'avviso');
  }
  function scade() { return new Date(sfida.expires_at).toLocaleDateString(lang === 'it' ? 'it-IT' : 'en-US', { day: 'numeric', month: 'long' }); }
  // ---- il tabellone: sala buia nei due temi. Il numero è testo, la fila di poltrone lo ripete solo per gli occhi ----
  function fila(n) { try { return window.QuizCard.fila(n); } catch (e) { return ''; } }
  function punteggio(p, tot) {
    var n = el('p', 'score'), v = el('span', null, p); v.setAttribute('aria-hidden', 'true');
    v.append(el('small', null, '/' + tot));
    n.append(v, el('span', 'sr', t('of', { p: p, t: tot }))); return gruppo('grande', [n, fila(p)]);
  }
  /// Un giocatore. Senza punteggio è il posto ancora libero.
  function riga(cls, nome, n) {
    var b = el('b', 'num', n == null ? '?' : n); if (n == null) b.setAttribute('aria-hidden', 'true');
    return gruppo('riga ' + cls, [el('span', 'nome', nome), b, fila(n || 0)]);
  }
  function quadro(cls, sopra, serie, nodi) { return gruppo('quadro ' + cls, [el('p', 'occhiello', sopra), el('p', serie.length > 24 ? 'serie lunga' : 'serie', serie)].concat(nodi)); }
  function tratto() {
    var q = P ? P.quiz : sfida ? sfida.quiz : null, s = (main.dataset.seasons || '').split('-');
    return q ? { unit: q.unit, from: q.seasons_from, to: q.seasons_to } : { unit: main.dataset.unit, from: +s[0] || null, to: +(s[1] || s[0]) || null };
  }
  function range() { try { return window.QuizShare.range(tratto(), lang); } catch (e) { return ''; } }

  // ---- inizio e invito ----
  function inizio(avviso) {
    var o = tratto(), aperta = P && !P.finished, h, sopra = [];
    altrove = false;
    if (sfida && !aperta) {
      var tot = sfida.quiz.total, piena = sfida.score >= tot;
      h = el('h2', null, T[lang][piena ? 'matchTitle' : 'beatTitle']);
      sopra = [quadro('invito', T[lang].dared, sfida.quiz['show_' + lang], [h, punteggio(sfida.score, tot), riga('attesa', T[lang][piena ? 'match' : 'beat'])]),
        el('p', 'fatti', t('facts', { t: tot }))];
    } else { h = el('h2', null, T[lang].ready); sopra = [h]; }
    if (avviso) live.textContent = avviso;
    var nota = ancora ? sfida ? 'noteRe' : 'noteAgain' : !sfida || aperta ? 'note' : giaFatta(sfida.quiz.version) ? null : 'noteInvite';
    mostra([avviso ? el('p', 'box', avviso) : null].concat(sopra, [
      el('p', 'box spoiler', t('spoiler' + (!o.from ? 0 : o.unit === 'episode' ? 'E' : 'S'), { y: o.to })),
      gruppo('az', [
        aperta ? btn('pill', T[lang].resume, function () { passa(prossima(), true); })
          : btn('pill', T[lang][sfida ? 'accept' : 'start'], avvia),
        ancora && !aperta ? btn('pill alt', T[lang].toResult, function () { apri(); })
          : sfida && !aperta ? btn('pill alt', T[lang].notYet, dopo) : null,
        sfida && !aperta && !mie.length ? btn('again copia', T[lang].gia, giaGiocato) : null]),
      nota && el('p', 'updated', T[lang][nota])]), h, 'inizio');
  }
  /// Chi ha già giocato in un altro browser (ha mandato lui il link, o è un amico che torna) legge i punteggi senza rigiocare. Chi sia non lo sappiamo.
  function giaGiocato() {
    if (occupato) return;
    occupato = true; attesa();
    // su una risposta si leggono i punteggi della sfida di partenza: c'è dentro anche chi ha risposto
    (aChi ? api('web_quiz_invite', { p_code: aChi }) : Promise.resolve()).then(function (v) {
      occupato = false;
      if (!v || v.quiz.slug !== slug) v = sfida;
      var tot = v.quiz.total, b = v.board, h = el('h2', null, T[lang].giaPrimo), ul = el('ul'), punti = b.scores.map(function (s) { return s.score; });
      if (v !== sfida && aChi !== codice && punti.indexOf(sfida.score) < 0) punti.unshift(sfida.score); // chi ha risposto dopo aver già giocato non è nel tabellone di partenza
      punti.forEach(function (n) { ul.append(el('li', null, t('of', { p: n, t: tot }))); });
      mostra([quadro('mio', T[lang].giaTop, v.quiz['show_' + lang], [h, punteggio(v.score, tot)]),
        gruppo('box tab', [el('h3', null, T[lang].giaAltri), b.players > punti.length ? el('p', 'updated', t('last', { n: punti.length })) : null, punti.length ? ul : el('p', null, T[lang].giaNessuno)]),
        el('p', null, T[lang].giaTesto),
        gruppo('az', [btn('pill alt', T[lang].nonAncora, function () { inizio(); }), btn('pill alt', T[lang].giaPlay, function () { altrove = true; avvia(); })]),
        el('p', 'updated', T[lang].giaNota)], h, 'avviso');
    }).catch(function (e) { occupato = false; ferma(causa(e), giaGiocato); });
  }
  function dopo() {
    var h = el('h2', null, T[lang].later);
    var q = sfida.quiz, msg = el('div', 'detto');
    // lo stesso link ricevuto: chi gioca da qui è un amico in più per chi ha mandato la sfida
    var passala = btn('pill', T[lang].pass, function () {
      conta('event:quiz_pass_open:' + slug);
      affida('pass', { lang: lang, show: q['show_' + lang], range: range(), score: sfida.score, total: q.total }, codice, msg, T[lang].passed);
    });
    mostra([h, el('p', null, t('laterText', { d: scade() })), gruppo('az', [passala, btn('pill alt', T[lang].back2, function () { inizio(); })]), msg], h, 'avviso');
  }
  function avvia() {
    if (occupato) return;
    if (grezzo() !== visto) return apri(); // un'altra finestra ha già iniziato o finito
    occupato = true; attesa();
    api('web_quiz_start', { p_slug: slug, p_lang: lang, p_code: sfida && codice, p_src: src, p_again: ancora || altrove || (sfida ? giaFatta(sfida.quiz.version) : !!mie.length) }).then(function (p) {
      occupato = false;
      P = p; daChi = sfida && qui; scrivi();
      history.scrollRestoration = 'manual';
      history.replaceState({ n: 0 }, '');
      passa(prossima(), true);
    }).catch(function (e) { occupato = false; ferma(causa(e), avvia); });
  }

  // ---- domande: una voce di cronologia ciascuna. q = domanda, d = la voce sotto è la domanda prima, n = voci dall'inizio ----
  function passa(q, nuova, seguito) {
    var st = history.state || {}, o = { q: q, d: seguito ? 1 : 0, n: (st.n || 0) + (nuova ? 1 : 0) };
    history[nuova ? 'pushState' : 'replaceState'](o, '');
    domanda(q);
  }
  function prossima() { return Math.min(picks.length, P.questions.length - 1); }
  function domanda(i, errore) {
    var q = P.questions[i], tot = P.questions.length, ultima = i === tot - 1, vs = P.challenger;
    var testo = t('progress', { n: i + 1, t: tot });
    var su = el('p', 'updated', testo + (vs ? ' · ' + t(vs.score >= tot ? 'target2' : 'target', { a: vs.score }) : '')); su.id = 'passo';
    var bar = el('progress'); bar.max = tot; bar.value = i + 1; bar.setAttribute('aria-label', testo);
    var form = el('form'), fs = el('fieldset'), lg = el('legend', null, loc(q, 'question'));
    lg.setAttribute('aria-describedby', 'passo');
    fs.append(lg);
    loc(q, 'options').forEach(function (o, k) {
      var l = el('label', 'opt'), r = el('input');
      r.type = 'radio'; r.name = 'r'; r.value = k; r.checked = picks[i] === k;
      r.addEventListener('change', function () {
        // un'altra scheda può essere più avanti: si parte dalle sue risposte
        try { var s = JSON.parse(grezzo()); if (s.play === P.play && s.picks.length > picks.length) picks = s.picks; } catch (e) {}
        picks[i] = k; al.textContent = ''; scrivi();
      });
      l.append(r, el('span', null, o)); fs.append(l);
    });
    var al = el('p', 'avviso', errore); al.setAttribute('role', 'alert');
    var ok = el('button', 'pill', T[lang][errore ? 'resubmit' : ultima ? 'submit' : 'next']); ok.type = 'submit';
    form.append(fs, al, gruppo('nav', [i ? btn('pill alt', T[lang].back, function () {
      if (occupato) return;
      if ((history.state || {}).d) history.back(); else passa(i - 1);
    }) : null, ok]));
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (occupato) return;
      if (picks[i] == null) { al.textContent = ''; al.textContent = T[lang].pick; return; }
      if (!ultima) return passa(i + 1, true, true);
      al.textContent = ''; ok.textContent = live.textContent = T[lang].sending;
      ok.setAttribute('aria-disabled', 'true'); root.setAttribute('aria-busy', 'true');
      consegna();
    });
    mostra([su, bar, form], errore ? ok : lg, 'domanda', testo);
    if (errore) ok.scrollIntoView({ block: 'nearest' });
  }
  function consegna() {
    occupato = true;
    api('web_quiz_submit', { p_play: P.play, p_answers: picks }).then(function (p) {
      occupato = false; P = p; scrivi();
      esito(p.already ? 'already' : null);
      if (!p.already) root.querySelector('.quadro').classList.add('svela'); // solo qui: riaprendo o aggiornando la pagina il tabellone è già acceso
      // si torna alla voce di partenza: da qui "indietro" esce dalla pagina, non riapre le domande
      var n = (history.state || {}).n; if (n) history.go(-n);
    }).catch(function (e) {
      occupato = false;
      if (perduta(e)) return persa();
      var u = P.questions.length - 1;
      history.replaceState({ q: u, d: 0, n: (history.state || {}).n || 0 }, '');
      domanda(u, T[lang][e.msg === 'offline' ? 'notSent' : 'notSent2']);
    });
  }
  // la partita non c'è più sul server: si riparte puliti
  function persa() { P = null; picks = []; daChi = null; dimentica(); apri(T[lang].gone); }

  window.addEventListener('popstate', function () {
    var s = history.state;
    // dopo la consegna resta il risultato; senza stato è solo un salto a un'ancora della pagina
    if (occupato || !s || !P || P.finished) return;
    mosso = true;
    if (s.q >= 0) domanda(Math.min(s.q, prossima())); else inizio();
  });

  // ---- risultato, confronto, proprio link ----
  /// Testo del risultato da solo, secondo i punti: 0, fino a 3 su 8, fino a 6 su 10, il resto, tutte.
  function fascia(p, tot) { return T[lang][p >= tot ? 'r10' : !p ? 'r0' : p * 8 <= tot * 3 ? 'r1' : p * 10 <= tot * 6 ? 'r4' : 'r7']; }
  function esito(nota) {
    var p = P.score, tot = P.quiz.total, serie = P.quiz['show_' + lang], mio = invito && P.code === codice, risposta = !!sfida && (sfida.reply || !!aChi && aChi === P.code);
    var vs = mio ? null : sfida ? sfida.score : P.challenger ? P.challenger.score : null, giocati = P.board.players;
    var k = vs == null ? null : p > vs ? 'win' : p < vs ? 'loss' : 'tie', h, q, stagioni = range();
    if (risposta) conta('event:quiz_reply_open:' + slug);
    if (k) {
      h = el('h2', 'esito', T[lang][k === 'tie' && p >= tot ? 'tieFull' : k === 'loss' && vs - p < 3 ? 'lossNear' : k]);
      q = quadro('duello ' + k, risposta ? T[lang].repliedOn : T[lang].kicker + (stagioni && ' · ' + stagioni), serie, [h, gruppo('righe', [
        riga(p >= vs ? 'vince' : 'cede', T[lang].you, p), riga(vs >= p ? 'vince' : 'cede', T[lang][risposta ? 'replied' : 'them'], vs)])]);
      live.textContent = h.textContent + '. ' + t(k + 'Text', { p: p, a: vs });
    } else if (mio) {
      h = el('h2', null, T[lang].result); nota = null;
      q = quadro('mio', T[lang].mine, serie, [h, punteggio(p, tot)]);
    } else {
      var f = fascia(p, tot);
      h = el('h2', 'esito', f[0]);
      q = quadro('solo', T[lang].kicker + (stagioni && ' · ' + stagioni), serie, [h, punteggio(p, tot), riga('attesa', f[1])]);
      live.textContent = f[0] + '. ' + t('of', { p: p, t: tot }) + '.';
    }
    nota = nota && !risposta && !(nota === 'played' && rigiocata()) ? el('p', 'piccola', T[lang][nota]) : null;
    var msg = el('div', 'detto'); // qui sotto finisce l'esito della condivisione
    var tab = tabellone();
    var poi = t('sent', { d: T[lang][mio && giocati ? 'above' : 'below'] });
    function manda(cls, testo, contro) { return btn(cls, T[lang][testo], function () { condividi(contro, msg, contro == null ? poi : T[lang].sentReply); }); }
    var azioni = gruppo('az', !k ? [manda('pill', mio && giocati ? 'third' : 'share', null), giocati ? null : el('p', 'piccola', T[lang].how)]
      : risposta ? [manda('pill', 'third', null), manda('pill alt', 'replyBack', vs)]
      : [manda('pill', 'reply', vs), el('p', 'piccola', T[lang].notice), manda('pill alt', 'third', null)]);
    azioni.append(copia(msg, poi, k && contro()));
    var app = gruppo('box app', [el('h3', null, T[lang].appTitle), el('p', null, T[lang].app)]);
    try { app.append(window.QuizShare.stores({ lang: lang, slug: slug, invited: !!daChi || !!P.challenger, src: src })); } catch (e) {}
    app.append(el('p', 'updated', T[lang].appNote));
    if (altri) {
      altri.querySelector('h2, h3').textContent = T[lang][k === 'loss' ? 'rematch' : 'other'];
      altri.querySelectorAll('a').forEach(function (a) { a.href = a.getAttribute('href').split('?')[0] + '?src=' + (src === 'prova' || src === 'coppie' ? src : 'rivincita'); });
    }
    mostra([q, k ? nota : null, mio && giocati ? tab : null, azioni, msg, carta(risposta || k === 'loss' ? null : vs, poi), mio && giocati ? null : tab,
      P.review.length ? revisione() : null, k ? null : nota, btn('again', T[lang].again, daCapo), altri, app],
    h, 'fine', h.textContent, risposta ? T[lang].repliedOn + ' ' + serie : mio ? T[lang].mine : null);
  }
  function daCapo() {
    if (invito && P.code === codice) { location.href = pubblica() + '#da-capo'; return; } // dal proprio link si rigioca sulla pagina pubblica: da soli, e ricaricando si ritrova la partita nuova
    P = null; picks = []; daChi = null; ancora = true; if (invito) invitoAperto(); else inizio();
  }

  // ---- link, copia e immagine. Ogni azione parte subito, dentro il tocco: dopo un'attesa il telefono non apre più il menu ----
  function indirizzo(c, r) { // r = l'invito a cui si risponde: chi l'ha mandato può aver giocato più volte, e deve leggere lo stesso confronto
    var S = window.QuizShare, l = S ? S.link(slug, lang, c) : location.origin + (lang === 'it' ? '/it/sfida/' : '/en/challenge/') + slug + '/?s=' + c;
    return l + (r ? '&r=' + r : '') + (src === 'prova' || src === 'coppie' ? '&src=' + src : ''); // prove e coppie osservate si riconoscono anche dall'altra parte
  }
  /// Dice com'è andata, mai "inviato": il browser non lo sa. Annullare non cambia nulla.
  function riferisci(azione, msg, testo, k, poi) { // k = 'copied' (messaggio e link) o 'copiedLink'
    return azione.catch(function () { return 'manual'; }).then(function (r) {
      if (r === 'cancelled') return r;
      msg.textContent = '';
      if (r !== 'manual') {
        var righe = [r === 'copied' ? T[lang][k] : null, poi].filter(Boolean);
        righe.forEach(function (x) { msg.append(el('p', 'piccola', x)); }); live.textContent = righe.join(' ');
        msg.scrollIntoView({ block: 'nearest' }); // nei duelli, su un telefono basso, la riga nasce sotto lo schermo
        return r;
      }
      var l = el('label', 'manuale', T[lang][k === 'copied' ? 'manual' : 'manualLink']), c = el('textarea'); c.readOnly = true; c.rows = k === 'copied' ? 5 : 3; c.value = testo;
      l.append(c); msg.append(l); c.focus(); c.select();
      return r;
    });
  }
  /// quale = 'message' o 'pass': il testo di QuizShare che accompagna il link.
  function affida(quale, o, c, msg, poi, r) {
    var S = window.QuizShare, testo = S ? S[quale](o) : '', link = indirizzo(c, r);
    return riferisci(S ? S.open({ text: testo, url: link }) : Promise.resolve('manual'), msg, (testo + ' ' + link).trim(), 'copied', poi);
  }
  function copiato(r) { if (r === 'copied') conta('event:quiz_link_copied:' + slug); }
  function condividi(vs, msg, poi) {
    conta('event:quiz_share_open:' + slug);
    affida('message', { lang: lang, show: P.quiz['show_' + lang], range: range(), score: P.score, total: P.quiz.total, versus: vs, rematch: !!altri }, P.code, msg, poi, vs != null && contro()).then(copiato);
  }
  function copia(msg, poi, r) {
    var S = window.QuizShare, link = indirizzo(P.code, r);
    return btn('again copia', T[lang].copy, function () { riferisci(S ? S.copy(link) : Promise.resolve('manual'), msg, link, 'copiedLink', poi).then(copiato); });
  }

  /// La card del risultato (QuizCard). Si disegna all'apertura, così il file è pronto prima del tocco. Mai il codice d'invito.
  function carta(vs, poi) {
    var C = window.QuizCard; if (!C) return null;
    var serie = P.quiz['show_' + lang], n = { s: serie, p: P.score, t: P.quiz.total }, o = { lang: lang, show: serie, range: range(), score: n.p, total: n.t, versus: vs };
    var pronte = {}, scelta, f = null, box = el('details', 'box carta'), msg = el('div', 'detto'), come = el('div', 'detto'), img = el('img');
    img.alt = t('cardAlt', n);
    function dillo(k) { come.textContent = ''; come.append(el('p', 'piccola', T[lang][k])); live.textContent = T[lang][k]; }
    var manda = btn('pill alt', T[lang].cardSend, function () {
      C.send(f).then(function (r) { if (r === 'shared') conta('event:quiz_card_shared:' + slug); if (r === 'manual') dillo('cardShut'); });
    });
    var salva = btn('pill alt', T[lang].cardSave, function (e) {
      if (e.detail > 1) return; // un doppio tocco non scarica due volte
      C.save(f); conta('event:quiz_card_saved:' + slug); dillo('cardHold');
    });
    var foto = gruppo('foto', [img]), az = gruppo('az', [manda, salva]), forme = el('fieldset', 'forme'), nota = el('p', 'piccola', T[lang].cardHow);
    forme.append(el('legend', 'sr', T[lang].card));
    [['storia', 'story'], ['quadrato', 'square']].forEach(function (x, i) {
      var l = el('label'), r = el('input'); r.type = 'radio'; r.name = 'forma'; r.checked = !i;
      r.addEventListener('change', function () { disegna(x[0]); });
      l.append(r, el('span', null, T[lang][x[1]])); forme.append(l);
    });
    function mostrala(k) {
      if (scelta !== k) return; // intanto ne ha scelta un'altra
      f = pronte[k].f; img.src = pronte[k].src; foto.dataset.forma = k;
      manda.hidden = !C.canSend(f); manda.disabled = salva.disabled = false;
    }
    function disegna(k) {
      scelta = k;
      if (pronte[k]) return mostrala(k);
      manda.disabled = salva.disabled = true;
      Promise.resolve().then(function () { return C.draw(Object.assign({ format: k }, o)); })
        .then(function (cv) { return C.file(cv, 'showmates ' + serie + ' ' + t('of', n)); })
        .then(function (x) { return new Promise(function (ok, no) { var r = new FileReader(); r.onload = function () { ok({ f: x, src: r.result }); }; r.onerror = no; r.readAsDataURL(x); }); }) // data: e non blob:, che la CSP ferma
        .then(function (x) { pronte[k] = x; mostrala(k); })
        .catch(function () { [forme, foto, az, nota].forEach(function (e) { e.remove(); }); dillo('cardFail'); });
    }
    foto.dataset.forma = 'storia'; manda.hidden = true;
    box.append(el('summary', null, T[lang].card), forme, foto, az, come, nota, copia(msg, poi), msg);
    box.addEventListener('toggle', function () { if (box.open && !scelta) disegna('storia'); });
    return box;
  }

  function tabellone() {
    var b = P.board, n = b.players, box = el('section', 'box tab'), h = el('h3', null, n > 1 ? t('boardN', { n: n }) : T[lang]['board' + (n ? 1 : 0)]);
    box.append(h);
    if (!n) box.append(el('p', null, T[lang].empty), el('p', 'piccola', T[lang].keep));
    if (n > b.scores.length) box.append(el('p', 'updated', t('last', { n: b.scores.length })));
    if (n) {
      var ul = el('ul');
      b.scores.forEach(function (s) {
        var li = el('li'); li.append(el('b', null, t('of', { p: s.score, t: P.quiz.total })), ' ', el('span', null, T[lang][s.score > P.score ? 'better' : s.score < P.score ? 'worse' : 'same']));
        ul.append(li);
      });
      box.append(ul);
    }
    var agg = btn('again', T[lang].refresh, function () {
      if (occupato) return;
      occupato = true; agg.setAttribute('aria-disabled', 'true'); live.textContent = '';
      api('web_quiz_invite', { p_code: P.code }).then(function (v) { // dal codice: vale anche per il primo link di chi ha rigiocato
        P.board = v.board; occupato = false;
        var nuovo = tabellone(); box.replaceWith(nuovo); nuovo.querySelector('.again').focus({ preventScroll: true });
        live.textContent = T[lang].refreshed + ' ' + nuovo.querySelector('h3').textContent + '.';
      }).catch(function (e) {
        occupato = false; agg.removeAttribute('aria-disabled'); avviso.textContent = T[lang][causa(e)][1] || '';
      });
    });
    var avviso = el('p', 'avviso'); avviso.setAttribute('role', 'alert');
    box.append(avviso, agg);
    return box;
  }
  function revisione() {
    var d = el('details', 'box'), ol = el('ol');
    d.append(el('summary', null, T[lang].review), ol);
    P.review.forEach(function (q) {
      var li = el('li'), o = loc(q, 'options'), giusta = q.picked === q.answer;
      li.append(el('p', 'dom', loc(q, 'question')));
      function riga(segno, cls, nome, testo) {
        var r = el('p', cls), m = el('span', 'mark', segno); m.setAttribute('aria-hidden', 'true'); r.append(m, ' ' + nome + ': ' + testo); li.append(r);
      }
      if (!giusta) riga('✗', 'wrong', T[lang].yourA, o[q.picked]);
      riga('✓', 'right', T[lang].rightA, o[q.answer]);
      ol.append(li);
    });
    return d;
  }

  // ---- apertura della pagina ----
  function invitoAperto(avviso, ultima) { // ultima: l'ultima partita finita, quando P è la prima
    sfida = null; attesa();
    return api('web_quiz_invite', { p_code: codice, p_play: P ? P.play : null }).then(function (v) {
      var m = v && P && P.quiz.version !== v.quiz.version && trova('v', v.quiz.version); // le domande sono cambiate: vale la prima partita su quelle dell'invito
      if (m) return api('web_quiz_play', { p_play: m.p }).then(function (p) { P = p; return api('web_quiz_invite', { p_code: codice, p_play: p.play }); });
      if (!v || v.reply || !ultima || aChi && P.code === aChi) return v; // il link dice già a quale partita risponde
      // l'amico può aver risposto all'ultima partita, non alla prima
      return api('web_quiz_invite', { p_code: codice, p_play: ultima }).then(function (w) {
        return !w || !w.reply ? v : api('web_quiz_play', { p_play: ultima }).then(function (p) { P = p; return w; });
      });
    }).then(function (v) {
      if (!v || v.quiz.slug !== slug) return ferma('missing');
      sfida = v;
      // già giocato con le stesse domande: confronto, senza rigiocare. Con una versione diversa si gioca quella dell'invito
      if (P && P.finished && P.quiz.version === v.quiz.version) return esito('played');
      // stesse domande lasciate a metà da un altro invito: le risposte già date restano
      if (!P || P.quiz.version !== v.quiz.version) picks = [];
      P = null; daChi = null;
      if (!v.active) return ferma('off');
      if (v.expired) return ferma('expired');
      if (!ancora && !giaFatta(v.quiz.version)) conta('event:quiz_invite_open:' + slug);
      inizio(avviso);
    }).catch(function (e) { ferma(causa(e), function () { invitoAperto(avviso, ultima); }); });
  }
  function apri(avviso) {
    var s = leggi();
    P = null; sfida = null; ancora = false; picks = []; daChi = null;
    var capo = location.hash === '#da-capo'; if (capo) history.replaceState(history.state, '', location.pathname + location.search); // vale una volta sola
    if (invito && !codice) return ferma('missing');
    if (!s) return invito ? invitoAperto(avviso) : inizio(avviso);
    attesa();
    // sui link vale la partita giusta: la mia di quel link, l'ultima nata da lì (anche a metà), quella a cui la risposta risponde. Se no la prima
    var mia = invito && (trova('c', codice) || (s.code || s.from !== qui) && (mie.filter(function (m) { return m.f === qui; }).pop() || trova('c', aChi) || mie.length && trova('v', mie[mie.length - 1].v)));
    var id = mia ? mia.p : s.play, da = mia ? mia.f : s.from;
    api('web_quiz_play', { p_play: id }).then(function (p) {
      P = p; picks = p.finished ? [] : s.picks.slice(0, p.questions.length); daChi = da || null;
      if (p.finished && !s.code && id === s.play) scrivi(); // la consegna era arrivata ma la risposta no
      if (invito && p.code !== codice && da !== qui) return invitoAperto(null, id !== s.play && s.code ? s.play : null);
      if (p.finished && capo) return daCapo();
      if (p.finished) return esito(avviso ? 'gone' : 'played');
      history.scrollRestoration = 'manual';
      var st = history.state;
      if (st && st.q >= 0 && st.q <= prossima()) domanda(st.q); else passa(prossima());
    }).catch(function (e) {
      if (perduta(e)) {
        mie = mie.filter(function (m) { return m.p !== id; }); // non c'è più: restano le altre
        if (id === s.play) dimentica(); else riponi(s);
        return apri(s.code || id !== s.play ? null : T[lang].gone);
      }
      ferma(causa(e), function () { apri(avviso); });
    });
  }

  root.addEventListener('click', function (e) {
    // il secondo colpo di un doppio tocco non deve cadere sulla schermata nuova
    if (e.detail > 1 && Date.now() - disegnato < 500) { e.preventDefault(); e.stopPropagation(); }
    mosso = true;
  }, true);
  root.addEventListener('submit', function () { mosso = true; }, true);
  var altra = document.querySelector('[data-lang-link]');
  if (altra) {
    var v = new URLSearchParams(); if (codice) v.set('s', codice); if (aChi) v.set('r', aChi); if (src) v.set('src', src);
    if (v.toString()) altra.href = altra.getAttribute('href').split('?')[0] + '?' + v;
  }
  if (!invito && location.hash !== '#da-capo') conta('/quiz/' + slug);
  apri();
})();
