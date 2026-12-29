import {
  HOBBIES, LIST, CATEGORIES, QUIZ, NO, TRY, LOVE, encodePerson, parseHash, cleanName, tasteFrom,
  topCategories, nextHobby, countAns, countYes, compare, vennLayout,
  roundCards, roundCode, readRoundCode, fullCode, readFullCode, looksFull, ROUND_SIZE, MAX_ROUND,
} from './core.js';
import { art } from './art.js';

const $ = (s, el = document) => el.querySelector(s);
const app = $('#app');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const ENOUGH = 40;
const KEY = 'same-here';
const ANSWERS = [[NO, 'Not for me', 'No'], [TRY, 'I’d try it', 'Try'], [LOVE, 'I love it', 'Love']];
const plural = (n, one, many = one + 's') => `${n} ${n === 1 ? one : many}`;

/* ---------- state ---------- */

// people: everyone known on this device. `local` people answered here;
// the rest arrived through a link. `me` is answering now, `pair` is compared.
let state = { people: {}, me: null, pair: null };
let guest = null;       // result link opened by someone we don't know: [a, b]
let canSave = true;
try {
  const saved = JSON.parse(localStorage.getItem(KEY));
  if (saved?.people) state = saved;
} catch { /* unreadable storage: start fresh */ }

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); canSave = true; }
  catch {
    if (canSave) toast('This browser isn’t saving your answers. Keep the tab open until you’ve shared them.');
    canSave = false;
  }
}
const me = () => state.people[state.me];
const pair = () => state.people[state.pair];
const others = () => Object.values(state.people).filter(p => p.id !== state.me);

function addPerson(name, side) {
  const id = Array.from(crypto.getRandomValues(new Uint8Array(8)), b => 'abcdefghijklmnopqrstuvwxyz234567'[b & 31]).join('');
  return state.people[id] = { id, name: cleanName(name), side, local: true, ans: {}, taste: null };
}
function rate(id, v) {
  if (v) me().ans[id] = v; else delete me().ans[id];
  save();
}

/* ---------- links ---------- */

const base = () => location.href.split('#')[0];
const inviteLink = () => `${base()}#i=${encodePerson(me())}`;
const resultLink = (a, b) => `${base()}#r=${encodePerson(a)}~${encodePerson(b)}`;

async function share(text, url) {
  if (navigator.share && matchMedia('(pointer:coarse)').matches) {
    try { await navigator.share({ text, url }); return; }
    catch (e) { if (e.name === 'AbortError') return; }
  }
  try { await navigator.clipboard.writeText(`${text} ${url}`); toast('Link copied. Paste it in a message.'); }
  catch { copyByHand('Copy your link', url); }
}

function openLink(link) {
  if (link.kind === 'broken') {
    toast('That link is incomplete. Ask for it to be sent again.', null, 8000);
    return '#/';
  }
  if (link.kind === 'invite') {
    const p = link.people[0];
    if (state.people[p.id]?.local) {
      toast('This is your own invitation. Send it to someone else.', null, 7000);
      return '#/';
    }
    state.people[p.id] = { ...p, side: 'a', local: false };
    state.pair = p.id;
    save();
    return me() && countAns(me()) >= 10 ? '#/compare' : '#/';
  }
  const [a, b] = link.people;
  const mine = link.people.filter(p => state.people[p.id]?.local);
  if (!mine.length) { guest = [a, b]; return '#/compare'; }
  link.people.forEach((p, i) => {
    if (!state.people[p.id]?.local) state.people[p.id] = { ...p, side: i ? 'b' : 'a', local: false };
  });
  const self = mine.find(p => p.id === state.me) || mine[0];
  state.me = self.id;
  state.pair = (self.id === a.id ? b : a).id;
  save();
  return '#/compare';
}

/* ---------- small pieces ---------- */

let toastTimer;
function toast(msg, undo, ms = 5000) {
  const t = $('#toast');
  t.textContent = msg;
  if (undo) {
    const b = document.createElement('button');
    b.className = 'link'; b.textContent = 'Undo';
    b.onclick = () => { t.textContent = ''; undo(); };
    t.append(b);
  }
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.textContent = ''; }, ms);
}
/**
 * A popup. Resolves to true (or the typed text when `value` is given) on the
 * main button, and to null when it is cancelled, by button, Esc or backdrop.
 */
function ask({ title, text = '', cat = 'people', ok, cancel = 'Cancel', danger = false, label = '', value = null, copy = false, max = 24 }) {
  return new Promise(resolve => {
    const d = document.createElement('dialog');
    d.setAttribute('aria-labelledby', 'ask-title');
    d.innerHTML = `<form>${pic(cat)}<h2 id="ask-title">${esc(title)}</h2>${text ? `<p>${esc(text)}</p>` : ''}
      ${value !== null ? `<label for="ask-in">${esc(label)}</label><input id="ask-in" autocomplete="off" ${copy ? 'readonly' : `required maxlength="${max}"`} value="${esc(value)}">` : ''}
      <div class="acts">${cancel ? `<button type="button" class="btn">${esc(cancel)}</button>` : ''}<button class="btn main ${danger ? 'danger' : ''}">${esc(ok)}</button></div></form>`;
    const input = $('input', d);
    let result = null;
    $('form', d).addEventListener('submit', e => {
      e.preventDefault(); e.stopPropagation();
      result = input ? input.value : true;
      d.close();
    });
    if (cancel) $('[type=button]', d).onclick = () => d.close();
    let downOutside = false; // so dragging a text selection out doesn't close it
    d.onpointerdown = e => { downOutside = e.target === d; };
    d.onclick = e => { if (e.target === d && downOutside) d.close(); };
    d.onclose = () => { d.remove(); resolve(result); };
    document.body.append(d);
    d.showModal();
    if (input) { input.focus(); input.select(); } else if (danger) $('[type=button]', d).focus();
  });
}
const copyByHand = (title, value) => ask({ title, text: 'Your browser blocked automatic copying. Select the text and copy it.', cat: 'words', label: 'Text to copy', value, copy: true, cancel: '', ok: 'Done' });

