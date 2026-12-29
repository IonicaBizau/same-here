// Pure logic: no DOM, no storage. Tested in test/core.test.js.
import { HOBBIES, LIST, CATEGORIES } from './hobbies.js';

export const NO = 1, TRY = 2, LOVE = 3; // 0 = not answered

/* ---------- share links ---------- */

const toB64 = bytes => btoa(String.fromCharCode(...bytes))
  .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const fromB64 = s => Uint8Array.from(
  atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));

export const cleanName = s => [...String(s).replace(/\s+/g, ' ').trim()].slice(0, 24).join('');

/** Pack a person as id.name.answers, two bits per hobby. */
export function encodePerson(p) {
  const bytes = new Uint8Array(Math.ceil(HOBBIES.length / 4));
  for (const [i, v] of Object.entries(p.ans)) bytes[i >> 2] |= v << ((i & 3) * 2);
  return [p.id, toB64(new TextEncoder().encode(p.name)), toB64(bytes)].join('.');
}

/** Returns a person, or null when the text is not a valid payload. */
export function decodePerson(text) {
  try {
    const [id, name, data, extra] = text.split('.');
    if (extra !== undefined || !/^[a-z0-9]{6,12}$/.test(id)) return null;
    const bytes = fromB64(data), ans = {};
    for (let i = 0; i < Math.min(HOBBIES.length, bytes.length * 4); i++) {
      const v = (bytes[i >> 2] >> ((i & 3) * 2)) & 3;
      if (v) ans[i] = v;
    }
    const n = cleanName(new TextDecoder('utf-8', { fatal: true }).decode(fromB64(name)));
    return n ? { id, name: n, ans } : null;
  } catch { return null; }
}

/** '#i=…' is an invitation (one person); '#r=…~…' is a finished result. */
export function parseHash(hash) {
  const m = /^#([ir])=(.+)$/.exec(hash);
  if (!m) return null;
  const people = m[2].split('~').map(decodePerson);
  const want = m[1] === 'i' ? 1 : 2;
  if (people.length !== want || people.includes(null)) return { kind: 'broken' };
  if (want === 2 && people[0].id === people[1].id) return { kind: 'broken' };
  return { kind: m[1] === 'i' ? 'invite' : 'result', people };
}

/* ---------- quiz ---------- */

