import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import * as C from '../core.js';
import { RETIRED_NAMES } from '../hobbies.js';
const { HOBBIES, LIST, CATEGORIES, NO, TRY, LOVE } = C;
const P = (id, name, ans = {}) => ({ id, name, ans });

test('hobby list is well formed and unique', () => {
  const seen = new Set();
  for (const h of HOBBIES) {
    assert.ok(CATEGORIES[h.cat] && h.hint, h.name);
    assert.match(h.place + h.company, /^[iob][sdg]$/);
    assert.ok([1, 2, 3].includes(h.effort) && [1, 2, 3].includes(h.cost) && [1, 2, 3].includes(h.meaning), h.name);
    assert.ok(!seen.has(h.name.toLowerCase()), 'duplicate ' + h.name);
    seen.add(h.name.toLowerCase());
  }
});

test('first 845 positions never change, or old links break', () => {
  // Fixing a typo in a name is fine: update the hash. Reordering is not.
  const sum = createHash('sha1').update(HOBBIES.slice(0, 845).map(h => h.name).join('|')).digest('hex');
  assert.equal(sum, 'cde3f39b474a69a078d99b49567e7cae95385c22');
});

test('a full set of answers survives a link, with accents in the name', () => {
  const ans = {};
  HOBBIES.forEach(h => { if (h.id % 4) ans[h.id] = h.id % 4; });
  const p = P('abc12345', 'Zoë Ștefan 🎈', ans);
  const s = C.encodePerson(p);
  assert.deepEqual(C.decodePerson(s), p);
  assert.match(s, /^[\w.-]+$/);
  assert.ok(s.length < 345);
});

test('broken links are reported, not thrown', () => {
  for (const h of ['#i=zzz', '#i=abc12345.!!.@@', '#r=abc12345.QQ.AA', '#i=<img>.QQ.AA'])
    assert.equal(C.parseHash(h).kind, 'broken', h);
  assert.equal(C.parseHash('#/browse'), null);
  const a = C.encodePerson(P('abc12345', 'A')), b = C.encodePerson(P('xyz12345', 'B'));
  assert.equal(C.parseHash(`#r=${a}~${b}`).kind, 'result');
  assert.equal(C.parseHash(`#r=${a}~${a}`).kind, 'broken');
});

test('compare sorts every combination into the right pile', () => {
  const a = P('a', 'A', { 0: LOVE, 1: LOVE, 2: TRY, 3: TRY, 4: LOVE, 5: NO, 10: NO, 7: LOVE });
  const b = P('b', 'B', { 0: LOVE, 1: TRY, 2: LOVE, 3: TRY, 4: NO, 5: TRY, 10: NO, 8: TRY, 9: NO });
  const r = C.compare(a, b), ids = k => r[k].map(h => h.id);
  assert.deepEqual([ids('bothLove'), ids('aLeads'), ids('bLeads'), ids('bothTry')], [[0], [1], [2], [3]]);
  assert.deepEqual([ids('onlyA'), ids('onlyB'), ids('clash')], [[4], [5], [4]]);
  assert.deepEqual([ids('askB'), ids('askA')], [[7], [8]]);
  assert.equal(r.neither, 1);
  assert.equal(r.rated, 7);
  assert.equal(r.match, 67); // 4 of 6
  assert.equal(r.agree, 71); // 5 of 7
});

test('compare handles two empty people', () => {
  const r = C.compare(P('a', 'A'), P('b', 'B'));
  assert.equal(r.match, 0); assert.equal(r.agree, 0);
});

test('venn areas follow the counts', () => {
  const { ra, rb, d } = C.vennLayout(10, 10, 10);
  assert.ok(Math.abs(ra - rb) < 1e-6 && d > 0 && d < ra + rb);
  const none = C.vennLayout(5, 0, 5);
  assert.ok(none.d > none.ra + none.rb);
  for (const v of [[0, 5, 0], [0, 5, 20], [0, 0, 0], [100, 1, 0]])
    assert.ok(Object.values(C.vennLayout(...v)).every(Number.isFinite), String(v));
});

