// Export di Trakt (lo ZIP o i suoi JSON) → CSV, tutto nel browser: la CSP della pagina ha connect-src 'none'.
// Nomi e campi dei file: trakt/trakt-web, settings/export/runRawExport.ts, letto il 27/12/2026.
// Deve girare da Safari 15.0: niente lookbehind nelle espressioni regolari (16.4), niente Array.at (15.4). DecompressionStream (16.4) manca lì: chi sceglie lo ZIP legge NO_ZIP.
// Si importa anche da node (tools/seo/trakt.test.mjs): la parte della pagina, in fondo, parte solo se c'è `document`.

const MB = 1048576;
export const MAX_FILE = 200 * MB, MAX_OUT = 400 * MB; // peso del file scelto; byte usciti dallo ZIP, contati mentre escono
/// Un messaggio da mostrare così com'è. `stop`: non riguarda un file solo, ci si ferma.
export class Problem extends Error { constructor(m, stop) { super(m); this.stop = stop; } }

const UNZIP = 'Unzip it on your device, then choose the JSON files you get.';
const DAMAGED = 'damaged, so its entries are missing. Try exporting from Trakt again.';
const CHANGED = 'Trakt may have changed its export. Write to support@showmates.app and we’ll look into it: file names are enough, don’t send your data.';
const NO_ZIP = () => new Problem(`Your browser can’t open ZIP files on its own. ${UNZIP}`, true);

const KINDS = Object.entries({
  history: /^watched-history[^a-z]*\.json$/i, shows: /^watched-shows[^a-z]*\.json$/i, movies: /^watched-movies[^a-z]*\.json$/i,
  ratings: /^ratings-(movies|shows|seasons|episodes)[^a-z]*\.json$/i, watchlist: /^lists-watchlist[^a-z]*\.json$/i,
  stats: /^user-stats[^a-z]*\.json$/i, errors: /^_errors[^a-z]*\.json$/i,
});
const COLUMNS = {
  episodes: ['show', 'season', 'episode', 'episode_title', 'watched_at', 'tmdb_id'],
  movies: ['title', 'year', 'watched_at', 'tmdb_id', 'imdb_id'],
  ratings: ['type', 'title', 'year', 'season', 'episode', 'episode_title', 'rating', 'rated_at', 'tmdb_id', 'imdb_id'],
  watchlist: ['type', 'title', 'year', 'season', 'episode', 'episode_title', 'listed_at', 'tmdb_id', 'imdb_id'],
};
const num = (n) => n.toLocaleString('en-US');
const some = (a, max = 6) => a.slice(0, max).map((x) => String(x).slice(0, 60)).join(', ') + (a.length > max ? ` and ${num(a.length - max)} more` : '');

// ---------- ZIP ----------
const TAB = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 8; k--;) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n; });
const crc = (c, b) => { for (let i = 0; i < b.length; i++) c = TAB[(c ^ b[i]) & 255] ^ (c >>> 8); return c; };
const view = (b) => new DataView(b.buffer, b.byteOffset, b.byteLength);