// Each option nudges a taste profile. c: categories, p: place, e: effort,
// m: money, s: company.
export const QUIZ = [
  { q: 'You have a free day and no plans. What sounds best?', o: [
    ['Boots on, out into the hills', { c: 'adventure nature', p: 'o', e: 3 }],
    ['A slow breakfast, then a book', { c: 'calm words', p: 'i', e: 1 }],
    ['Something half-built on the table', { c: 'make craft tech', p: 'i' }],
    ['A market, a village, a new street', { c: 'travel collect drink', p: 'o', e: 1 }]] },
  { q: 'What would you like to have at the end of a good day off?', o: [
    ['Something I made with my hands', { c: 'make craft art' }],
    ['Tired legs', { c: 'move sport adventure', e: 3 }],
    ['A story to tell', { c: 'travel stage adventure' }],
    ['A clear head', { c: 'calm nature garden', e: 1 }]] },
  { q: 'Pick a room to be let loose in.', o: [
    ['A kitchen with a full pantry', { c: 'food drink', p: 'i' }],
    ['A workshop with every tool', { c: 'make tech', p: 'i' }],
    ['A studio with paint and instruments', { c: 'art music stage', p: 'i' }],
    ['No room. The garden, please', { c: 'garden animal nature', p: 'o' }]] },
  { q: 'How do you feel about getting out of breath?', o: [
    ['Love it, the harder the better', { c: 'sport move', e: 3 }],
    ['Fine, if the view is worth it', { c: 'adventure water winter', e: 2 }],
    ['A gentle walk is plenty', { c: 'nature travel', e: 1 }],
    ['I would rather sit down', { c: 'game words calm', e: 1 }]] },
  { q: 'A rainy evening at home. You reach for…', o: [
    ['A puzzle or a quiet game', { c: 'game', p: 'i' }],
    ['An instrument or a playlist', { c: 'music', p: 'i' }],
    ['Yarn, paper or paint', { c: 'craft art', p: 'i' }],
    ['Photos, albums and stories', { c: 'stage', p: 'i' }]] },
  { q: 'What kind of company suits a hobby best?', o: [
    ['Just the two of us', { s: 'd' }],
    ['A whole group', { s: 'g', c: 'people sport' }],
    ['Side by side, each on our own thing', { s: 's', c: 'words art craft' }],
    ['Animals count as company', { c: 'animal nature' }]] },
  { q: 'How much would you spend to start something new?', o: [
    ['Close to nothing', { m: 1 }],
    ['A little, for decent gear', { m: 2 }],
    ['It’s fine if it costs, when I love it', { m: 3 }]] },
  { q: 'Which of these would you brag about?', o: [
    ['Speaking another language', { c: 'learn travel' }],
    ['Fixing what everyone else threw out', { c: 'tech make' }],
    ['Feeding twelve people without panic', { c: 'food people' }],
    ['Singing or playing for others', { c: 'stage music' }]] },
  { q: 'Pick somewhere to spend a holiday.', o: [
    ['By the sea or a lake', { c: 'water', p: 'o' }],
    ['In the snow', { c: 'winter', p: 'o' }],
    ['In an old city full of museums', { c: 'collect travel learn' }],
    ['In a cabin with a fireplace', { c: 'calm words game nature' }]] },
  { q: 'What do you lose track of time doing?', o: [
    ['Working out how something works', { c: 'tech learn game' }],
    ['Talking with people', { c: 'people drink', s: 'g' }],
    ['Making things look beautiful', { c: 'art craft garden stage' }],
    ['Digging into the past', { c: 'collect words learn' }]] },
];

const RANK = [1, 0.6, 0.35, 0.2]; // how much a 1st, 2nd, 3rd, 4th choice counts

/** Turn picks into a taste profile: per question, option indexes, favourite first. */
export function tasteFrom(picks) {
  const t = { c: {}, p: {}, e: {}, s: {}, m: 0 };
  picks.forEach((ranked, qi) => ranked.forEach((pick, place) => {
    const fx = QUIZ[qi].o[pick][1], w = RANK[place];
    for (const c of (fx.c || '').split(' ').filter(Boolean)) t.c[c] = (t.c[c] || 0) + w;
    for (const k of ['p', 'e', 's']) if (fx[k]) t[k][fx[k]] = (t[k][fx[k]] || 0) + w;
    if (fx.m) t.m = Math.max(t.m, fx.m); // the most they would be happy to spend
  }));
  return t;
}

export const topCategories = (taste, n = 4) => Object.entries(taste.c)
  .sort((a, b) => b[1] - a[1]).slice(0, n).map(([c]) => c);

/* ---------- which card next ---------- */

// The point is doing things together, so hobbies for two always go first.
const TOGETHER = { d: 1.2, g: 0.2, s: -1.2 };
const forTwoFirst = (p, q) => (q.company === 'd') - (p.company === 'd') || q.meaning - p.meaning;