test('every quiz category exists and every category can be reached', () => {
  const hit = new Set();
  C.QUIZ.forEach(q => q.o.forEach(([, fx]) => (fx.c || '').split(' ').filter(Boolean).forEach(c => {
    assert.ok(CATEGORIES[c], c); hit.add(c);
  })));
  assert.deepEqual(Object.keys(CATEGORIES).filter(c => !hit.has(c)), []);
});

test('a first choice counts more than a second, and order matters', () => {
  const rest = Array(9).fill([]);
  const ab = C.tasteFrom([[0, 1], ...rest]), ba = C.tasteFrom([[1, 0], ...rest]);
  assert.ok(ab.c.adventure > ab.c.words && ab.c.words > 0);
  assert.ok(ba.c.words > ba.c.adventure && ba.c.adventure > 0);
  assert.deepEqual(C.tasteFrom([[], ...rest]).c, {});
});

test('quiz answers steer the deck', () => {
  const outdoorsy = P('a', 'A'); outdoorsy.taste = C.tasteFrom([[0], [1], [3], [0], [], [0], [1], [], [0], []]);
  const cosy = P('b', 'B'); cosy.taste = C.tasteFrom([[1], [3], [0], [3], [0], [0], [0], [], [3], [3]]);
  const share = p => {
    const skipped = new Set(); let out = 0;
    for (let i = 0; i < 100; i++) { const h = C.nextHobby(p, null, skipped); skipped.add(h.id); if (h.place === 'o') out++; }
    return out;
  };
  assert.ok(share(outdoorsy) > share(cosy) + 25);
});

test('deck also shows what the partner turned down, so the match is not inflated', () => {
  const other = P('b', 'B'); for (let i = 0; i < 200; i++) other.ans[LIST[i * 3].id] = i % 2 ? TRY : NO;
  const me = P('a', 'A'); let yes = 0, no = 0;
  for (let i = 0; i < 150; i++) { const h = C.nextHobby(me, other); me.ans[h.id] = TRY; if (other.ans[h.id] === NO) no++; else if (other.ans[h.id]) yes++; }
  assert.ok(no >= 15 && yes > no, `${yes} yes, ${no} no`);
});

test('deck leans on the partner’s yes pile and ends cleanly', () => {
  const other = P('b', 'B'); for (let i = 0; i < 40; i++) other.ans[LIST[i * 14].id] = i % 2 ? LOVE : TRY;
  const me = P('a', 'A'); let hits = 0;
  for (let i = 0; i < 60; i++) { const h = C.nextHobby(me, other); me.ans[h.id] = NO; if (other.ans[h.id]) hits++; }
  assert.ok(hits >= 15, String(hits));
  LIST.forEach(h => { me.ans[h.id] = NO; });
  assert.equal(C.nextHobby(me, other), null);
});

test('a round is the same 40 different cards for everyone', () => {
  for (const r of [1, 417, 999]) {
    const ids = C.roundCards(r).map(h => h.id);
    assert.equal(new Set(ids).size, 40);
    assert.deepEqual(ids, C.roundCards(r).map(h => h.id));
    assert.equal(new Set(C.roundCards(r).map(h => h.cat)).size, 23);
    assert.ok(C.roundCards(r).every(h => h.company === 'd'));
  }
  assert.notDeepEqual(C.roundCards(1), C.roundCards(2));
});

test('round codes survive typing, and catch every single wrong character', () => {
  const ans = {}; C.roundCards(417).forEach((h, i) => { if (i % 4) ans[h.id] = i % 4; });
  const code = C.roundCode(417, ans);
  assert.match(code, /^([0-9A-Z]{4}-){4}[0-9A-Z]{4}$/);
  assert.deepEqual(C.readRoundCode(code), { round: 417, ans });
  assert.deepEqual(C.readRoundCode(` ${code.toLowerCase().replace(/-/g, ' ').replace(/0/g, 'o').replace(/1/g, 'l')}`), { round: 417, ans });
  const raw = code.replace(/-/g, '');
  for (let i = 0; i < 20; i++) for (const c of '0123456789ABCDEFGHJKMNPQRSTVWXYZ')
    if (c !== raw[i]) assert.equal(C.readRoundCode(raw.slice(0, i) + c + raw.slice(i + 1)), null);
  for (const bad of ['', 'hello', raw.slice(1), raw + '0', '!'.repeat(20)]) assert.equal(C.readRoundCode(bad), null);
});

