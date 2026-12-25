// Sfida web: la fila di dieci poltrone (il logo allungato) e la card da scaricare. Lo usa quiz.js (window.QuizCard).
(function () {
  // Griglia 348x56, passo 34: una sola geometria per la pagina (SVG) e per la card (canvas).
  var BRACCIO = 'M4 20a4 4 0 0 1 4 4v28a4 4 0 0 1-8 0V24a4 4 0 0 1 4-4z';
  var PIENA = 'M18 0h6a8 8 0 0 1 8 8v15a8 8 0 0 1-8 8h-6a8 8 0 0 1-8-8V8a8 8 0 0 1 8-8zM13 34h16a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3v-5a3 3 0 0 1 3-3z';
  var VUOTA = 'M18 0h6a8 8 0 0 1 8 8v7H10V8a8 8 0 0 1 8-8zM14 18h14a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4V22a4 4 0 0 1 4-4z';
  /// [forma, x, accesa] per n risposte giuste: conta solo quante, sempre da sinistra. Mai per domanda.
  function posti(n, quante) {
    var r = [], q = quante || 10;
    for (var i = 0; i <= q; i++) { r.push([BRACCIO, i * 34, n > 0 && i <= n]); if (i < q) r.push([i < n ? PIENA : VUOTA, i * 34, i < n]); }
    return r;
  }
  function fila(n) {
    var NS = 'http://www.w3.org/2000/svg', v = document.createElementNS(NS, 'svg');
    v.setAttribute('viewBox', '0 0 348 56'); v.setAttribute('class', 'fila'); v.setAttribute('aria-hidden', 'true');
    posti(n).forEach(function (o) {
      var p = document.createElementNS(NS, 'path');
      p.setAttribute('d', o[0]); p.setAttribute('transform', 'translate(' + o[1] + ')'); if (o[2]) p.setAttribute('class', 'on');
      v.append(p);
    });
    return v;
  }

  var T = {
    it: { low: 'Tu quante ne prendi?', first: 'Riesci a battermi?', full: 'Riesci a pareggiare?', win: ['Sfida vinta', 'Chi è il prossimo?'], tie: ['Finita pari', 'Tu quante ne prendi?'], loss: ['Stavolta ho perso', 'Tu quante ne prendi?'], me: 'Il mio punteggio', them: 'Chi mi ha sfidato' },
    en: { low: 'How many can you get?', first: 'Can you beat me?', full: 'Can you match it?', win: ['Challenge won', 'Who’s next?'], tie: ['We tied', 'How many can you get?'], loss: ['I lost this one', 'How many can you get?'], me: 'My score', them: 'My challenger' }
  };
  // Misure in px. Storia: testo solo fra 280 e 1520, sopra e sotto ci stanno il profilo e la barra del social (e l'adesivo col link).
  var F = {
    storia: { h: 1920, da: 284, a: 1512, marchio: 66, serie: 190, st: 44, num: 560, esito: 128, frase: 112, ind: 48, riga: 236, cifra: 236, chi: 52, sala: [[1592, 4.3], [1738, 5.6]] },
    quadrato: { h: 1080, da: 58, a: 962, marchio: 48, serie: 138, st: 34, num: 350, esito: 84, frase: 80, ind: 38, riga: 190, cifra: 190, chi: 40, sala: [[1004, 4.3]] }
  };
  var W = 1080, LARGO = 920, X = 80, ORO = '#f2c14e', CHIARO = '#f1ece2', GRIGIO = '#c4bcae';
  function bebas(z) { return z + 'px Bebas, Impact, "Arial Narrow", sans-serif'; }
  function manrope(z) { return '800 ' + z + 'px Manrope, system-ui, sans-serif'; }

  /// Le stesse poltrone sul canvas: accese in un colpo solo, così la luce attorno è una sola.
  function poltrone(c, n, quante, x, y, scala, su, giu, luce) {
    var on = new Path2D(), off = new Path2D();
    posti(n, quante).forEach(function (o) { (o[2] ? on : off).addPath(new Path2D(o[0]), { e: o[1] }); });
    c.save(); c.translate(x, y); c.scale(scala, scala);
    c.save(); c.shadowColor = luce || 'transparent'; c.shadowBlur = 60; c.fillStyle = su; c.fill(on); c.restore();
    c.fillStyle = giu; c.fill(off);
    c.restore();
  }
  function sfuma(c, y0, y1, colori) {
    var g = c.createLinearGradient(0, y0, 0, y1);
    colori.forEach(function (k, i) { g.addColorStop(i / (colori.length - 1), k); });
    return g;
  }
  function oro(c, y0, y1) { return sfuma(c, y0, y1, ['#ffd978', ORO, '#d09a35']); }
  function riquadro(x, y, w, h, r) {
    var a = 'a' + r + ' ' + r + ' 0 0 1 ';
    return new Path2D('M' + (x + r) + ' ' + y + 'h' + (w - 2 * r) + a + r + ' ' + r + 'v' + (h - 2 * r) + a + -r + ' ' + r + 'h' + (2 * r - w) + a + -r + ' ' + -r + 'v' + (2 * r - h) + a + r + ' ' + -r + 'z');
  }
  /// Corpo più grande che sta in una riga larga w.
  function entra(c, font, testo, z, w) { c.font = font(z); return Math.min(z, Math.floor(z * w / c.measureText(testo).width)); }
  function scrivi(c, font, testo, z, x, base, colore, w) {
    z = entra(c, font, testo, z, w || LARGO); c.font = font(z); c.fillStyle = colore; c.fillText(testo, x, base);
  }
  /// Titolo: una riga finché resta grande, altrimenti due righe divise dove si bilanciano meglio.
  function titolo(c, testo, z) {
    var una = { righe: [testo], z: entra(c, bebas, testo, z, LARGO) }, p = testo.split(/\s+/), due = una;
    if (una.z >= z * .66) return una;
    for (var i = 1; i < p.length; i++) {
      var r = [p.slice(0, i).join(' '), p.slice(i).join(' ')], k = Math.min(entra(c, bebas, r[0], z * .68, LARGO), entra(c, bebas, r[1], z * .68, LARGO));
      if (k > due.z) due = { righe: r, z: k };
    }
    return due;
  }

  function fondo(c, f) {
    c.fillStyle = '#0c0b10'; c.fillRect(0, 0, W, f.h);
    // la luce dello schermo: calda, larga, senza bordi
    var cy = (f.da + f.a) / 2 - 40, g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    [[0, .3], [.25, .22], [.5, .11], [.75, .035], [1, 0]].forEach(function (k) { g.addColorStop(k[0], 'rgba(226,160,62,' + k[1] + ')'); });
    c.save(); c.translate(W / 2, cy); c.scale(760, f.h * .5); c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore();
    // le file davanti, viste da dietro e in controluce: la sala continua oltre il bordo
    f.sala.forEach(function (s, i) {
      var y = s[0], k = s[1];
      c.fillStyle = sfuma(c, y - 40, y + 60, ['rgba(12,11,16,0)', '#0c0b10']); c.fillRect(0, y - 40, W, f.h - y + 40);
      var ombra = sfuma(c, 0, 40, i ? ['#30241a', '#17131a', '#0f0d13'] : ['#44321f', '#211a1c', '#121016']);
      poltrone(c, 8, 8, W / 2 - 140 * k + (i ? 17 * k : 0), y, k, ombra);
    });
  }

  function dipingi(o, c, f) {
    var t = T[o.lang === 'it' ? 'it' : 'en'], s = o.score, v = o.versus, duello = v != null, tit = titolo(c, o.show, f.serie);
    var esito = duello ? t[s > v ? 'win' : s < v ? 'loss' : 'tie'] : null;
    var frase = duello ? esito[1] : s >= o.total ? t.full : s * 8 <= o.total * 3 ? t.low : t.first;
    // [altezza, spazio prima, disegno(y)]: gli spazi si dividono quello che avanza, uguale nei due formati
    var pezzi = [[f.marchio * .86, 0, function (y) {
      var h = f.marchio * .86, k = h / 56, z = f.marchio; c.font = bebas(z);
      var w = 76 * k + z * .34 + c.measureText('Showmates').width, x = (W - w) / 2;
      poltrone(c, 2, 2, x, y, k, oro(c, 0, 56), ORO);
      c.textAlign = 'left'; scrivi(c, bebas, 'Showmates', z, x + 76 * k + z * .34, y + h * .5 + z * .35, ORO); c.textAlign = 'center';
    }], [tit.z * (.7 + (tit.righe.length - 1) * .88), 1.25, function (y) {
      tit.righe.forEach(function (r, i) { scrivi(c, bebas, r, tit.z, W / 2, y + tit.z * (.7 + i * .88), CHIARO); });
    }], [f.st * .74, .8, function (y) { scrivi(c, manrope, 'Quiz' + (o.range ? ' · ' + o.range : ''), f.st, W / 2, y + f.st * .74, GRIGIO); }]];

    if (duello) {
      pezzi.push([f.esito * .7, 1, function (y) { scrivi(c, bebas, esito[0], f.esito, W / 2, y + f.esito * .7, s < v ? CHIARO : oro(c, y, y + f.esito * .7)); }]);
      [[t.me, s, s >= v], [t.them, v, v >= s]].forEach(function (r, i) {
        pezzi.push([f.riga, i ? .4 : .8, function (y) {
          var h = f.riga, m = h * .1, q = h - 2 * m, xt = X + m, xf = xt + q + h * .14, wf = X + LARGO - h * .16 - xf, k = wf / 348, su = r[2] ? oro(c, 0, 56) : GRIGIO;
          var box = riquadro(X, y, LARGO, h, 34);
          c.fillStyle = sfuma(c, y, y + h, ['#1b1820', '#141219']); c.fill(box);
          c.lineWidth = 4; c.strokeStyle = r[2] ? '#a57f2c' : '#2a2731'; c.stroke(box);
          // cifra su palette, come sul tabellone della pagina
          c.fillStyle = sfuma(c, y + m, y + m + q, ['#322d39', '#262230', '#1d1a24']); c.fill(riquadro(xt, y + m, q, q, 24));
          var z = entra(c, bebas, String(r[1]), f.cifra, q * .86);
          scrivi(c, bebas, String(r[1]), z, xt + q / 2, y + h / 2 + z * .35, r[2] ? oro(c, y + m, y + m + q) : GRIGIO);
          c.fillStyle = 'rgba(12,11,16,.8)'; c.fillRect(xt, y + h / 2 - 2, q, 4);
          var alto = f.chi * .74 + h * .08 + 56 * k, y0 = y + (h - alto) / 2;
          c.textAlign = 'left'; scrivi(c, manrope, r[0], f.chi, xf, y0 + f.chi * .74, CHIARO, wf); c.textAlign = 'center';
          poltrone(c, r[1], 10, xf, y0 + f.chi * .74 + h * .08, k, su, '#5d565b');
        }]);
      });
    } else {
      pezzi.push([f.num * .7, 1.1, function (y) {
        var z = f.num, p = z * .46, base = y + z * .7; c.font = bebas(p); var wp = c.measureText('/' + o.total).width;
        c.font = bebas(z); var wn = c.measureText(String(s)).width, x = (W - wn - wp - z * .03) / 2;
        c.textAlign = 'left';
        c.save(); c.shadowColor = 'rgba(242,180,70,.45)'; c.shadowBlur = z * .2; scrivi(c, bebas, String(s), z, x, base, oro(c, y, base)); c.restore();
        scrivi(c, bebas, '/' + o.total, p, x + wn + z * .03, base, GRIGIO); c.textAlign = 'center';
      }], [LARGO / 348 * 56, .9, function (y) { poltrone(c, s, 10, X, y, LARGO / 348, oro(c, 0, 56), '#5d565b', 'rgba(242,180,70,.4)'); }]);
    }
    pezzi.push([f.frase * .7, 1.1, function (y) { scrivi(c, bebas, frase, f.frase, W / 2, y + f.frase * .7, CHIARO); }],
      [f.ind * .74, .75, function (y) { scrivi(c, manrope, 'showmates.app/quiz', f.ind, W / 2, y + f.ind * .74, ORO); }]);

    var alti = 0, vuoti = 0, y = f.da;
    pezzi.forEach(function (p) { alti += p[0]; vuoti += p[1]; });
    var spazio = (f.a - f.da - alti) / vuoti;
    fondo(c, f); c.textAlign = 'center';
    pezzi.forEach(function (p) { y += p[1] * spazio; p[2](y); y += p[0]; });
  }

  /// Card 1080 di larghezza: solo marchio, serie, intervallo, punteggi e indirizzo. Mai risposte né codice d'invito.
  function draw(o) {
    // se un carattere non arriva entro 3 secondi si disegna con quello di ripiego
    var pronti = Promise.all([document.fonts.load(bebas(100)), document.fonts.load(manrope(40))]).catch(function () {});
    return Promise.race([pronti, new Promise(function (ok) { setTimeout(ok, 3000); })]).then(function () {
      var f = F[o.format] || F.storia, cv = document.createElement('canvas');
      cv.width = W; cv.height = f.h;
      dipingi(o, cv.getContext('2d'), f);
      return cv;
    });
  }

  /// Da chiamare appena il risultato è a schermo: nel tocco sarebbe tardi. Il nome diventa minuscole e trattini.
  function file(canvas, nome) {
    var n = nome.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\.png$/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'showmates-quiz';
    return new Promise(function (ok) { canvas.toBlob(ok, 'image/png'); }).then(function (b) { return b ? new File([b], n + '.png', { type: 'image/png' }) : null; });
  }
  /// Solo il file: con testo o url insieme canShare può dire sì anche dove i file non passano.
  function canSend(f) {
    try { return !!f && !!navigator.share && !!navigator.canShare && navigator.canShare({ files: [f] }); } catch (e) { return false; }
  }
  /// Dentro il tocco, senza attese prima. 'shared' = affidata al sistema, non arrivata. 'manual': resta il pulsante Salva.
  function send(f) {
    if (!canSend(f)) return Promise.resolve('manual');
    return navigator.share({ files: [f] }).then(function () { return 'shared'; }, function (e) {
      return e && (e.name === 'AbortError' || e.name === 'InvalidStateError') ? 'cancelled' : 'manual';
    });
  }
  /// Il browser non dice se il file è stato salvato davvero.
  function save(f) {
    var u = URL.createObjectURL(f), a = document.createElement('a');
    a.href = u; a.download = f.name; document.body.append(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(u); }, 60000);
  }

  window.QuizCard = { fila: fila, draw: draw, file: file, canSend: canSend, send: send, save: save };
})();