const pic = cat => `<div class="pic">${art(cat)}</div>`;
const PLACE = { i: 'Indoors', o: 'Outdoors', b: 'In or out' };
const COST = ['', 'Cheap or free', 'Some spending', 'Expensive'];
const MEANING = ['', 'Light fun', 'Enriching', 'Meaningful'];
const MEANS = ['', 'Light fun: play, rest or a treat.', 'Enriching: builds a skill, knowledge or health.', 'Meaningful: helps others, deepens bonds or beliefs, or leaves something that lasts.'];
const COMPANY = { d: 'Good for two', g: 'Best in a group', s: 'Mostly solo' };
const EFFORT = ['', 'Calm', 'Some effort', 'Strenuous'];
const seg = (h, v) => `<div class="seg" role="group" aria-label="${esc(h.name)}">${ANSWERS.map(([n, long, short]) =>
  `<button data-act="seg" data-id="${h.id}" data-v="${n}" aria-pressed="${v === n}" aria-label="${long}">${short}</button>`).join('')}</div>`;

function header(route) {
  const links = me() ? [['cards', 'Cards'], ['list', 'Full list'], ['quiz', 'Quiz'], ['compare', 'Compare']] : [];
  $('#top').innerHTML = `<div class="wrap"><a class="logo" href="#/"><svg viewBox="0 0 64 64" aria-hidden="true"><circle class="w" cx="23" cy="32" r="21"/><circle class="k" cx="41" cy="32" r="21"/><path class="v" d="M32 13a21 21 0 0 1 0 38 21 21 0 0 1 0-38z"/></svg>Same Here</a>
    ${links.length ? `<nav aria-label="Main">${links.map(([r, t]) =>
      `<a href="#/${r}" ${r === route ? 'aria-current="page"' : ''}>${t}</a>`).join('')}</nav>` : ''}</div>`;
  document.body.dataset.side = me()?.side || (pair() ? 'b' : 'a');
}

/* ---------- landing and home ---------- */

const heroPic = () => {
  const at = (c, x, y, s) => art(c, `x="${x}" y="${y}" width="${s}" height="${s}"`);
  return `<svg viewBox="0 0 640 420" role="img" aria-label="Two overlapping circles of hobbies. The overlap holds the ones both people like.">
    <defs><clipPath id="hc"><circle cx="215" cy="210" r="200"/></clipPath></defs>
    <circle cx="215" cy="210" r="200" fill="var(--yellow)"/><circle cx="425" cy="210" r="200" fill="var(--pink)"/>
    <circle cx="425" cy="210" r="200" fill="var(--red)" clip-path="url(#hc)"/>
    ${at('words', 96, 66, 84)}${at('game', 40, 176, 92)}${at('garden', 110, 288, 80)}
    ${at('music', 462, 62, 84)}${at('sport', 508, 172, 88)}${at('stage', 458, 290, 80)}
    <g class="mid">${at('adventure', 266, 92, 108)}${at('drink', 270, 226, 100)}</g></svg>`;
};

function landing() {
  const from = pair();
  app.innerHTML = `<section class="wrap hero"><div class="stack">
    ${from ? `<h1>${esc(from.name)} wants to know what you both enjoy</h1>
      <p class="lead">Answer some hobby cards, then see which ones you share. ${esc(from.name)}’s answers stay hidden until you compare.</p>`
    : `<h1>Find the hobbies you both want</h1>
      <p class="lead">Go through ${LIST.length} hobbies by quiz, by card or as a full list. Then someone else does the same, and you see where you meet.</p>`}
    <form data-form="start"><label for="name">Your first name</label>
      <div class="row"><input id="name" name="name" required maxlength="24" autocomplete="given-name"><button class="btn main">Start</button></div></form>
    <p class="soft small">No account. Your answers stay in this browser until you send a link.</p>
  </div>${heroPic()}</section>
  <section class="steps"><ol class="wrap">
    <li><h3>You answer</h3><p>Ten quiz questions find a starting point. Then sort cards into no, try or love.</p></li>
    <li><h3>They answer</h3><p>Send a link, or hand over your phone. Their cards include many of your picks, without saying which.</p></li>
    <li><h3>You compare</h3><p>See what you both love, what you could teach each other and what would be new to you both.</p></li>
  </ol></section>`;
}

function home() {
  if (!me()) return landing();
  const p = me(), n = countAns(p), o = pair();
  const next = !n ? ['#/quiz', 'Take the quiz'] : n < ENOUGH ? ['#/cards', 'Keep answering cards'] : null;
  app.innerHTML = `<section class="field"><div class="wrap home"><div class="stack">
      <h1>${n ? `${esc(p.name)}, you’ve said yes to ${plural(countYes(p), 'hobby', 'hobbies')}` : `Hi ${esc(p.name)}, let’s find your hobbies`}</h1>
      <p>${n ? `${n} of ${LIST.length} answered. ${n < ENOUGH ? `Around ${ENOUGH} makes a good comparison.` : 'That’s plenty to compare.'}`
        : 'The quiz takes about a minute and puts likely favourites at the top of your cards.'}</p>
      <div class="row">${next ? `<a class="btn main" href="${next[0]}">${next[1]}</a>` : ''}
      ${o && n ? `<a class="btn ${next ? '' : 'main'}" href="#/compare">Compare with ${esc(o.name)}</a>` : ''}
      ${!o && n >= ENOUGH ? '<button class="btn main" data-act="invite">Send an invitation</button>' : ''}</div>
    </div></div></section>
  <div class="wrap"><div class="ways">
    <a class="way" href="#/quiz">${pic('learn')}<div><h3>Quiz</h3><p class="small">${p.taste ? 'Done. Take it again any time.' : 'Ten questions to find a direction'}</p></div></a>
    <a class="way" href="#/cards">${pic('game')}<div><h3>Cards</h3><p class="small">One hobby at a time</p></div></a>
    <a class="way" href="#/list">${pic('words')}<div><h3>Full list</h3><p class="small">All ${LIST.length}, with search and filters</p></div></a>
    <a class="way" href="#/together">${pic('people')}<div><h3>Together</h3><p class="small">Same ${ROUND_SIZE} cards on two devices, then swap codes</p></div></a>
  </div></div>
  <section class="wrap section stack"><h2>Who are you comparing with?</h2>
    ${n ? '<p>The invitation link contains your answers, so send it only to the person it’s for.</p>' : '<p>Answer a few hobbies first, then invite someone.</p>'}
    <div class="row">${n ? '<button class="btn" data-act="invite">Send an invitation</button>' : ''}
      ${n ? '<button class="btn" data-act="copyfull">Copy my full code</button>' : ''}
      <button class="btn" data-act="entercode">Enter their code</button>
      <button class="btn" data-act="handover">Hand over this device</button></div>
    ${n ? '<p class="soft small">The link and the full code both hold every answer you’ve given. Use whichever is easier to send.</p>' : ''}
    <ul class="people">${[p, ...others()].map(x => `<li><span class="who"><span class="dot ${x.side}"></span><b>${esc(x.name)}</b>
      ${x.id === p.id ? '(answering now)' : ''} <span class="soft small">${plural(countAns(x), 'answer')}</span></span>
      ${x.id !== p.id ? `<button class="link" data-act="with" data-id="${x.id}">Compare</button>` : '<button class="link" data-act="rename">Rename</button>'}
      ${x.local && x.id !== p.id ? `<button class="link" data-act="switch" data-id="${x.id}">Answer as ${esc(x.name)}</button>` : ''}
      <button class="link" data-act="remove" data-id="${x.id}">Remove</button></li>`).join('')}</ul>
  </section>`;
}