/// L'elenco dei file, dalla directory centrale (le misure scritte davanti a ogni file possono mancare).
function entries(b) {
  const v = view(b), u16 = (i) => v.getUint16(i, true), u32 = (i) => v.getUint32(i, true), out = [];
  let e = b.length - 22;
  for (const min = Math.max(0, e - 65535); e >= min && u32(e) !== 0x06054b50;) e--;
  if (e < 0 || u32(e) !== 0x06054b50) throw new Problem('this ZIP is incomplete or damaged. Try downloading it from Trakt again.');
  const big = new Problem(`This ZIP is in a format for very large archives (ZIP64) that this page can’t read. ${UNZIP}`, true);
  if (u16(e + 10) === 0xffff || u32(e + 16) === 0xffffffff) throw big;
  for (let n = u16(e + 10), p = u32(e + 16); n--; p += 46 + u16(p + 28) + u16(p + 30) + u16(p + 32)) {
    if (u32(p) !== 0x02014b50) throw new RangeError();
    const z = { locked: u16(p + 8) & 1, method: u16(p + 10), crc: u32(p + 16), size: u32(p + 20), at: u32(p + 42), name: new TextDecoder().decode(b.subarray(p + 46, p + 46 + u16(p + 28))) };
    if (z.size === 0xffffffff || z.at === 0xffffffff) throw big;
    out.push(z);
  }
  return out;
}
/// Il testo di un file dello ZIP. Il tetto vale sui byte che escono davvero, non sulla misura dichiarata.
async function unzip(b, z, budget) {
  if (z.locked) throw new Problem(`This ZIP is protected with a password. ${UNZIP}`, true);
  if (z.method && z.method !== 8) throw new Problem(`This ZIP uses a compression browsers can’t open. ${UNZIP}`, true);
  const v = view(b), from = z.at + 30 + v.getUint16(z.at + 26, true) + v.getUint16(z.at + 28, true);
  if (v.getUint32(z.at, true) !== 0x04034b50 || from + z.size > b.length) throw new Problem(DAMAGED);
  let s = new Blob([b.subarray(from, from + z.size)]).stream();
  if (z.method) { let d; try { d = new DecompressionStream('deflate-raw'); } catch { throw NO_ZIP(); } s = s.pipeThrough(d); }
  const r = s.getReader(), dec = new TextDecoder();
  let t = '', c = -1;
  try {
    for (let p; !(p = await r.read()).done;) {
      if ((budget.left -= p.value.length) < 0) throw new Problem(`Unzipped, this file goes past ${MAX_OUT / MB} MB, so we stopped. A Trakt export is normally much smaller.`, true);
      c = crc(c, p.value); t += dec.decode(p.value, { stream: true });
    }
  } catch (e) { r.cancel().catch(() => {}); throw e instanceof Problem ? e : new Problem(DAMAGED); }
  if ((c ^ -1) >>> 0 !== z.crc) throw new Problem(DAMAGED);
  return t + dec.decode();
}

// ---------- da Trakt a righe ----------
/// Film, serie, stagione o episodio di voti e watchlist. Titolo e numeri TMDB/IMDb sono sempre del film o della serie.
function item(x, date, ...extra) {
  const o = x?.movie ?? x?.show;
  return o?.title && [x.movie ? 'movie' : x.episode ? 'episode' : x.season ? 'season' : 'show', o.title, o.year,
    x.episode?.season ?? x.season?.number, x.episode?.number, x.episode?.title, ...extra, date, o.ids?.tmdb, o.ids?.imdb];
}