/** How well a hobby fits, from the quiz plus what was answered so far. */
export function makeScorer(person) {
  const t = person.taste;
  const learned = { cat: {}, place: {}, effort: {}, meaning: {} };
  for (const [i, v] of Object.entries(person.ans)) {
    const h = HOBBIES[i], w = v === LOVE ? 1.2 : v === TRY ? 0.8 : -1;
    for (const k in learned) {
      const slot = learned[k][h[k]] ||= [0, 0];
      slot[0] += w; slot[1]++;
    }
  }
  const lean = (k, v) => { const s = learned[k][v]; return s ? s[0] / (s[1] + 2) : 0; };
  return h => {
    let x = TOGETHER[h.company] + 2 * lean('cat', h.cat) + 0.6 * lean('place', h.place) + 0.6 * lean('effort', h.effort)
      + 0.6 * lean('meaning', h.meaning);
    if (t) {
      x += 0.9 * (t.c[h.cat] || 0);
      x += 0.25 * ((t.p[h.place] || 0));
      x += 0.35 * (t.e[h.effort] || 0);
      x += 0.5 * (t.s[h.company] || 0);
      if (t.m && h.cost > t.m) x -= 0.9 * (h.cost - t.m);
    }
    return x;
  };
}

/**
 * Next hobby to show. Mostly good fits, some surprises, and, when comparing
 * with someone, over half from what they answered so the two lists can meet.
 * That includes their noes: drawing only on yeses would inflate the match.
 */
export function nextHobby(person, other, skipped = new Set(), rnd = Math.random) {
  const open = LIST.filter(h => !person.ans[h.id] && !skipped.has(h.id));
  if (!open.length) return null;
  if (other && rnd() < 0.6) {
    const yes = open.filter(h => other.ans[h.id] >= TRY);
    const no = open.filter(h => other.ans[h.id] === NO);
    const theirs = no.length && (!yes.length || rnd() < 0.35) ? no : yes;
    if (theirs.length) return theirs[Math.floor(rnd() * theirs.length)];
  }
  if (rnd() < 0.2) {
    const shared = open.filter(h => h.company !== 's');
    if (shared.length) return shared[Math.floor(rnd() * shared.length)];
  }
  const score = makeScorer(person);
  let best = null, top = -Infinity;
  for (const h of open) {
    const s = score(h) + rnd() * 2;
    if (s > top) { top = s; best = h; }
  }
  return best;
}

/* ---------- rounds: same cards on two devices, compared by a typed code ---------- */

export const ROUND_SIZE = 40, MAX_ROUND = 999;
const ROUND_POOL = 845; // frozen, so hobbies added later never change a round