test('hobbies for two come first, in the deck and in the shared list', () => {
  for (const picks of [null, [[2], [0], [1], [3], [2], [], [], [1], [], [0]]]) {
    const me = P('a', 'A'); if (picks) me.taste = C.tasteFrom(picks);
    const skipped = new Set(), n = { d: 0, g: 0, s: 0 };
    for (let i = 0; i < 100; i++) { const h = C.nextHobby(me, null, skipped); skipped.add(h.id); n[h.company]++; }
    assert.ok(n.d >= 70 && n.s <= 12, JSON.stringify(n));
  }
  const all = {}; LIST.forEach(h => { all[h.id] = TRY; });
  const order = C.compare(P('a', 'A', all), P('b', 'B', all)).bothTry.map(h => h.company === 'd');
  assert.equal(order.indexOf(false), order.lastIndexOf(true) + 1);
});

test('retired hobbies never appear, even when an old link answers them', () => {
  assert.ok(LIST.length > 550);
  const gone = HOBBIES.filter(h => !LIST.includes(h));
  assert.equal(gone.length, RETIRED_NAMES.size);
  const all = {}; HOBBIES.forEach(h => { all[h.id] = LOVE; });
  const a = P('a', 'A', all), r = C.compare(a, P('b', 'B', all));
  assert.equal(r.shared.length, LIST.length);
  assert.equal(C.countAns(a), LIST.length);
  for (let n = 1; n <= 200; n++) assert.ok(C.roundCards(n).every(h => LIST.includes(h)));
});

test('what is offered mentions no meat, alcohol, coffee or black tea', () => {
  const bad = /\b(meat(?!-free)|fish(ing)?|steak(?!s)|bacon|chicken(?! keeping)|beef|wine|beer|cocktail|whisky|coffee|tea|teas|latte|barbecue|poker|casino)\b/i;
  assert.deepEqual(LIST.filter(h => h.name !== 'Magnet fishing' && bad.test(h.name + ' ' + h.hint)).map(h => `${h.name}: ${h.hint}`), []);
});

test('a full code holds the name and every answer, and shrinks when there are few', () => {
  const id = 'abcdwxyz', make = step => { const a = {}; LIST.forEach((h, i) => { if (i % step === 0) a[h.id] = 1 + i * 7 % 3; }); return a; };
  const sizes = [1, 3, 15, 600].map(step => {
    const p = P(id, 'Zoë Ștefan 🎈', make(step)), code = C.fullCode(p);
    assert.deepEqual(C.readFullCode(code), p);
    assert.deepEqual(C.readFullCode(`Here is mine: ${code}\n`), p);
    return code.length;
  });
  assert.ok(sizes[0] < 380 && sizes[2] < 110, String(sizes));
  assert.deepEqual(C.readFullCode(C.fullCode(P(id, 'A'))), P(id, 'A'));
});

test('damaged full codes are refused', () => {
  const ans = {}; LIST.slice(0, 90).forEach(h => { ans[h.id] = TRY; });
  const code = C.fullCode(P('abcdwxyz', 'Ana', ans));
  for (let i = 4; i < code.length - 1; i++) {
    assert.equal(C.readFullCode(code.slice(0, i) + (code[i] === 'A' ? 'B' : 'A') + code.slice(i + 1)), null, String(i));
    assert.equal(C.readFullCode(code.slice(0, i)), null);
  }
  for (const bad of ['', 'SH1.', 'hello', 'SH1.!!!']) assert.equal(C.readFullCode(bad), null);
});