/* ---------- quiz ---------- */

let quiz = null;
function quizPage() {
  quiz ||= { at: 0, picks: QUIZ.map(() => []) };
  if (quiz.at >= QUIZ.length) {
    const top = topCategories(me().taste);
    app.innerHTML = `<section class="deck"><div class="quiz done stack">
      <h1>${top.length ? 'You lean towards these' : 'Open to anything, then'}</h1>
      <div class="options">${top.map(c => `<div class="way" style="background:#fff">${pic(c)}<h3>${CATEGORIES[c]}</h3></div>`).join('')}</div>
      <p>Your cards now start with hobbies that fit, plus a few surprises.</p>
      <div class="row"><a class="btn main" href="#/cards">Start the cards</a><a class="btn" href="#/together">Play together on two devices</a><button class="btn" data-act="requiz">Take it again</button></div></div></section>`;
    return;
  }
  const { q, o } = QUIZ[quiz.at], chosen = quiz.picks[quiz.at];
  app.innerHTML = `<section class="deck"><div class="quiz stack">
    <div class="meter" style="width:100%"><span>Question ${quiz.at + 1} of ${QUIZ.length}</span><div><i style="width:${100 * (quiz.at + 1) / QUIZ.length}%"></i></div></div>
    <h1>${q}</h1>
    <p>Pick as many as you like, favourite first.</p>
    <div class="options">${o.map(([t], i) => `<button data-act="pick" data-i="${i}" aria-pressed="${chosen.includes(i)}"><span>${t}</span>${chosen.includes(i) ? `<b class="rank" aria-label="choice ${chosen.indexOf(i) + 1}">${chosen.indexOf(i) + 1}</b>` : ''}</button>`).join('')}</div>
    <div class="between" style="width:100%">${quiz.at ? '<button class="link" data-act="quizback">Back</button>' : '<span></span>'}
      ${chosen.length ? '<button class="btn main" data-act="quiznext">Next</button>' : '<button class="link" data-act="quiznext">Skip this one</button>'}</div></div></section>`;
}
function pick(i) { // tap to add at the end of the ranking, tap again to take it out
  const chosen = quiz.picks[quiz.at], at = chosen.indexOf(i);
  if (at < 0) chosen.push(i); else chosen.splice(at, 1);
  quizPage(); $(`[data-act=pick][data-i="${i}"]`).focus({ preventScroll: true });
}
function quizNext() {
  quiz.at++;
  if (quiz.at === QUIZ.length) { me().taste = tasteFrom(quiz.picks); save(); }
  quizPage(); scrollTo(0, 0);
}

/* ---------- cards ---------- */

const deck = { card: null, skipped: new Set(), past: [], owner: null, busy: false };
const drawNext = () => route() === 'together'
  ? roundCards(me().round).find(h => !me().ans[h.id] && !deck.skipped.has(h.id)) || null
  : nextHobby(me(), pair(), deck.skipped);
function deckPage() {
  const round = route() === 'together' ? me().round : 0, owner = `${state.me}/${round}`;
  if (deck.owner !== owner) Object.assign(deck, { card: null, skipped: new Set(), past: [], owner });
  deck.busy = false;
  if (deck.card && me().ans[deck.card.id]) deck.card = null;
  deck.card ||= drawNext();
  if (!deck.card && round) return roundDone();
  if (!deck.card && deck.skipped.size) { deck.skipped.clear(); deck.card = nextHobby(me(), pair()); }
  if (!deck.card) {
    app.innerHTML = `<section class="deck"><div class="stack"><h1>You’ve answered all ${LIST.length}</h1>
      <p>That may be a record.</p><a class="btn main" href="#/compare">Compare</a></div></section>`;
    return;
  }
  app.innerHTML = `<section class="deck">
    <div class="meter"><span id="count"></span><div><i id="fill"></i></div></div>
    <div id="slot" aria-live="polite"></div>
    <div class="answers">${ANSWERS.map(([v, t]) => `<button data-act="answer" data-v="${v}">${t}</button>`).join('')}</div>
    <div class="between"><button class="link" data-act="undo">Undo</button><button class="link" data-act="skip">Skip</button></div>
    ${round ? `<p class="small">Round ${round}: the other device shows the same cards. <button class="link small" data-act="newround">Change number</button></p>`
      : pair() ? `<p class="small">Some of these are hobbies ${esc(pair().name)} said yes to. You’ll find out which when you compare.</p>` : ''}
  </section>`;
  drawCard();
}
function drawCard() {
  const h = deck.card, n = countAns(me());
  $('#slot').innerHTML = `<div class="card">${pic(h.cat)}<span class="cat">${CATEGORIES[h.cat]}</span>
    <h2>${esc(h.name)}</h2><p>${esc(h.hint)}</p>
    <div class="tags"><span>${COMPANY[h.company]}</span><span>${PLACE[h.place]}</span><span>${EFFORT[h.effort]}</span><span>${COST[h.cost]}</span><span class="m${h.meaning}">${MEANING[h.meaning]}</span></div></div>`;
  const left = route() === 'together' ? roundCards(me().round).filter(x => !me().ans[x.id]).length : null;
  $('#count').innerHTML = left !== null ? `${ROUND_SIZE - left} of ${ROUND_SIZE} answered` : n < ENOUGH ? `${n} of ${ENOUGH} for a good comparison`
    : `${n} answered. <a href="${pair() ? '#/compare' : '#/'}">${pair() ? `Compare with ${esc(pair().name)}` : 'Invite someone'}</a> or keep going`;
  $('#fill').style.width = `${left !== null ? 100 * (ROUND_SIZE - left) / ROUND_SIZE : Math.min(100, 100 * n / ENOUGH)}%`;
  $('[data-act=undo]').disabled = !deck.past.length;
  dragCard($('.card'));
}
const OUT = { [NO]: 'translate(-120%,30px) rotate(-14deg)', [TRY]: 'translateY(-90%)', [LOVE]: 'translate(120%,30px) rotate(14deg)', 0: 'scale(.9)' };
function answer(v) { // 0 = skip
  if (deck.busy || !deck.card) return;
  deck.busy = true;
  const id = deck.card.id, card = $('.card');
  deck.past.push(id);
  if (v) rate(id, v); else deck.skipped.add(id);
  card.classList.add('go');
  card.style.transform = OUT[v]; card.style.opacity = 0;
  setTimeout(() => {
    deck.busy = false;
    if (!onCards()) { deck.card = null; return; }
    deck.card = drawNext();
    if (deck.card) drawCard(); else deckPage();
  }, matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 190);
}
function undo() {
  if (deck.busy || !deck.past.length) return;
  const id = deck.past.pop();
  rate(id, 0); deck.skipped.delete(id);
  deck.card = HOBBIES[id];
  if ($('#slot')) drawCard(); else deckPage();
}