/// files: File del browser (o di node). Torna { tables: [{ name, columns, rows, none }], notes, unused }, oppure lancia un Problem.
export async function convert(files) {
  const rows = { episodes: [], movies: [], ratings: [], watchlist: [] }, todo = Object.fromEntries(KINDS.map(([k]) => [k, []]));
  const notes = [], unused = [], broken = new Map(), seen = new Set(), budget = { left: MAX_OUT };
  let last = performance.now(), twice = 0;
  const breathe = async () => { if (performance.now() - last > 30) { await new Promise((ok) => setTimeout(ok)); last = performance.now(); } }; // la pagina resta viva
  const guard = async (name, job) => {
    try { await job(); } catch (e) {
      if (e instanceof RangeError) e = new Problem(DAMAGED); // indirizzi dello ZIP fuori dal file
      if (!(e instanceof Problem) || e.stop) throw e;
      broken.set(e.message, [...broken.get(e.message) ?? [], name]);
    }
  };
  const add = (name, read) => {
    const base = name.split(/[\\/]/).pop();
    if (!base || base[0] === '.' || /(^|[\\/])__MACOSX[\\/]/.test(name)) return; // cartelle e resti del Mac
    const kind = KINDS.find(([, re]) => re.test(base))?.[0];
    if (kind) todo[kind].push({ name: base, read }); else unused.push(base);
  };

  for (const f of files) await guard(f.name, async () => {
    if (f.size > MAX_FILE) throw new Problem(`larger than ${MAX_FILE / MB} MB, too big for this page.`);
    let b;
    try { b = new Uint8Array(await f.arrayBuffer()); } catch { throw new Problem('your browser couldn’t open it. If it’s a folder, open it and choose the files inside.'); }
    if (!b.length) throw new Problem('empty, 0 bytes. Try downloading it from Trakt again.');
    if (b[0] === 0x50 && b[1] === 0x4b) { for (const z of entries(b)) add(z.name, () => unzip(b, z, budget)); return; }
    if (!/^\s*[[{]/.test(new TextDecoder().decode(b.subarray(0, 64)))) throw new Problem('not a ZIP or a JSON file.');
    add(f.name, () => new TextDecoder().decode(b));
  });

  const broke = () => [...broken].map(([m, names]) => `${some(names)}: ${m}`);
  const DATA = ['history', 'shows', 'movies', 'ratings', 'watchlist'];
  if (!DATA.some((k) => todo[k].length)) {
    if (broken.size) throw new Problem(broke().join(' '));
    if (!unused.length) throw new Problem('There’s nothing inside this ZIP.');
    throw new Problem(`There’s no Trakt history, rating or watchlist file in there. We found: ${some(unused)}. If this came from Trakt’s export page, ${CHANGED}`);
  }

  const read = async (f) => {
    const t = await f.read();
    try { return JSON.parse(t); } catch { throw new Problem(DAMAGED); } // ponytail: un JSON unico da centinaia di MB blocca qui; quelli di Trakt hanno 250 voci. Se cambia: Worker
  };
  /// Legge tutti i file di un tipo, in ordine di numero. `take` torna falso per le voci che non capisce.
  const load = async (kind, take) => {
    let n = 0, bad = 0;
    for (const f of todo[kind].sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }))) await guard(f.name, async () => {
      const list = await read(f);
      if (!Array.isArray(list)) throw new Problem(`not the list we expected, so we skipped it. ${CHANGED}`);
      for (const x of list) { if (!take(x)) bad++; if (!(++n % 1000)) await breathe(); }
      await breathe();
    });
    const what = todo[kind][0]?.name.replace(/\W*\d*\W*\.json$/i, '');
    if (bad) notes.push(bad === n ? `We couldn’t read any of the ${num(n)} entries in ${what}. ${CHANGED}` : `${num(bad)} of the ${num(n)} entries in ${what} had no title or number, so they’re not in the CSV.`);
  };
  const once = (key) => { if (seen.has(key)) { twice++; return false; } return seen.add(key); };

  await load('history', (x) => {
    const m = x?.movie, s = x?.show, e = x?.episode;
    const ok = m?.title || s?.title && Number.isInteger(e?.season) && Number.isInteger(e?.number);
    // stesso numero di visione = stessa visione, letta da due pagine o da due export. Rivedere un episodio dà un numero nuovo
    if (ok && (x.id == null || once(`${x.id} ${x.watched_at}`))) {
      if (m?.title) rows.movies.push([m.title, m.year, x.watched_at, m.ids?.tmdb, m.ids?.imdb]);
      else rows.episodes.push([s.title, e.season, e.number, e.title, x.watched_at, s.ids?.tmdb]);
    }
    return ok;
  });
  const counted = { episodes: rows.episodes.length, movies: rows.movies.length };
  // watched-shows e watched-movies riassumono le stesse visioni: valgono solo se la cronologia non c'è
  if (counted.episodes) unused.push(...todo.shows.map((f) => f.name));
  else await load('shows', (x) => {
    if (!x?.show?.title || !Array.isArray(x.seasons)) return false;
    for (const s of x.seasons) for (const e of s?.episodes ?? []) if (Number.isInteger(e?.number)) rows.episodes.push([x.show.title, s.number, e.number, '', e.last_watched_at, x.show.ids?.tmdb]);
    return true;
  });
  if (counted.movies) unused.push(...todo.movies.map((f) => f.name));
  else await load('movies', (x) => x?.movie?.title && rows.movies.push([x.movie.title, x.movie.year, x.last_watched_at, x.movie.ids?.tmdb, x.movie.ids?.imdb]));
  for (const [k, from] of [['episodes', 'watched-shows'], ['movies', 'watched-movies']]) if (!counted[k] && rows[k].length)
    notes.push(`There are no ${k} in watched-history here, so ${k}.csv comes from ${from}: one row each, with the last date only${k === 'episodes' ? ' and no episode titles' : ''}.`);

  const keep = (to, r) => { if (r && once(`${to} ${r.join('\t')}`)) rows[to].push(r); return r; };
  await load('ratings', (x) => keep('ratings', x?.rating != null && item(x, x.rated_at, x.rating)));
  await load('watchlist', (x) => keep('watchlist', item(x, x?.listed_at)));
  if (twice) notes.push(`${num(twice)} ${twice > 1 ? 'entries were' : 'entry was'} in there twice, and we counted ${twice > 1 ? 'them' : 'it'} once.`);

  // il contatore di Trakt nello stesso export: se la cronologia è più corta, meglio saperlo
  if (todo.stats[0]) await guard(todo.stats[0].name, async () => {
    const s = await read(todo.stats[0]);
    for (const k of ['episodes', 'movies']) if (counted[k] && s?.[k]?.plays * 0.99 > counted[k])
      notes.unshift(`Trakt’s own stats in this export count ${num(s[k].plays)} ${k.slice(0, -1)} plays, but its history files hold ${num(counted[k])}. Some of your history may be missing: try exporting again.`);
  });
  if (todo.errors[0]) await guard(todo.errors[0].name, async () => {
    const list = await read(todo.errors[0]);
    const parts = (Array.isArray(list) ? list : []).map((x) => String(x?.endpoint).replace(/^users\/[^/]+\/|\?.*/g, '') + (x?.totalPages ? ` (${x.fetchedPages} of ${x.totalPages} pages)` : ''));
    notes.unshift(`Trakt marked this export as incomplete${parts.length ? `. It couldn’t finish: ${some(parts)}` : ''}. Export again if you need what’s missing.`);
  });
  notes.unshift(...broke());

  if (!Object.values(rows).some((r) => r.length)) throw new Problem(notes.join(' ') || 'The Trakt files are there, but they’re empty: no plays, ratings or watchlist.');
  const from = { episodes: ['watched-history', 'history', 'shows'], movies: ['watched-history', 'history', 'movies'], ratings: ['ratings', 'ratings'], watchlist: ['lists-watchlist', 'watchlist'] };
  return {
    notes, unused: unused.sort((a, b) => a.localeCompare(b, 'en', { numeric: true })),
    tables: Object.keys(COLUMNS).map((name) => ({ name, columns: COLUMNS[name], rows: rows[name],
      none: from[name].slice(1).some((k) => todo[k].length) ? 'Nothing to put in it: Trakt’s files list none.' : `There’s no ${from[name][0]} file in what you chose.` })),
  };
}