/** The same 40 hobbies for two, in the same order, for everyone who enters this number. */
export function roundCards(round) {
  let s = round * 2654435761 >>> 0;
  const rnd = () => { // mulberry32
    s = s + 0x6D2B79F5 | 0;
    let t = Math.imul(s ^ s >>> 15, 1 | s);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  const shuffle = a => {
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const by = {};
  for (const h of shuffle(LIST.filter(h => h.id < ROUND_POOL && h.company === 'd'))) (by[h.cat] ||= []).push(h);
  const piles = shuffle(Object.values(by)), out = [];
  for (let i = 0; out.length < ROUND_SIZE; i++) out.push(piles[i % piles.length].pop());
  return out;
}

const DIGITS = '0123456789ABCDEFGHJKMNPQRSTVWXYZ'; // no I, L, O, U: easy to misread

// Raise this whenever roundCards deals differently, so older codes are refused
// instead of being read against the wrong cards.
const DEAL = 2n;

/** Round number, 40 answers and a check value in 20 characters. */
export function roundCode(round, ans) {
  let n = BigInt(round);
  for (const h of roundCards(round)) n = n * 4n + BigInt(ans[h.id] || 0);
  n = n * 1024n + (n + DEAL) % 1021n;
  let s = '';
  for (let i = 0; i < 20; i++) { s = DIGITS[Number(n % 32n)] + s; n /= 32n; }
  return s.match(/.{4}/g).join('-');
}

/** Returns { round, ans }, or null when the code was mistyped. */
export function readRoundCode(text) {
  const s = text.toUpperCase().replace(/[\s\-–—]/g, '').replace(/O/g, '0').replace(/[IL]/g, '1');
  if (s.length !== 20 || [...s].some(c => !DIGITS.includes(c))) return null;
  let n = [...s].reduce((x, c) => x * 32n + BigInt(DIGITS.indexOf(c)), 0n);
  const check = n % 1024n; n /= 1024n;
  if ((n + DEAL) % 1021n !== check) return null;
  const vals = [];
  for (let i = 0; i < ROUND_SIZE; i++) { vals.unshift(Number(n % 4n)); n /= 4n; }
  const round = Number(n);
  if (round < 1 || round > MAX_ROUND) return null;
  const ans = {};
  roundCards(round).forEach((h, i) => { if (vals[i]) ans[h.id] = vals[i]; });
  return { round, ans };
}

/* ---------- full code: everything a person answered, to copy and paste ---------- */

// Bits: 40 id, 7 name length, name bytes, 3 k, 12 count, then for each answer the
// gap since the previous one (Rice code, parameter k) and 0 = no, 10 = try, 11 = love.
// A 16-bit checksum follows. Few answers make a short code.
const ID_CHARS = 'abcdefghijklmnopqrstuvwxyz234567';
const checksum = bytes => bytes.reduce((c, b) => {
  c ^= b << 8;
  for (let i = 0; i < 8; i++) c = (c & 0x8000 ? c << 1 ^ 0x1021 : c << 1) & 0xFFFF;
  return c;
}, 0xFFFF);

export function fullCode(p) {
  const bits = [], put = (v, n) => { while (n--) bits.push(v >> n & 1); };
  for (const c of p.id) put(ID_CHARS.indexOf(c), 5);
  const name = new TextEncoder().encode(p.name).slice(0, 127);
  put(name.length, 7); name.forEach(b => put(b, 8));
  const ids = LIST.filter(h => p.ans[h.id]).map(h => h.id).sort((a, b) => a - b);
  const gaps = ids.map((id, i) => id - (i ? ids[i - 1] + 1 : 0));
  const size = k => gaps.reduce((n, g) => n + (g >> k) + 1 + k, 0);
  const k = [0, 1, 2, 3, 4, 5, 6, 7].reduce((a, b) => (size(b) < size(a) ? b : a));
  put(k, 3); put(ids.length, 12);
  ids.forEach((id, i) => {
    for (let q = gaps[i] >> k; q; q--) bits.push(1);
    bits.push(0); put(gaps[i] & (1 << k) - 1, k);
    if (p.ans[id] === NO) bits.push(0); else { bits.push(1); bits.push(p.ans[id] === LOVE ? 1 : 0); }
  });
  while (bits.length % 8) bits.push(0);
  const bytes = [];
  for (let i = 0; i < bits.length; i += 8) bytes.push(parseInt(bits.slice(i, i + 8).join(''), 2));
  const sum = checksum(bytes);
  return `SH1.${toB64([...bytes, sum >> 8, sum & 255])}`;
}

export const looksFull = text => /SH1\s*\./.test(text);

/** Finds a full code anywhere in pasted text. Returns a person, or null. */
export function readFullCode(text) {
  try {
    const all = fromB64(/SH1\.([\w-]+)/.exec(text.replace(/\s+(?=[\w-]*$)/g, ''))[1]);
    const bytes = all.slice(0, -2);
    if (checksum(bytes) !== (all.at(-2) << 8 | all.at(-1))) return null;
    let at = 0;
    const bit = () => { if (at >= bytes.length * 8) throw new Error('short'); return bytes[at >> 3] >> 7 - (at++ & 7) & 1; };
    const get = n => { let v = 0; while (n--) v = v << 1 | bit(); return v; };
    const id = Array.from({ length: 8 }, () => ID_CHARS[get(5)]).join('');
    const name = cleanName(new TextDecoder('utf-8', { fatal: true }).decode(Uint8Array.from({ length: get(7) }, () => get(8))));
    const k = get(3), n = get(12), ans = {};
    for (let i = 0, pos = 0; i < n; i++) {
      let q = 0; while (bit()) q++;
      pos += (q << k) + get(k);
      const v = bit() ? (bit() ? LOVE : TRY) : NO;
      if (pos < HOBBIES.length) ans[pos] = v;
      pos++;
    }
    return name ? { id, name, ans } : null;
  } catch { return null; }
}

/* ---------- comparing ---------- */

export const countAns = p => LIST.filter(h => p.ans[h.id]).length;
export const countYes = p => LIST.filter(h => p.ans[h.id] >= TRY).length;

export function compare(a, b) {
  const r = {
    bothLove: [], aLeads: [], bLeads: [], bothTry: [], // shared yeses
    onlyA: [], onlyB: [], clash: [], neither: 0,       // both answered
    askB: [], askA: [],                                // one yes, other blank
    rated: 0, cats: [],
  };
  const cats = {};
  for (const h of LIST) {
    const x = a.ans[h.id] || 0, y = b.ans[h.id] || 0;
    if (!x && !y) continue;
    const c = cats[h.cat] ||= { cat: h.cat, a: 0, b: 0, an: 0, bn: 0, shared: 0 };
    if (x) { c.an++; if (x >= TRY) c.a++; }
    if (y) { c.bn++; if (y >= TRY) c.b++; }
    if (!x) { if (y >= TRY) r.askA.push(h); continue; }
    if (!y) { if (x >= TRY) r.askB.push(h); continue; }
    r.rated++;
    if (x >= TRY && y >= TRY) {
      c.shared++;
      (x === LOVE ? (y === LOVE ? r.bothLove : r.aLeads)
        : (y === LOVE ? r.bLeads : r.bothTry)).push(h);
    } else if (x >= TRY) { r.onlyA.push(h); if (x === LOVE) r.clash.push(h); }
    else if (y >= TRY) { r.onlyB.push(h); if (y === LOVE) r.clash.push(h); }
    else r.neither++;
  }
  for (const k of ['bothLove', 'aLeads', 'bLeads', 'bothTry']) r[k].sort(forTwoFirst);
  r.shared = [...r.bothLove, ...r.aLeads, ...r.bLeads, ...r.bothTry];
  const union = r.shared.length + r.onlyA.length + r.onlyB.length;
  r.match = union ? Math.round(100 * r.shared.length / union) : 0;
  r.agree = r.rated ? Math.round(100 * (r.shared.length + r.neither) / r.rated) : 0;
  r.cats = Object.values(cats).filter(c => c.a || c.b)
    .sort((p, q) => q.shared - p.shared || (q.a + q.b) - (p.a + p.b));
  return r;
}

/** Circle radii and distance so the areas match the three counts. */
export function vennLayout(onlyA, both, onlyB, R = 100) {
  const A = onlyA + both, B = onlyB + both, max = Math.max(A, B, 1);
  const ra = R * Math.sqrt(Math.max(A, max * 0.08) / max);
  const rb = R * Math.sqrt(Math.max(B, max * 0.08) / max);
  const target = Math.PI * R * R * both / max;
  if (!both) return { ra, rb, d: ra + rb + 6 };
  const lens = d => {
    if (d >= ra + rb) return 0;
    if (d <= Math.abs(ra - rb)) return Math.PI * Math.min(ra, rb) ** 2;
    const u = Math.acos((d * d + ra * ra - rb * rb) / (2 * d * ra));
    const v = Math.acos((d * d + rb * rb - ra * ra) / (2 * d * rb));
    return ra * ra * (u - Math.sin(2 * u) / 2) + rb * rb * (v - Math.sin(2 * v) / 2);
  };
  let lo = Math.abs(ra - rb), hi = ra + rb;
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2;
    if (lens(mid) > target) lo = mid; else hi = mid;
  }
  return { ra, rb, d: (lo + hi) / 2 };
}

export { HOBBIES, LIST, CATEGORIES };