/* ---------- together: same cards, two devices ---------- */

const onCards = () => route() === 'cards' || (route() === 'together' && !!me()?.round);
function togetherPage() {
  if (me().round) return deckPage();
  app.innerHTML = `<section class="deck"><div class="quiz done stack">
    <h1>Answer the same cards at the same time</h1>
    <p>Agree on any number from 1 to ${MAX_ROUND} and enter it on both devices. You’ll each get the same ${ROUND_SIZE} cards, all things two people can do together, then swap a short code to see your match.</p>
    <form data-form="round" class="stack"><label for="round">Your number</label>
      <div class="row"><input id="round" name="round" type="number" inputmode="numeric" min="1" max="${MAX_ROUND}" required><button class="btn main">Start</button></div></form>
    <p class="small">On the other device, open ${esc(base().replace(/^https?:\/\//, ''))} and choose Together.</p></div></section>`;
}
function roundDone() {
  const known = pair() && !pair().local ? pair().name : '';
  app.innerHTML = `<section class="deck"><div class="quiz done stack">
    <h1>Done. Now swap codes</h1>
    <p>This is your code for round ${me().round}. It’s short enough to read out and holds these ${ROUND_SIZE} answers.</p>
    <p class="code" id="mycode">${roundCode(me().round, me().ans)}</p>
    <div class="row"><button class="btn" data-act="copycode">Copy this code</button><button class="btn" data-act="copyfull">Copy full code</button></div>
    <p class="small">The full code is longer, for pasting into a message. It holds all ${plural(countAns(me()), 'answer')} you’ve given, so you can compare everything.</p>
    <form data-form="code" class="stack">
      <label for="who">Their first name (a full code already has it)</label><input id="who" name="who" maxlength="24" autocomplete="off" value="${esc(known)}">
      <label for="code">Their code, short or full</label><input id="code" name="code" required maxlength="2000" autocomplete="off" spellcheck="false" placeholder="XXXX-XXXX-XXXX-XXXX-XXXX">
      <p id="codeerr" role="alert"></p><button class="btn main">See our match</button></form>
    <button class="link" data-act="newround">Play another round</button></div></section>`;
}
/** Save the person from a full code and compare. Returns an error message, or nothing. */
function useFullCode(text) {
  const p = readFullCode(text);
  if (!p) return 'That full code is incomplete. Copy all of it and paste it again.';
  if (state.people[p.id]?.local) return 'That’s your own code. Enter the one from the other device.';
  // A full code replaces what an earlier round code told us about the same person.
  for (const x of others()) if (x.byCode && x.name.toLowerCase() === p.name.toLowerCase()) delete state.people[x.id];
  state.people[p.id] = { ...p, side: me().side === 'a' ? 'b' : 'a', local: false };
  state.pair = p.id; picked = null; save(); go('#/compare');
}
function checkCode(name, text) {
  const fail = m => { $('#codeerr').textContent = m; $('#code').focus(); };
  if (looksFull(text)) { const problem = useFullCode(text); return problem && fail(problem); }
  const got = readRoundCode(text);
  if (got && !name) return fail('Enter their first name too. A short code doesn’t include it.');
  if (!got) return fail('That code doesn’t look right. Check it for a typing mistake.');
  if (got.round !== me().round) return fail(`That code is from round ${got.round}, but you played round ${me().round}. You both need the same number.`);
  if (roundCode(got.round, got.ans) === roundCode(me().round, me().ans)) return fail('That’s your own code. Enter the one shown on the other device.');
  let p = others().find(x => !x.local && x.name.toLowerCase() === name.toLowerCase());
  if (!p) {
    p = addPerson(name, me().side === 'a' ? 'b' : 'a');
    p.local = false; p.byCode = true;
  }
  Object.assign(p.ans, got.ans);
  state.pair = p.id; picked = null; save(); go('#/compare');
}

function dragCard(card) {
  let from = null, dx = 0, dy = 0;
  card.onpointerdown = e => { if (deck.busy) return; from = [e.clientX, e.clientY]; card.setPointerCapture(e.pointerId); };
  card.onpointermove = e => {
    if (!from) return;
    dx = e.clientX - from[0]; dy = e.clientY - from[1];
    card.style.transform = `translate(${dx}px,${Math.min(dy, 20)}px) rotate(${dx / 22}deg)`;
  };
  card.onpointerup = () => {
    if (!from) return;
    from = null;
    if (dy < -90 && -dy > Math.abs(dx)) answer(TRY);
    else if (Math.abs(dx) > 80) answer(dx > 0 ? LOVE : NO);
    else card.style.transform = '';
    dx = dy = 0;
  };
  card.onpointercancel = () => { from = null; card.style.transform = ''; };
}