// ---------- CSV ----------
/// Una cella. Un testo che inizia come una formula riceve un apostrofo davanti, o Excel e Google Sheets lo eseguirebbero.
/// Restano intatti i titoli come «-30-»: solo cifre e segni, e un segno in fondo, non sono mai una formula valida.
export function cell(v) {
  let s = String(v ?? '');
  if (typeof v !== 'number' && /^[=+\-@\t\r\n＝＋－＠]/.test(s) && !/^[-+](?:[-+\d. ]*[-+])?$/.test(s)) s = `'${s}`;
  // un Excel che separa con il punto e virgola fa cominciare una cella anche dopo «;» e dopo un a capo. Con uno spazio in mezzo («; -») è testo, e «;-)» non è una formula
  if (typeof v !== 'number') s = s.replace(/([;\r\n]["\t]*)(?=[=+\-@＝＋－＠](?!\)))/g, "$1'");
  return /[",\r\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s;
}
/// Il CSV a pezzi: BOM (senza, Excel sbaglia gli accenti), intestazione, poi 5.000 righe per volta.
export function* csv({ columns, rows }) {
  yield `\ufeff${columns.join(',')}\r\n`;
  for (let i = 0; i < rows.length; i += 5000) yield rows.slice(i, i + 5000).map((r) => `${r.map(cell).join(',')}\r\n`).join('');
}

// ---------- pagina ----------
function start() {
  const input = document.getElementById('file'), status = document.getElementById('status'), out = document.getElementById('result');
  // il testo arriva dal file dell'utente: solo textContent, mai HTML
  const el = (tag, text, kids = [], attrs = {}) => {
    const e = document.createElement(tag);
    if (text != null) e.textContent = text;
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    e.append(...kids);
    return e;
  };
  let turn = 0, urls = [];

  function card(t, blob) {
    const file = `${t.name}.csv`, n = t.rows.length;
    if (!n) return [el('h3', file), el('p', t.none)];
    urls.push(URL.createObjectURL(blob)); // resta valido finché non si sceglie un altro file: Safari lo legge dopo il clic
    const table = el('table', null, [
      el('caption', `First rows of ${file}`, [], { class: 'sr' }),
      el('thead', null, [el('tr', null, t.columns.map((c) => el('th', c, [], { scope: 'col' })))]),
      el('tbody', null, t.rows.slice(0, 5).map((r) => el('tr', null, r.map((v) => el('td', String(v ?? '')))))),
    ]);
    return [
      el('h3', `${file}, ${num(n)} ${n === 1 ? 'row' : 'rows'}`),
      ...n > 5 ? [el('p', `Only the first 5 are shown here. The download has all ${num(n)}.`)] : [],
      el('div', null, [table], { class: 'table-wrap', tabindex: 0, role: 'region', 'aria-label': `Preview of ${file}` }),
      el('p', null, [el('a', `Download ${file}`, [], { class: 'pill', href: urls[urls.length - 1], download: file })]),
    ];
  }

  async function run(files) {
    if (!files.length) return;
    const mine = ++turn;
    for (const u of urls) URL.revokeObjectURL(u);
    urls = [];
    out.replaceChildren();
    status.textContent = 'Reading your file…';
    try {
      const r = await convert(files), blobs = [];
      for (const t of r.tables) {
        const parts = [];
        for (const p of csv(t)) { parts.push(p); await new Promise((ok) => setTimeout(ok)); }
        blobs.push(new Blob(parts, { type: 'text/csv;charset=utf-8' }));
      }
      if (mine !== turn) return; // nel frattempo è stato scelto un altro file
      const [e, m, v, w] = r.tables.map((t) => t.rows.length);
      status.textContent = `Done. Episodes watched: ${num(e)}. Movies watched: ${num(m)}. Ratings: ${num(v)}. Watchlist: ${num(w)}.${r.notes.length ? ' Read the note below before you use the files.' : ''}`;
      out.replaceChildren(
        ...r.notes.length ? [el('div', null, [el('h2', 'Before you use the files'), el('ul', null, r.notes.map((n) => el('li', n)))], { class: 'box' })] : [],
        el('h2', 'Your CSV files'), ...r.tables.flatMap((t, i) => card(t, blobs[i])),
        ...r.unused.length ? [el('details', null, [el('summary', `Files we didn’t use: ${num(r.unused.length)}`), el('p', r.unused.join(', '))])] : [],
      );
    } catch (e) {
      if (mine !== turn) return;
      if (!(e instanceof Problem)) console.error(e);
      status.textContent = e instanceof Problem ? e.message : 'Something went wrong while reading this file. Reload the page and try again.';
    }
  }

  input.disabled = false; // nell'HTML è spento: senza questo script non farebbe niente
  input.addEventListener('click', () => { input.value = ''; }); // così lo stesso file si può scegliere due volte
  input.addEventListener('change', () => run([...input.files]));
  addEventListener('dragover', (e) => e.preventDefault());
  addEventListener('drop', (e) => {
    e.preventDefault();
    const { files } = e.dataTransfer;
    if (files.length) { input.files = files; run([...files]); } // il nome compare accanto al pulsante. Un testo trascinato non ha file
  });
}
if (typeof document !== 'undefined') start();