/* ---------- full list ---------- */

const f = { q: '', cat: '', place: '', cost: '', meaning: '', company: '', status: '', vs: 'any' };
const versus = (x, y) => ({ any: x || y, both: x && y, same: x && x === y, diff: x && y && x !== y, one: !x !== !y, none: !x && !y })[f.vs] ?? true;
const plainText = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
function listPage() {
  const sel = (k, label, opts) => `<select id="f-${k}" data-filter="${k}" aria-label="${label}">${opts.map(([v, t]) =>
    `<option value="${v}" ${f[k] === v ? 'selected' : ''}>${t}</option>`).join('')}</select>`;
  const both = route() === 'both' ? duo() : null;
  if (route() === 'both' && !both) return comparePage();
  app.innerHTML = `${both ? `<section class="wrap section stack" style="padding-bottom:20px"><h1>${esc(both[0].name)} and ${esc(both[1].name)}, side by side</h1>
    <p>${pair()?.byCode && !guest ? `This only covers the round you played, because short codes hold ${ROUND_SIZE} answers. To compare everything, ask ${esc(pair().name)} for their full code.` : 'Every hobby with both answers next to each other.'}</p>
    <div class="row"><a class="btn" href="#/compare">Back to the results</a>${pair()?.byCode && !guest ? '<button class="btn" data-act="entercode">Enter their full code</button>' : ''}</div></section>` : ''}<div class="filters"><div class="wrap">
    <input id="f-q" data-filter="q" type="search" placeholder="Search ${LIST.length} hobbies" aria-label="Search hobbies" value="${esc(f.q)}">
    ${sel('cat', 'Category', [['', 'All categories'], ...Object.entries(CATEGORIES)])}
    ${sel('place', 'Where', [['', 'Anywhere'], ['i', 'Indoors'], ['o', 'Outdoors']])}
    ${sel('cost', 'Cost', [['', 'Any cost'], ['1', 'Cheap or free'], ['2', 'Up to some spending']])}
    ${sel('meaning', 'Meaningfulness', [['', 'Any meaning'], ['3', 'Meaningful'], ['2', 'Enriching'], ['1', 'Light fun']])}
    ${sel('company', 'Company', [['', 'Any company'], ...Object.entries(COMPANY)])}
    ${both ? sel('vs', 'Compare answers', [['any', 'Either answered'], ['both', 'Both answered'], ['same', 'Same answer'], ['diff', 'Different answers'], ['one', 'Only one did'], ['none', 'Neither did'], ['all', 'Everything']])
      : sel('status', 'Your answers', [['', 'All answers'], ['open', 'Not answered'], ['yes', 'Try or love'], ['love', 'Love'], ['no', 'Not for me']])}
  </div></div><div class="wrap" id="rows" style="padding-bottom:70px"></div>`;
  rows();
}
function visible() {
  const both = route() === 'both' ? duo() : null, ans = both ? {} : me().ans, q = plainText(f.q.trim());
  return LIST.filter(h => {
    const v = ans[h.id] || 0;
    return (!f.cat || h.cat === f.cat) && (!f.place || h.place === f.place || h.place === 'b')
      && (!f.cost || h.cost <= +f.cost) && (!f.meaning || h.meaning === +f.meaning) && (!f.company || h.company === f.company)
      && (!both || versus(both[0].ans[h.id] || 0, both[1].ans[h.id] || 0))
      && (both || !f.status || { open: !v, yes: v >= TRY, love: v === LOVE, no: v === NO }[f.status])
      && (!q || plainText(`${h.name} ${h.hint} ${CATEGORIES[h.cat]}`).includes(q));
  });
}
// One person's answer in the side-by-side list. Your own stays editable.
const side = (p, h) => `<div class="vs"><span class="soft small"><span class="dot ${p === (duo()[0]) ? '' : 'b'}"></span>${esc(p.name)}</span>${
  !guest && p.id === state.me ? seg(h, p.ans[h.id]) : `<span class="pill v${p.ans[h.id] || 0}">${['No answer', 'No', 'Try', 'Love'][p.ans[h.id] || 0]}</span>`}</div>`;
function rows() {
  const by = {}, both = route() === 'both' ? duo() : null;
  for (const h of visible()) (by[h.cat] ||= []).push(h);
  for (const hs of Object.values(by)) hs.sort((p, q) => 'dgs'.indexOf(p.company) - 'dgs'.indexOf(q.company));
  $('#rows').innerHTML = (f.meaning ? `<p class="soft" style="padding-top:22px">${MEANS[f.meaning]} It’s only a starting opinion, and you may see it differently.</p>` : '') + (Object.entries(by).map(([c, hs]) => `<section class="${hs.length > 12 ? 'browseCat' : ''}">
    <div class="catHead">${pic(c)}<h2>${CATEGORIES[c]}</h2>
    ${!both && hs.some(h => !me().ans[h.id]) ? `<button class="link small" data-act="rest" data-cat="${c}">Mark the rest “no”</button>` : ''}</div>
    <ul class="list ${both ? 'both' : ''}">${hs.map(h => `<li><div class="txt"><b>${esc(h.name)}</b><br><span class="soft small">${esc(h.hint)}</span></div>${both ? both.map(p => side(p, h)).join('') : seg(h, me().ans[h.id])}</li>`).join('')}</ul></section>`).join('')
    || '<div class="empty stack" style="margin-top:30px"><h3>No hobbies match</h3><button class="btn" data-act="clear">Clear search and filters</button></div>');
}

/* ---------- compare ---------- */

const show = { place: '', cheap: false, deep: false, two: false };
let picked = null;
const fits = h => (!show.place || h.place === show.place || h.place === 'b') && (!show.cheap || h.cost === 1) && (!show.deep || h.meaning === 3) && (!show.two || h.company === 'd');

function venn(a, b, r) {
  const A = r.onlyA.length, S = r.shared.length, B = r.onlyB.length;
  const { ra, rb, d } = vennLayout(A, S, B, 150);
  const w = Math.max(ra, d + rb) + Math.max(ra, rb - d), h = 2 * Math.max(ra, rb);
  const ax = Math.max(ra, rb - d), bx = ax + d, cy = h / 2;
  const L = Math.max(ax - ra, bx - rb), R = Math.min(ax + ra, bx + rb); // overlap edges
  const label = (n, x0, x1) => {
    const room = x1 - x0, size = Math.min(64, room / (String(n).length * 0.62 + 0.3));
    return n && size > 15 ? `<text x="${(x0 + x1) / 2}" y="${cy}" font-size="${size}">${n}</text>` : '';
  };
  return `<svg class="venn" viewBox="-4 -4 ${w + 8} ${h + 8}" style="max-height:380px" role="img" aria-label="Venn diagram: ${A} only ${esc(a.name)}, ${S} shared, ${B} only ${esc(b.name)}">
    <defs><clipPath id="vc"><circle cx="${ax}" cy="${cy}" r="${ra}"/></clipPath></defs>
    <circle cx="${ax}" cy="${cy}" r="${ra}" fill="var(--yellow)"/><circle cx="${bx}" cy="${cy}" r="${rb}" fill="var(--pink)"/>
    ${S ? `<circle cx="${bx}" cy="${cy}" r="${rb}" fill="var(--red)" clip-path="url(#vc)"/>` : ''}
    ${label(A, ax - ra, S ? bx - rb : ax + ra)}${S ? label(S, L, R) : ''}${label(B, S ? ax + ra : bx - rb, bx + rb)}</svg>`;
}

/** The two people being compared, inviter first, or null. */
function duo() {
  if (guest) return guest;
  if (!me() || !pair()) return null;
  return me().side === 'b' && pair().side === 'a' ? [pair(), me()] : [me(), pair()];
}
function comparePage() {
  let a, b;
  if (guest) [a, b] = guest;
  else if (!me()) return landing();
  else if (!pair()) {
    app.innerHTML = `<section class="wrap section stack"><h1>Nobody to compare with yet</h1>
      <p>${countAns(me()) ? 'Send your invitation. When they finish, they’ll send you a results link to open here.' : 'Answer some hobbies first, then invite someone.'}</p>
      <div class="row">${countAns(me()) ? '<button class="btn main" data-act="invite">Send an invitation</button>' : '<a class="btn main" href="#/quiz">Take the quiz</a>'}
      <button class="btn" data-act="handover">Hand over this device</button></div></section>`;
    return;
  } else {
    [a, b] = duo();
  }
  const r = compare(a, b), S = r.shared.length, A = esc(a.name), B = esc(b.name);
  if (!guest && !r.rated) {
    app.innerHTML = `<section class="wrap section stack"><h1>You haven’t answered the same hobbies yet</h1>
      <p>Your cards include many of ${esc(pair().name)}’s picks, so a few minutes there will do it.</p>
      <div class="row"><a class="btn main" href="#/cards">Answer cards</a><a class="btn" href="#/both">Compare the full list</a></div></section>`;
    return;
  }
  const deep = r.shared.filter(h => h.meaning === 3).length;
  const open = guest ? [] : (a.id === state.me ? r.askA : r.askB);
  const waiting = guest ? [] : (a.id === state.me ? r.askB : r.askA);
  const pct = fn => S ? `${Math.round(100 * r.shared.filter(fn).length / S)}%` : '–';
  const item = h => `<li><b>${esc(h.name)}</b> <span class="soft">${esc(h.hint)}</span></li>`;
  const list = (hs, n = 8) => `<ul class="plain">${hs.slice(0, n).map(item).join('')}</ul>${hs.length > n
    ? `<details><summary>Show ${hs.length - n} more</summary><ul class="plain" style="margin-top:0">${hs.slice(n).map(item).join('')}</ul></details>` : ''}`;
  const group = (title, hs) => { const x = hs.filter(fits); return x.length ? `<div><h3>${title} (${x.length})</h3>${list(x)}</div>` : ''; };
  const groups = group('You both love', r.bothLove) + group(`${A} can show ${B}`, r.aLeads)
    + group(`${B} can show ${A}`, r.bLeads) + group('New to try together', r.bothTry);
  const chip = (act, on, t, v = '') => `<button data-act="${act}" data-v="${v}" aria-pressed="${on}">${t}</button>`;
  const cats = r.cats.slice(0, 12);

  app.innerHTML = `
  <section class="wrap result"><div class="stack">
    <h1>${S ? `${A} and ${B} share ${plural(S, 'hobby', 'hobbies')}` : `${A} and ${B} haven’t matched yet`}</h1>
    <p>${r.rated < 25 ? `You’ve both answered only ${plural(r.rated, 'hobby', 'hobbies')} so far. The picture gets better with every card.`
      : S ? `Most common ground: ${r.cats.filter(c => c.shared).slice(0, 3).map(c => CATEGORIES[c.cat].toLowerCase()).join('; ')}.${deep ? ` ${deep === S ? (S === 1 ? 'It’s a meaningful one' : 'All of them are meaningful') : `${deep} of the ${S} ${deep === 1 ? 'is' : 'are'} especially meaningful`}.` : ''}` : 'Keep going, there are plenty of cards left.'}</p>
    <div class="row">${guest
      ? `<button class="btn" data-act="claim" data-i="0">I’m ${A}</button><button class="btn" data-act="claim" data-i="1">I’m ${B}</button><a class="btn" href="#/" data-act="leave">Start my own</a>`
      : pair().byCode ? '<button class="btn main" data-act="newround">Play another round</button>'
      : `<button class="btn main" data-act="sendresult">Send these results to ${esc(pair().name)}</button><a class="btn" href="#/cards">Answer more cards</a>`}<a class="btn" href="#/both">Compare the full list</a></div>
    ${guest ? '<p class="soft small">Say who you are to save these answers on this device and keep adding to them.</p>' : ''}
  </div><div class="stack" style="justify-items:stretch">${venn(a, b, r)}
    <div class="trio"><span><span class="dot"></span>Only ${A}: ${r.onlyA.length}</span>
      <span><span class="dot" style="background:var(--red)"></span>Both: ${S}</span>
      <span><span class="dot b"></span>Only ${B}: ${r.onlyB.length}</span></div></div></section>
  <section class="nums"><div class="wrap">
    <div><b>${r.match}%</b><span>of the hobbies either of you said yes to are shared</span></div>
    <div><b>${r.agree}%</b><span>same verdict, yes or no, on the ${r.rated} you both answered</span></div>
    <div><b>${pct(h => h.place !== 'i')}</b><span>of your shared hobbies can happen outdoors</span></div>
    <div><b>${pct(h => h.cost === 1)}</b><span>of your shared hobbies are cheap or free</span></div></div></section>
  ${S ? `<section class="pick"><div class="wrap" id="pick"></div></section>
  <section class="wrap section stack"><h2>Your shared hobbies</h2>
    <div class="row chips" role="group" aria-label="Filter shared hobbies">${chip('place', !show.place, 'Anywhere')}${chip('place', show.place === 'i', 'Indoors', 'i')}${chip('place', show.place === 'o', 'Outdoors', 'o')}${chip('cheap', show.cheap, 'Cheap or free')}${chip('two', show.two, 'Good for two')}${chip('deep', show.deep, 'Meaningful')}</div>
    <div class="groups">${groups || '<p class="empty">Nothing shared fits these filters.</p>'}</div>
    <button class="btn" data-act="copylist">Copy the list as text</button></section>` : ''}
  ${open.length ? `<section class="wrap section stack"><h2>${esc(pair().name)} said yes. Would you?</h2>
    <p>You haven’t answered these ${open.length > 10 ? `${open.length}, here are the first 10` : open.length}. Each yes adds to your shared list.</p>
    <ul class="plain" style="width:100%;margin:0">${open.slice(0, 10).map(h => `<li class="ask"><span class="txt"><b>${esc(h.name)}</b> <span class="soft">${esc(h.hint)}</span></span>${seg(h, 0)}</li>`).join('')}</ul></section>` : ''}
  ${waiting.length && !pair().byCode ? `<section class="wrap stack"><p class="empty">${esc(pair().name)} hasn’t answered ${plural(waiting.length, 'hobby', 'hobbies')} you said yes to${waiting.length > 3 ? `, including ${waiting.slice(0, 3).map(h => esc(h.name.toLowerCase())).join(', ')}` : ''}. Send the results so ${esc(pair().name)} can.</p></section>` : ''}
  ${cats.length ? `<section class="wrap section stack"><h2>How keen you each are, by category</h2>
    <p class="soft">Share of answered hobbies that got a “try” or “love”. <span class="dot" style="margin-left:6px"></span>${A} <span class="dot b" style="margin-left:10px"></span>${B}</p>
    <div class="bars">${cats.map(c => {
      const bar = (y, n, k) => { const p = n ? Math.round(100 * y / n) : 0; return `<div class="track">${n ? `<i class="${k}" style="width:${p}%"></i><span>${p}%</span>` : '<span class="soft">No answers</span>'}</div>`; };
      return `<div class="bar"><div class="between"><b>${CATEGORIES[c.cat]}</b><span class="soft small">${c.shared} shared</span></div>${bar(c.a, c.an, '')}${bar(c.b, c.bn, 'b')}</div>`;
    }).join('')}</div></section>` : ''}
  ${r.clash.length ? `<section class="wrap section stack"><h2>Where you differ</h2>
    <p>One of you loves it, the other said no.</p>
    <div class="groups">${[[a, r.onlyA], [b, r.onlyB]].map(([p, hs]) => {
      const x = hs.filter(h => p.ans[h.id] === LOVE);
      return x.length ? `<div><h3>${esc(p.name)} only (${x.length})</h3>${list(x, 6)}</div>` : '';
    }).join('')}</div></section>` : ''}`;
  if (S) drawPick(r.shared);
  comparePage.last = { a, b, r };
}
// The random pick prefers what fits the filters, then what suits two people.
function pickPool(shared) {
  const fit = shared.filter(fits), from = fit.length ? fit : shared, two = from.filter(h => h.company === 'd');
  return two.length ? two : from;
}
function drawPick(shared) {
  const pool = pickPool(shared);
  if (!pool.includes(picked)) picked = pool[Math.floor(Math.random() * pool.length)];
  $('#pick').innerHTML = `${pic(picked.cat)}<div aria-live="polite"><p>Can’t decide? Try this one.</p><h2>${esc(picked.name)}</h2><p>${esc(picked.hint)}</p></div>
    <button class="btn" data-act="reroll" ${pool.length < 2 ? 'hidden' : ''}>Pick another</button>`;
}
function listText({ a, b, r }) {
  const part = (t, hs) => hs.length ? `\n${t}\n${hs.map(h => `- ${h.name}`).join('\n')}\n` : '';
  return `${a.name} and ${b.name}: ${plural(r.shared.length, 'shared hobby', 'shared hobbies')}\n`
    + part('Both love', r.bothLove) + part(`${a.name} can show ${b.name}`, r.aLeads)
    + part(`${b.name} can show ${a.name}`, r.bLeads) + part('New to try together', r.bothTry);
}

/* ---------- actions ---------- */

const ACT = {
  invite: () => share('I picked the hobbies I’d enjoy. Answer the same cards and we’ll see what we share:', inviteLink()),
  sendresult() {
    const { a, b } = comparePage.last;
    share('Here are the hobbies we share:', resultLink(a, b));
  },
  async handover() {
    const name = cleanName(await ask({ title: 'Who’s answering next?', text: 'Your answers are saved. They won’t see them until you compare.', label: 'Their first name', value: '', ok: 'Start' }) || '');
    if (!name) return;
    const prev = me(), p = addPerson(name, prev.side === 'a' ? 'b' : 'a');
    state.me = p.id; state.pair = prev.id;
    quiz = null; save(); go('#/');
  },
  switch(d) { const prev = state.me; state.me = d.id; state.pair = prev; quiz = null; save(); render(); },
  with(d) { state.pair = d.id; picked = null; save(); go('#/compare'); },
  async rename() {
    const name = cleanName(await ask({ title: 'Change your name', cat: 'words', label: 'Your first name', value: me().name, ok: 'Save' }) || '');
    if (name) { me().name = name; save(); render(); }
  },
  async remove(d) {
    const p = state.people[d.id];
    const sure = await ask({ title: `Remove ${p.name}?`, text: `This deletes ${plural(countAns(p), 'answer')} from this device and can’t be undone.`, ok: 'Remove', cancel: 'Keep', danger: true });
    if (!sure || !state.people[d.id]) return;
    delete state.people[d.id];
    if (state.pair === d.id) state.pair = null;
    if (state.me === d.id) {
      state.me = Object.values(state.people).find(x => x.local)?.id || null;
      if (state.pair === state.me) state.pair = null;
    }
    state.pair ||= others()[0]?.id || null;
    quiz = null; save(); render();
  },
  pick: d => pick(+d.i),
  quiznext: quizNext,
  quizback() { quiz.at--; quizPage(); },
  requiz() { quiz = null; quizPage(); },
  answer: d => answer(+d.v),
  skip: () => answer(0),
  undo,
  newround() { me().round = null; save(); go('#/together'); },
  async copyfull() {
    const code = fullCode(me());
    try { await navigator.clipboard.writeText(code); toast(`Full code copied, with ${plural(countAns(me()), 'answer')}`); } catch { copyByHand('Copy your full code', code); }
  },
  async entercode() {
    const text = await ask({ title: 'Enter their code', text: 'Paste the full code they sent you. You’ll see your results straight away.', label: 'Their full code', value: '', max: 2000, ok: 'Compare' });
    if (!text) return;
    const problem = looksFull(text) ? useFullCode(text)
      : readRoundCode(text) ? 'That’s a short round code. Enter it at the end of your own Together round.'
      : 'That doesn’t look like a code from Same Here.';
    if (problem) toast(problem, null, 8000);
  },
  async copycode() {
    const code = $('#mycode').textContent;
    try { await navigator.clipboard.writeText(code); toast('Code copied'); } catch { copyByHand('Copy your code', code); }
  },
  seg(d, el) {
    const id = +d.id, v = me().ans[id] === +d.v ? 0 : +d.v;
    rate(id, v);
    if (route() === 'compare') {
      comparePage();
      toast(v === NO ? 'Marked “not for me”' : 'Added to your shared hobbies', () => { rate(id, 0); render(); });
    } else el.parentNode.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === v));
  },
  rest(d) {
    const ids = visible().filter(h => h.cat === d.cat && !me().ans[h.id]).map(h => h.id);
    ids.forEach(id => { me().ans[id] = NO; });
    save(); rows();
    toast(`${plural(ids.length, 'hobby', 'hobbies')} marked “not for me”`, () => {
      ids.forEach(id => delete me().ans[id]); save(); if (route() === 'list') rows();
    }, 8000);
  },
  clear() { for (const k in f) f[k] = ''; f.vs = 'any'; listPage(); },
  place(d) { show.place = d.v; comparePage(); },
  two() { show.two = !show.two; comparePage(); },
  deep() { show.deep = !show.deep; comparePage(); },
  cheap() { show.cheap = !show.cheap; comparePage(); },
  reroll() {
    const { shared } = comparePage.last.r, old = picked, pool = pickPool(shared).filter(h => h !== old);
    picked = pool[Math.floor(Math.random() * pool.length)];
    drawPick(shared); $('[data-act=reroll]').focus();
  },
  async copylist() {
    const text = listText(comparePage.last);
    try { await navigator.clipboard.writeText(text); toast('List copied'); } catch { copyByHand('Copy your list', text); }
  },
  claim(d) {
    guest.forEach((p, i) => { state.people[p.id] = { ...p, side: i ? 'b' : 'a', local: i === +d.i }; });
    state.me = guest[+d.i].id; state.pair = guest[1 - d.i].id;
    guest = null; save(); render(); toast('Saved on this device');
  },
  leave() { guest = null; },
};

addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (el) ACT[el.dataset.act](el.dataset, el);
});
addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(e.target), form = e.target.dataset.form;
  if (form === 'round') { me().round = +data.get('round'); save(); return render(); }
  if (form === 'code') { checkCode(cleanName(data.get('who')), data.get('code')); return; }
  const name = cleanName(data.get('name'));
  if (!name) return;
  const p = addPerson(name, pair() ? 'b' : 'a');
  state.me = p.id; save();
  go(route() === 'together' ? '#/together' : '#/quiz');
});
let typing;
addEventListener('input', e => {
  const k = e.target.dataset?.filter;
  if (!k) return;
  f[k] = e.target.value;
  clearTimeout(typing); typing = setTimeout(() => ['list', 'both'].includes(route()) && rows(), k === 'q' ? 120 : 0);
});
addEventListener('keydown', e => {
  if (!onCards() || !$('.card') || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
  const v = { 1: NO, 2: TRY, 3: LOVE, ArrowLeft: NO, ArrowUp: TRY, ArrowRight: LOVE }[e.key];
  if (v) { e.preventDefault(); answer(v); }
  else if (e.key === 'ArrowDown') { e.preventDefault(); answer(0); }
  else if (e.key === 'Backspace' || e.key === 'u') { e.preventDefault(); undo(); }
});

/* ---------- routing ---------- */

const PAGES = { '': home, quiz: quizPage, cards: deckPage, list: listPage, both: listPage, together: togetherPage, compare: comparePage };
const route = () => location.hash.replace(/^#\/?/, '');
function go(hash) { if (location.hash === hash) render(); else location.hash = hash; }
function render() {
  const link = parseHash(location.hash);
  if (link) history.replaceState(null, '', openLink(link)); // keep answers out of the address bar
  let r = route();
  if (!(r in PAGES)) r = '';
  const pairPage = r === 'compare' || r === 'both';
  if (!pairPage) guest = null;
  if (!me() && !(pairPage && guest)) r = '';
  if (r !== 'quiz' && quiz?.at >= QUIZ.length) quiz = null;
  header(r === 'both' ? 'compare' : r);
  PAGES[r]();
}
addEventListener('hashchange', () => { $('#toast').textContent = ''; render(); scrollTo(0, 0); app.focus({ preventScroll: true }); });
// Another tab changed the answers: follow it instead of overwriting them.
addEventListener('storage', e => {
  if (e.key !== KEY || !e.newValue) return;
  state = JSON.parse(e.newValue);
  if (['', 'compare', 'both'].includes(route())) render();
});
render();
