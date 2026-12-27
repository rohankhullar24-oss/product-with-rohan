/* Survive as a PM: the phone. Draws screens, runs the tiny games, saves progress on this device. */
'use strict';
{
const app = document.getElementById('app'), $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const el = h => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
const FAST = !!window.__FAST, CALM = window.matchMedia?.('(prefers-reduced-motion:reduce)').matches;
const KEY = 'survive-as-a-pm-1';
const LINK = window.__LINK || ''; /* set only on the public site, so shared scores say where to play */

/* ---------- saving ---------- */
let S = null, M = {ends:{}, seen:[], runs:0, best:0, sound:false, slow:false, tip:0};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify({S, M})); } catch {} };
const load = d => { if (d?.M) M = {...M, ...d.M}; if (d?.S?.v === 1) S = d.S; };
try { load(JSON.parse(localStorage.getItem(KEY) || 'null')); } catch {}

/* ---------- sound, off until asked ---------- */
let ctx;
function tone(f, t = .09, type = 'sine', v = .08, at = 0) {
  if (!M.sound) return;
  try {
    ctx ??= new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume();
    const o = ctx.createOscillator(), g = ctx.createGain(), n = ctx.currentTime + at;
    o.type = type; o.frequency.setValueAtTime(f, n); g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(v, n + .01); g.gain.exponentialRampToValueAtTime(.0001, n + t);
    o.connect(g).connect(ctx.destination); o.start(n); o.stop(n + t + .02);
  } catch {}
}
const snd = {
  pop:() => tone(640, .07), send:() => { tone(520, .06); tone(780, .08, 'sine', .07, .05); }, note:() => { tone(880, .1); tone(1175, .16, 'sine', .07, .09); },
  good:() => [523, 659, 784].forEach((f, i) => tone(f, .16, 'triangle', .09, i * .08)), bad:() => [330, 262, 196].forEach((f, i) => tone(f, .2, 'sawtooth', .05, i * .11)),
  ring:() => [0, .18, .36].forEach(a => { tone(740, .14, 'square', .04, a); tone(932, .14, 'square', .03, a); }), snap:() => tone(2400, .03, 'square', .05), hit:() => tone(300, .05, 'square', .05),
  mumble:() => tone(130 + Math.random() * 90, .11, 'sawtooth', .05)
};
const buzz = p => { if (M.sound) try { navigator.vibrate?.(p); } catch {} };

/* ---------- time that can be skipped, and that stops when you leave a screen ---------- */
let tok = 0, skip = null;
const alive = t => t === tok;
const wait = ms => new Promise(r => { if (FAST) return r(); const t = setTimeout(done, CALM ? ms * .5 : ms); function done() { clearTimeout(t); if (skip === done) skip = null; r(); } skip = done; });
function screen(html) { tok++; skip = null; loops.forEach(cancelAnimationFrame); loops.clear(); app.innerHTML = html; return tok; }
const loops = new Set();
/* calls fn(seconds since last frame, seconds so far) until it returns false; pauses while the page is hidden */
function loop(fn) { const t = tok; let last = performance.now(), sum = 0, id; const go = now => { loops.delete(id); if (!alive(t)) return; const dt = document.hidden ? 0 : Math.min(.1, (now - last) / 1000); last = now; sum += dt; if (fn(dt, sum) !== false) { id = requestAnimationFrame(go); loops.add(id); } }; id = requestAnimationFrame(go); loops.add(id); }

/* ---------- small pieces ---------- */
const fmtU = u => u >= 99.5 ? (u / 100).toFixed(2).replace(/0$/, '') + ' lakh' : u < 10 ? (Math.round(u * 10) / 10) + 'K' : Math.round(u) + 'K';
const fmtM = m => '₹' + Math.max(0, Math.round(m)) + 'L';
/* if Meera leaves, the next tech lead is also called Meera */
let cur = null;
const who1 = id => id === 'meera' && S?.f.meeragone && !['meerahelp', 'lastnight', 'meeraoffer'].includes(cur) ? 'meera2' : id;
const nameOf = id => id === 'cat' ? 'Cache' : (CAST[who1(id)] || CAST.hr).n;
let clock = '9:12';
const status = () => `<div class="status"><span class="ct0">${esc(clock)}</span><span class="net">${S?.f.server === 1 ? 'Dhanno 5G' : 'Dhanno 4G'}</span><button class="batt ${S && S.b < 21 ? 'low' : ''}" data-a="batt" aria-label="Your energy: ${Math.round(S?.b ?? 85)} percent"><span>${Math.round(S?.b ?? 85)}%</span><i><b style="width:${S?.b ?? 85}%"></b></i></button></div>`;
const hud = () => `<div class="hud">${[['u','users',fmtU(S.u),Math.min(100, S.u),S.u < 6,'Users'],['m','rupee',fmtM(S.m),Math.min(100, S.m / .8),S.m < 14,'Money left'],['d','team',Math.round(S.d) + '%',S.d,S.d < 25,'Team mood']].map(x => `<div data-k="${x[0]}" class="${x[4] ? 'warn' : ''}" aria-label="${x[5]} ${x[2]}"><span>${ic(x[1])}<em style="font-style:normal">${x[2]}</em></span><u><b style="width:${x[3]}%"></b></u></div>`).join('')}</div>`;
function refresh(fx) {
  const st = $('.status'), h = $('.hud'); if (st) st.replaceWith(el(status()));
  if (!h) return;
  const n = el(hud()); $$('u b', n).forEach((b, i) => { const to = b.style.width, old = $$('u b', h)[i]; b.style.width = old.style.width; requestAnimationFrame(() => requestAnimationFrame(() => b.style.width = to)); });
  h.replaceWith(n);
  for (const k of ['u', 'm', 'd']) { const v = fx?.[k]; if (!v || Math.abs(v) < .3) continue; const a = Math.abs(v), t = (v > 0 ? '+' : '−') + (k === 'u' ? (a < 10 ? a.toFixed(1).replace('.0', '') : Math.round(a)) + 'K' : k === 'm' ? '₹' + (a < 10 ? a.toFixed(1).replace('.0', '') : Math.round(a)) + 'L' : Math.round(a) || 1); $(`[data-k=${k}]`, n).append(el(`<span class="pop ${v < 0 ? 'dn' : ''}">${t}</span>`)); }
}
function toast(t, ms = 2300) { $('.toast')?.remove(); const e = el(`<div class="toast" role="status">${esc(t)}</div>`); app.append(e); setTimeout(() => e.remove(), ms); }
const later = (fn, ms) => { const t = tok; setTimeout(() => alive(t) && fn(), FAST ? 0 : ms); };
const moodOf = () => S.d > 74 ? 'happy' : S.d < 28 ? 'sad' : 'ok';
const health = () => clamp(S.d / 100 * .62 + clamp(S.m / 45, 0, 1) * .26 + (1 - S.debt / 100) * .12, 0, 1);

/* ---------- title ---------- */
function title() {
  clock = '9:12'; const n = Object.keys(M.ends).length, live = S && !S.closed && S.day > 0, hr = new Date().getHours(), T = hr < 6 || hr > 19 ? 'night' : hr < 11 ? 'morn' : hr < 17 ? 'noon' : 'eve';
  screen(`<div class="lock ${T === 'night' ? 'dark' : ''}">${scene(T, live ? clamp(S.u / 100, 0, 1) : .62, live ? health() : .95, {s:1.12})}
  <div class="title"><h1 ${T === 'night' ? 'style="color:#fff"' : ''}>Survive as a PM</h1><p ${T === 'night' ? 'style="color:#e3efd8"' : ''}>30 days at Dhanno: dhaniya in 7 minutes, chaos in 2. This phone is your office.</p>${LINK ? '<a class="by" href="/">Made by Rohan Khullar</a>' : ''}</div>
  <div class="menu">${live ? `<button class="big" data-a="cont">Continue day ${S.day}</button><div class="row"><button class="big alt" data-a="new">New game</button><button class="big alt" data-a="ends">Endings ${n}/17</button></div>` : `<button class="big" data-a="new">${M.runs ? 'Play again' : 'Start day 1'}</button><div class="row"><button class="big alt" data-a="ends">Endings ${n}/17</button><button class="big alt" data-a="set">Settings</button></div>`}</div></div>`);
}
function begin() { S = newGame(undefined, M.seen.slice(-70)); S.t0 = Date.now(); M.runs++; morning(); }

/* ---------- a day ---------- */
function morning() {
  if (S.over || S.day >= DAYS) return theEnd();
  startDay(S); S.total = S.today.length; save();
  const d = S.day; lock(true);
  app.append(el(`<div class="dawn"><b>Day ${d}</b><span>${WEEK[(d - 1) % 7]}${weekend(d) ? ', in theory' : ''}</span></div>`)); later(() => $('.dawn')?.remove(), 1150);
}
const TIMES = ['9:12', '12:40', '4:25', '7:50'];
function lock(first) {
  cur = null;
  if (S.over) return theEnd();
  const doneN = (S.total || 1) - S.today.length, left = S.today.map(i => ALLEV()[i]), nightOnly = left.length && left.every(e => e.night), none = !left.length;
  const T = none || nightOnly ? 'night' : doneN === 0 ? 'morn' : doneN === 1 ? 'noon' : 'eve';
  clock = none ? '11:38' : nightOnly ? (left[0].time || '10:40').replace(/ [AP]M/, '') : TIMES[Math.min(3, doneN)];
  const show = left.filter(e => !e.night || nightOnly), d = S.day;
  const delta = f => ['u', 'm', 'd'].filter(k => f?.[k]).map(k => `<small class="${f[k] < 0 ? 'neg' : ''}">${f[k] > 0 ? '+' : '−'}${Math.abs(f[k])}${{u:'K',m:'L',d:' mood'}[k]}</small>`).slice(0, 2).join('<br>');
  const small = first ? [...(d === 1 ? [`<button class="note small" data-a="bye"><i>${face('me')}</i><p>Tip: this phone is you. The battery on top is <b style="display:inline;font-size:15px">your</b> energy.</p><small>OK</small></button>`] : []),
    ...S.notes.map(n => `<button class="note small" data-a="bye"><i>${face(who1(n.who))}</i><p>${esc(n.text)}</p><span>${delta(n.fx)}</span></button>`),
    ...S.buzz.map(i => `<button class="note small" data-a="bye"><i>${face(who1(NOISE[i][0]))}</i><p>${esc(nameOf(NOISE[i][0]))}: ${esc(NOISE[i][1])}</p><span></span></button>`)].slice(0, 4) : [];
  screen(`<div class="lock ${T === 'night' ? 'dark' : ''}">${scene(T, clamp(S.u / 100, 0, 1), health())}${status()}${hud()}
  <div class="clock"><b>${clock}</b><span>${WEEK[(d - 1) % 7]}</span><br><span class="day">Day ${d} of ${DAYS}</span></div>
  <div class="stack">${small.join('')}${show.map((e, i) => { const w = e.id === 'meerahelp' ? 'meera' : who1(e.with || 'nisha'), call = e.app === 'call', micro = e.app === 'micro'; return `<button class="note ${call ? 'call' : ''}" data-ev="${e.id}" style="animation-delay:${(i + small.length) * .09}s"><i>${face(w)}</i><div><b>${esc(e.room?.t || (e.app === 'mail' ? 'Mail' : e.app === 'cal' ? 'Calendar' : e.app === 'sprint' ? 'Sprint board' : e.app === 'dash' ? 'Dashboard' : e.app === 'review' ? 'App reviews' : e.app === 'feed' ? 'WorkGram' : micro ? 'Happening now' : e.app === 'lastnight' ? 'Messages' : CAST[w].s))}</b><p>${esc(call ? 'Incoming call' : e.n)}</p></div><em>${call ? 'Ringing' : micro ? 'Go' : 'Open'}</em></button>`; }).join('')}
  ${none ? `<button class="big" data-a="sleep">${d === 29 ? 'Try to sleep' : S.b < 25 ? 'Plug the phone in. Plug yourself in.' : ['Put the phone down', 'Good night', 'One last scroll, then sleep', 'Phone rakh do'][d % 4]}</button>` : ''}</div>
  <div class="dock"><button data-a="calapp">${ic('cal')}Calendar</button><button data-a="dashapp">${ic('chart')}Numbers</button><button data-a="people">${ic('people')}People</button><button data-a="set">${ic('gear')}Settings</button></div></div>`);
  const st = $('.stack'); st.scrollTop = st.scrollHeight;
  if (show.length) { snd.note(); if (show.some(e => e.app === 'call')) { snd.ring(); buzz([200, 100, 200]); } }
}

/* ---------- opening something ---------- */
function open(id) {
  const e = ALLEV()[id]; if (!e || !S.today.includes(id)) return lock();
  cur = id; if (!M.seen.includes(id)) M.seen.push(id);
  clock = (e.time || clock).replace(/ [AP]M|Weekend, |Sunday, /g, '');
  ({chat, call, mail:chat, feed:chat, review:chat, dash:chat, sprint:sprintBoard, cal:calendarApp, micro, lastnight:lastNightApp}[e.app])(e);
}
const header = (w0, t, sub, who = who1(w0)) => `<div class="bar"><button data-a="lock" aria-label="Back to the lock screen">${ic('back')}</button><i>${face(who, moodOf() === 'sad' ? 'sad' : 'ok')}</i><div><b>${esc(t)}</b><span>${esc(sub)}</span></div></div>`;
const plainHeader = t => `<div class="bar plain"><button data-a="lock" aria-label="Back">${ic('back')}</button><b>${esc(t)}</b></div>`;
function frame(e, head, extra = '') { return screen(`<div class="app ${e.night ? 'night' : ''}">${status()}${hud()}${head}<div class="page"><div class="msgs" data-a="skip" role="log" aria-live="polite">${extra}</div></div></div>`); }

/* puts messages on screen one by one; a tap on the chat hurries them */
async function say(list, group) {
  const t = tok, box = $('.msgs'); let last = null;
  for (const [w0, what] of list) {
    const who = who1(w0);
    if (!alive(t)) return false;
    const down = () => box.scrollTop = box.scrollHeight;
    if (who === 'sys') { await wait(480); if (!alive(t)) return false; box.append(el(`<div class="sys">${esc(what)}</div>`)); snd.pop(); down(); last = null; continue; }
    if (who === 'me') { await wait(360); if (!alive(t)) return false; box.append(el(`<div class="m me"><div>${esc(what)}</div></div>`)); snd.send(); down(); last = 'me'; continue; }
    const same = last === who, m = el(`<div class="m"><i ${same ? 'style="visibility:hidden"' : ''}>${face(who)}</i><div>${group && !same ? `<strong>${esc(nameOf(who))}</strong>` : ''}<div class="dots"><i></i><i></i><i></i></div></div></div>`);
    box.append(m); down(); last = who;
    const voice = typeof what === 'object', txt = voice ? what.v : what;
    await wait(voice ? 650 : clamp(300 + txt.length * 13, 420, 1050)); if (!alive(t)) return false;
    $('.dots', m).remove(); const b = m.lastElementChild;
    if (!voice) { b.append(document.createTextNode(txt)); snd.pop(); down(); await wait(clamp(txt.length * 9, 160, 560)); }
    else {
      const N = 30, mm = `${Math.floor(what.s / 60)}:${String(what.s % 60).padStart(2, '0')}`;
      const v = el(`<div><div class="voice"><span class="p">${ic('play')}</span><div class="wave">${Array.from({length:N}, (_, i) => `<i style="height:${20 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * .6)) * 78}%"></i>`).join('')}</div><button class="x" data-a="speed" aria-label="Play faster">1x</button></div><p class="cap"></p></div>`);
      b.append(v); down(); const words = txt.split(' '), cap = $('.cap', v), bars = $$('.wave i', v); rate = 1;
      for (let i = 0; i < words.length; i++) {
        cap.append((i ? ' ' : '') + words[i]); bars.forEach((x, j) => x.classList.toggle('on', j <= (i + 1) / words.length * N)); snd.mumble(); down();
        if (rate < 9) await wait(125 / rate); if (!alive(t)) return false;
      }
      $('.x', v).textContent = mm; await wait(250);
    }
  }
  return alive(t);
}
let rate = 1;

/* the buttons under a scene, with an optional countdown */
function ask(list, sec, onPick, onOut, note) {
  const page = $('.page'); $('.acts')?.remove();
  const tired = S.b < 21, lim = sec && !M.off ? sec * (M.slow ? 2 : 1) * (tired ? .75 : 1) : 0;
  const a = el(`<div class="acts">${lim ? `<div class="tml"><span>${tired ? 'Low battery. Thinking slowly.' : 'They can see you’re online'}</span><span class="s"></span></div><div class="tm"><b></b></div>` : note ? `<div class="tml"><span>${esc(note)}</span></div>` : ''}${list.map((c, i) => `<button class="ch" data-i="${i}">${esc(val(c.t, S))}</button>`).join('')}</div>`);
  let done = false; const end = fn => { if (done) return; done = true; a.remove(); fn(); };
  $$('.ch', a).forEach((b, i) => b.onclick = () => end(() => onPick(list[i])));
  page.append(a); const box = $('.msgs'); if (box) box.scrollTop = box.scrollHeight;
  if (lim) loop((dt, t) => { if (done) return false; const k = 1 - t / lim; $('.tm b', a).style.transform = `scaleX(${Math.max(0, k)})`; $('.s', a).textContent = Math.ceil(lim - t) + 's'; if (t >= lim) { end(onOut); return false; } });
}
function after(id, label) {
  const last = S.over, a = el(`<div class="acts"><button class="big ${last ? '' : 'alt'}" data-a="lock">${last ? 'Oh no.' : label || (S.today.length ? 'Back to the phone' : 'Lock the phone')}</button></div>`);
  ($('.page') || app).append(a); const box = $('.msgs'); if (box) box.scrollTop = box.scrollHeight;
}
/* a choice: apply it, save it, then show what it did */
async function settle(e, c, said) {
  const r = apply(S, c); finish(S, e.id); save();
  const t = tok, box = $('.msgs'), group = !!e.room;
  if (said) { box.append(el(`<div class="m me"><div>${esc(said)}</div></div>`)); snd.send(); box.scrollTop = box.scrollHeight; await wait(420); if (!alive(t)) return; }
  if (!await say(val(c.re, S) || [], group)) return;
  refresh(r.fx); const sum = (r.fx.u || 0) + (r.fx.m || 0) + (r.fx.d || 0) / 3 + (r.fx.b || 0) / 5; sum >= 0 ? snd.good() : snd.bad();
  if (r.shot) { app.append(el('<div class="flash"></div>')); snd.snap(); box.append(el(`<div class="shot">📸 ${esc(nameOf(r.shot))} took a screenshot</div>`)); }
  if (e.real) box.append(el('<div class="sys real">Inspired by a true story. Somewhere, someone lived this.</div>'));
  box.scrollTop = box.scrollHeight; await wait(260); if (alive(t)) after(e.id);
}
const stars = n => `<div class="st" aria-label="${n} stars">${[1, 2, 3, 4, 5].map(i => `<span class="${i <= n ? 'on' : ''}">${ic('star')}</span>`).join('')}</div>`;

async function chat(e) {
  const w = e.with || 'me', group = !!e.room; let head, extra = '';
  if (e.app === 'mail') { head = plainHeader('Mail'); extra = `<div class="sheet"><h2>${esc(e.sub)}</h2><p class="by">From ${esc(e.from)}, to you${e.id === 'replyall' ? ' and 42 others' : ''}</p><p>${esc(e.body)}</p></div>`; }
  else if (e.app === 'feed') { head = plainHeader('WorkGram'); extra = `<div class="sheet"><div class="who"><i>${face(e.who ? 'golu' : w)}</i><div><b>${esc(e.who || 'Raghav')}</b><span>${e.who ? '2 hours ago' : 'Founder. Farmer (emotionally). Dhaniya person.'}</span></div></div><p>${esc(e.post)}</p><div class="meta">${esc(e.meta)}</div></div>`; }
  else if (e.app === 'review') { head = plainHeader('App reviews'); extra = `<div class="sheet"><h2>What users are saying</h2>${val(e.list, S).map(r => `<div class="rv">${stars(r[0])}${esc(r[1])}<br><span>${esc(r[2])}</span></div>`).join('')}</div><div class="sys">${esc(e.ask)}</div>`; }
  else if (e.app === 'dash') { head = plainHeader('Dashboard'); extra = `<div class="sheet"><h2>${esc(e.title)}</h2>${chart(e.chart)}<p>${esc(e.cap)}</p></div>`; }
  else head = header(w, e.room?.t || CAST[w].s, e.room?.who || (e.night ? 'online, somehow' : 'online'));
  const t = frame(e, head, extra);
  if (e.m && !await say(val(e.m, S), group)) return; if (!alive(t)) return;
  ask(choices(S, e), e.sec, c => settle(e, c, e.app === 'chat' || e.app === 'call' ? c.say || val(c.t, S) : c.say || val(c.t, S)), () => settle(e, e.out || choices(S, e)[0], null));
}

/* ---------- calls ---------- */
function call(e) {
  const w = e.with, lim = (e.sec || 10) * (M.slow ? 2 : 1);
  screen(`<div class="ring">${status()}<div class="av"><i>${face(w)}</i></div><h2>${esc(CAST[w].s)}</h2><p>“${esc(e.line)}”</p><div class="btns"><button class="rb no" data-x="0"><span>${ic('phone')}</span>Decline</button><button class="rb" data-x="1"><span>${ic('phone')}</span>Pick up</button></div>${M.off ? '' : '<div class="tm"><b></b></div>'}</div>`);
  let done = false, beat = 0; snd.ring(); buzz([300, 200, 300]);
  const go = async how => { if (done) return; done = true; const t = frame(e, header(w, CAST[w].s, how === 1 ? 'On call' : how === 0 ? 'Call declined' : 'Missed call'));
    if (how !== 1) return settle(e, how === 0 ? e.decline : e.out || e.decline, null);
    if (!await say(val(e.m, S))) return; if (alive(t)) ask(choices(S, e), 0, c => settle(e, c, c.t), null, 'On call'); };
  $$('.rb').forEach(b => b.onclick = () => go(+b.dataset.x));
  if (!M.off) loop((dt, t) => { if (done) return false; if (t - beat > 1.6) { beat = t; snd.ring(); } $('.ring .tm b').style.transform = `scaleX(${Math.max(0, 1 - t / lim)})`; if (t >= lim) { go(2); return false; } });
}

/* ---------- sprint board ---------- */
function sprintBoard(e) {
  const T = TICKETS[e.no], on = new Set();
  screen(`<div class="app">${status()}${hud()}${plainHeader(`Sprint ${e.no} of 3`)}<div class="page"><p class="intro">${esc(e.intro)}</p><div class="tix">${T.map((t, i) => `<button class="tk" data-i="${i}" aria-pressed="false">${esc(t.t)}<span class="f"><i>${face(who1(t.by))}</i><b>${t.p} pt${t.p > 1 ? 's' : ''}</b></span></button>`).join('')}</div><div class="acts"><div class="capt"><span class="n"></span><span class="say2"></span></div><div class="cap2"></div><button class="big" disabled>Start the sprint</button></div></div></div>`);
  const draw = () => { const p = [...on].reduce((a, i) => a + T[i].p, 0); $('.n').textContent = `${p} of ${e.cap} points`; $('.say2').textContent = p > e.cap ? 'Too much!' : p === e.cap ? 'Exactly right' : ''; $('.cap2').innerHTML = Array.from({length:Math.max(e.cap, p)}, (_, i) => `<i class="${i < p ? i >= e.cap ? 'ov' : 'on' : ''}"></i>`).join(''); $('.acts .big').disabled = !p; };
  $$('.tk').forEach(b => b.onclick = () => { const i = +b.dataset.i; on.has(i) ? on.delete(i) : on.add(i); b.classList.toggle('on'); b.setAttribute('aria-pressed', on.has(i)); snd.hit(); draw(); }); draw();
  $('.acts .big').onclick = async () => {
    const r = sprint(S, e, [...on]); finish(S, e.id); save();
    const t = frame(e, header('meera', TECH.t, 'Sprint planning')), who = S.f.meeragone ? 'zoya' : 'meera';
    const L = [['me', `Sprint ${e.no}: ${[...on].map(i => T[i].t).join(', ')}.`]], k = r.over > 0 ? 'over' : r.pts < e.cap - 2 ? 'under' : 'exact', x = SPRINT_SAY[k];
    L.push([x[0] === 'meera' ? who : x[0], x[1]]); if (![...on].some(i => T[i].by === 'raghav')) L.push(['raghav', 'I don’t see my idea here 🙂']); if (on.size === 1) L.push(['sunny', 'one ticket. respect']);
    if (!await say(L, true)) return; refresh(r.res.fx); r.over > 0 ? snd.bad() : snd.good(); await wait(250); if (alive(t)) after();
  };
}

/* ---------- calendar ---------- */
function calendarApp(e) {
  const V = INVITES[e.set], on = new Set();
  screen(`<div class="app">${status()}${hud()}${plainHeader('Today, 11 AM')}<div class="page"><p class="intro">Six things, one you. Accept up to three.</p><div class="cal"><div class="hrs"><span>11 AM</span><span>also 11</span><span>still 11</span></div><div class="blk">${V.map((v, i) => `<button class="iv" data-i="${i}" aria-pressed="false">${esc(v.t)}<span>${v.by === 'mummy' ? 'You (to yourself)' : esc(nameOf(v.by))}</span></button>`).join('')}</div></div><div class="acts"><button class="big">Decline all six</button></div></div></div>`);
  const B = $('.acts .big');
  $$('.iv').forEach(b => b.onclick = () => { const i = +b.dataset.i; if (!on.has(i) && on.size >= 3) { toast('You are one person. Three is the limit.', 1600); buzz(60); return; } on.has(i) ? on.delete(i) : on.add(i); b.classList.toggle('on'); b.setAttribute('aria-pressed', on.has(i)); snd.hit(); B.textContent = on.size ? `Accept ${on.size}, decline ${6 - on.size}` : 'Decline all six'; });
  B.onclick = async () => {
    const r = calendar(S, e, [...on]); finish(S, e.id); save();
    const t = frame(e, header('me', 'How it went', 'Your notes to yourself'));
    const L = r.lines.length ? r.lines.map(x => ['sys', x[1]]) : [['sys', 'You declined all six. For one hour, you did actual work. It felt illegal.']];
    if (!await say(L)) return; refresh(r.res.fx); snd.good(); await wait(250); if (alive(t)) after();
  };
}

/* ---------- the last night ---------- */
async function lastNightApp(e) {
  const t = frame(e, header('me', 'Messages', 'Day 29, 11:48 PM'));
  if (!await say(lastNight(S), true)) return; if (!alive(t)) return;
  ask(LAST_REPLY, 0, c => settle(e, {...c, re:[['sys', c.re]]}, null), null, 'You have energy for one reply');
}

/* ---------- tiny games ---------- */
function micro(e) {
  screen(`<div class="mg"><div class="go"><i>${face(e.with, 'panic')}</i><small>${esc(e.time)}</small><h2>${esc(e.title)}</h2><p>${esc(e.how)}</p><button class="big dk">Ready</button></div></div>`);
  $('.go .big').onclick = () => GAMES[e.game](e, how => result(e, how));
}
async function result(e, how) {
  const o = e[how] || e.lose, r = apply(S, o); finish(S, e.id); save();
  const win = how === 'win', t = frame(e, header(e.with, win ? 'You survived that' : how === 'mid' ? 'Could be worse' : 'Oh.', e.title), `<div class="sheet" style="text-align:center"><div style="width:120px;height:120px;border-radius:50%;overflow:hidden;margin:0 auto 12px">${face(e.with, win ? 'happy' : how === 'mid' ? 'ok' : 'panic')}</div><p>${esc(o.re)}</p></div>`);
  win ? snd.good() : snd.bad(); await wait(350); if (!alive(t)) return; refresh(r.fx); after();
}
const timer = sec => sec * (M.slow || M.off ? 1.4 : 1) * (S.b < 21 ? .88 : 1);
const GAMES = {
  mute(e, end) {
    const V = [['raghav', 'You’re on mute'], ['meera', 'Mute.'], ['pintu', 'Bro MUTE'], ['nisha', 'We can’t hear you 😊']], K = [['mic', 'Unmute'], ['cam', 'Camera'], ['hand', 'Hand'], ['screen', 'Share'], ['leave', 'Leave']], tot = timer(15);
    screen(`<div class="mg">${status()}<div class="mt"><span class="n">0 of 3</span><div class="tm"><b></b></div></div><div class="grid">${V.map(v => `<div class="vt" data-w="${v[0]}">${face(who1(v[0]), 'ok').replace('<svg ', '<svg preserveAspectRatio="xMidYMax slice" ')}<b>${nameOf(v[0])}</b></div>`).join('')}</div><div class="ctl">${K.map(k => `<button data-k="${k[0]}" class="${k[0] === 'leave' ? 'lv' : ''}" aria-label="${k[1]}"><span>${ic(k[0])}</span>${k[1]}</button>`).join('')}</div></div>`);
    let hits = 0, over = false, next = 0, talk = 0, pos = [0, 1, 2, 3, 4]; const B = $$('.ctl button');
    const mix = () => { pos.sort(() => Math.random() - .5); B.forEach((b, i) => b.style.left = 1 + pos[i] * 19.6 + '%'); }; mix();
    const fin = h => { if (!over) { over = true; end(h); } };
    B.forEach(b => b.onclick = () => { if (over) return; const k = b.dataset.k; if (k === 'leave') return fin('lose');
      if (k === 'mic') { hits++; snd.send(); $('.n').textContent = `${hits} of 3`; if (hits >= 3) return fin('win'); toast(['Raghav muted everyone again', 'You sneezed. Muted again.'][hits - 1], 1300); mix(); }
      else { snd.bad(); toast({cam:'Everyone can see your ceiling fan', hand:'You raised your hand. Now they’re ALL looking.', screen:'You are now sharing your lunch order'}[k], 1300); } });
    loop((dt, t) => { if (over) return false; $('.mt .tm b').style.transform = `scaleX(${Math.max(0, 1 - t / tot)})`; if (t > next) { next = t + 1.35 - hits * .18; if (t > .1) mix(); } if (t > talk) { talk = t + 1.5; $$('.vt q').forEach(q => q.remove()); const v = V[Math.floor(Math.random() * 4)]; $(`[data-w=${v[0]}]`).append(el(`<q>${v[1]}</q>`)); snd.mumble(); } if (t > tot) { fin('out'); return false; } });
  },
  share(e, end) {
    const N = [['mummy', 'Toilet paper is finished. Bring 12.'], ['hr', '3 recruiters viewed your profile'], ['me', 'Reminder: cry, 4 PM (weekly)'], ['meera', 'is he STILL talking 😂'], ['sunny', 'boss your slide says “lorem ipsum”'], ['me', 'Search: “what is EBITDA simple words”'], ['nitin', 'Kindly return my stapler'], ['aunty', 'Beta which is your real photo'], ['me', 'Alarm: “Look busy”'], ['zoya', 'Don’t scroll to slide 9. DON’T.'], ['shankar', '14 chai this week. ₹140. Pay today.'], ['hr', 'Hi Rahul! Your interview is at 5'], ['me', 'Playlist: “Songs to survive Monday”'], ['pintu', 'tell them any number bro']].sort(() => Math.random() - .5).slice(0, 9);
    screen(`<div class="mg">${status()}<div class="mt"><span class="n">0 read by 34 people</span></div><div class="slide"><div class="drops"></div><h3>Q4 Leaf Strategy</h3><p>Slide 3 of 61. “As you can see…”</p></div></div>`);
    let i = 0, read = 0, next = .5, over = false, live = []; const box = $('.drops'), slow = M.slow || M.off ? 1.5 : 1;
    const go = n => { n.dead = true; n.el.classList.add('gone'); setTimeout(() => n.el.remove(), 200); };
    loop((dt, t) => { if (over) return false;
      if (i < N.length && t > next) { const w = N[i], n = {el:el(`<button class="note"><i>${face(w[0])}</i><div><b>${esc(w[0] === 'me' ? 'Phone' : CAST[w[0]].n)}</b><p>${esc(w[1])}</p></div><em>${ic('x')}</em></button>`), at:t, life:(2 - i * .1) * slow}; n.el.onpointerdown = () => { if (!n.dead && !n.read) { snd.hit(); go(n); } }; n.el.onclick = n.el.onpointerdown; box.append(n.el); live.push(n); snd.note(); i++; next = t + (1.35 - i * .07) * slow; }
      for (const n of live) if (!n.dead && !n.read && t - n.at > n.life) { n.read = true; read++; n.el.classList.add('read'); $('.n').textContent = `${read} read by 34 people`; snd.bad(); setTimeout(() => go(n), 500); }
      if (i >= N.length && live.every(n => n.dead || n.read)) { over = true; later(() => end(read <= 1 ? 'win' : read <= 4 ? 'mid' : 'lose'), 550); return false; } });
  },
  unsend(e, end) {
    const tot = timer(11); let seen = 3, over = false, hold = 0, picked = false;
    frame(e, header('nisha', ALL.t, ALL.who), `<div class="m"><i>${face('raghav')}</i><div><strong>Raghav</strong>New idea: what if every order comes with a poem?</div></div><div class="sys">You meant to send the next one to Meera.</div><button class="m me lp" aria-label="Your message. Press and hold."><div>his idea is mad 😭 who will tell him</div></button><div class="sys seen">Seen by 3</div>`);
    $('.page').append(el(`<div class="acts"><div class="tml"><span>Raghav is typing…</span></div><div class="tm"><b></b></div></div>`));
    const fin = h => { if (!over) { over = true; end(h); } }, msg = $('.lp');
    const menu = (opts, big) => { $('.pick')?.remove(); const p = el(`<div class="pick">${opts.sort(() => Math.random() - .5).map(o => `<button data-o="${o[0]}">${o[1]}</button>`).join('')}</div>`); $$('button', p).forEach(b => b.onclick = () => { const o = b.dataset.o; snd.hit();
      if (o === 'del') menu([['me', 'Delete for me'], ['all', 'Delete for everyone'], ['no', 'Cancel']]); else if (o === 'me') fin('mid'); else if (o === 'all') fin('win'); else if (o === 'fwd') { p.remove(); toast('Forwarded to the Board. WHY.', 1500); seen += 5; } else if (o === 'star') { p.remove(); toast('Starred. Now you’ll never lose it.', 1500); } else p.remove(); }); $('.page').append(p); };
    const start = ev => { ev.preventDefault?.(); if ($('.pick')) return; hold = performance.now(); msg.classList.add('hold'); }, stop = () => { if (hold && performance.now() - hold < 480 && !$('.pick')) toast('Press and HOLD', 900); hold = 0; msg.classList.remove('hold'); };
    msg.onpointerdown = start; msg.onpointerup = stop; msg.onpointerleave = stop; msg.onpointercancel = stop; msg.oncontextmenu = ev => ev.preventDefault();
    msg.onkeydown = ev => { if ((ev.key === 'Enter' || ev.key === ' ') && !$('.pick')) { ev.preventDefault(); menu([['star', 'Star'], ['fwd', 'Forward'], ['del', 'Delete']]); } };
    loop((dt, t) => { if (over) return false; if (hold && performance.now() - hold > 480) { hold = 0; msg.classList.remove('hold'); buzz(30); menu([['star', 'Star'], ['fwd', 'Forward'], ['del', 'Delete']]); } $('.acts .tm b').style.transform = `scaleX(${Math.max(0, 1 - t / tot)})`; const n = Math.min(34, seen + Math.floor(t * 2.4)); $('.seen').textContent = `Seen by ${n}`; if (t > tot) { fin('lose'); return false; } });
  },
  haan(e, end) {
    const J = ['Let’s double-click on that', 'If we zoom out, and then zoom in', 'Is it scalable though?', 'We need a north star. Or a south star.', 'Let’s take this offline', 'Low-hanging dhaniya', 'I’ll circle back to the circle', 'Let’s meet again at 3 PM', 'Someone from the PMO should join', 'It’s more of a mindset', 'What’s the synergy here?', 'Can everyone see my screen?', 'Next slide. No, previous.', 'Let’s park it in the parking lot'].sort(() => Math.random() - .5);
    const P = ['…and the PM is aligned, right?', 'PM, you’re okay with this?', 'So PM will confirm. Yes?', 'What does our PM think?'].sort(() => Math.random() - .5), Q = []; let j = 0;
    for (let i = 0; i < 4; i++) { const g = 1 + Math.floor(Math.random() * 2) + (i ? 0 : 1); for (let k = 0; k < g; k++) Q.push([J[j++ % J.length], 0]); Q.push([P[i], 1]); }
    screen(`<div class="mg">${status()}<div class="mt"><span class="n">Minute 3 of 90</span></div><div class="haan"><i>${face('pintu')}</i><p></p></div><div class="acts" style="background:none;border:0"><button class="big" style="min-height:92px;font-size:28px">Haan ji, aligned</button></div></div>`);
    let i = -1, next = .4, hit = 0, bad = 0, used = false, over = false; const p = $('.haan p'), f = $('.haan i'), step = (M.slow || M.off ? 2 : 1.45), W = ['pintu', 'raghav', 'nisha', 'nitin'];
    $('.acts .big').onclick = () => { if (over || i < 0 || used) return; used = true; if (Q[i][1]) { hit++; snd.send(); p.textContent = ['Perfect.', 'Great point!', 'Very involved.', 'Exactly.'][hit - 1]; } else { bad++; snd.bad(); p.textContent = /3 PM/.test(Q[i][0]) ? 'That was 3 PM. The time.' : /PMO/.test(Q[i][0]) ? 'That was the PMO. Not you.' : 'Great! So you’ll own it.'; } };
    loop((dt, t) => { if (over) return false; if (t > next) { if (i >= 0 && Q[i][1] && !used) { bad++; toast('“Hello? PM? …ok he agrees.”', 1000); } i++; used = false; if (i >= Q.length) { over = true; end(bad === 0 ? 'win' : bad <= 2 ? 'mid' : 'lose'); return false; } p.textContent = Q[i][0]; f.innerHTML = face(W[Math.floor(Math.random() * 4)]); $('.n').textContent = `Minute ${3 + Math.round(i / Q.length * 87)} of 90`; snd.mumble(); next = t + Math.max(1.05, step - i * .03) * (S.b < 21 ? .9 : 1); } });
  },
  deploy(e, end) {
    const tot = 13, L = [['sunny', 'its only one line'], ['raghav', 'Can users get it before the weekend?'], ['pintu', 'client is refreshing the page bro'], ['sunny', 'i tested it. on my phone. once'], ['golu', 'sir what does this button do'], ['raghav', 'Be bold!!'], ['meera', 'Don’t.']], T = ['Deploy', 'Just a tiny deploy', 'Nobody will know', 'It’s basically Monday', 'OK', 'Deploy 🙂'];
    screen(`<div class="mg paper">${status()}<div class="mt"><span class="n">5:58 PM</span><div class="tm"><b></b></div></div><div class="dep"><button class="dp">Deploy</button></div><div class="beg msgs" style="flex:none"></div></div>`);
    let i = 0, over = false, k = 0; const b = $('.dp'), box = $('.beg'), fin = h => { if (!over) { over = true; end(h); } };
    b.onclick = () => fin('lose');
    loop((dt, t) => { if (over) return false; $('.mt .tm b').style.transform = `scaleX(${Math.max(0, 1 - t / tot)})`; $('.n').textContent = t < tot * .5 ? '5:58 PM' : t < tot * .85 ? '5:59 PM' : '5:59:59';
      if (i < L.length && t > .4 + i * 1.7) { box.append(el(`<div class="m"><i>${face(who1(L[i][0]))}</i><div><strong>${nameOf(L[i][0])}</strong>${esc(L[i][1])}</div></div>`)); while (box.children.length > 3) box.firstElementChild.remove(); snd.pop(); i++; }
      if (t > (k + 1) * 2) { k++; b.textContent = T[k % T.length]; b.style.fontSize = 34 + k * 2 + 'px'; b.style.translate = `${(k % 3 - 1) * 8}% ${(k % 2 ? -1 : 1) * 14}px`; snd.hit(); } if (t > tot) { fin('win'); return false; } });
  },
  outage(e, end) {
    const N = ['Login', 'Cart', 'Payments', 'Rider map', 'Search', 'temp_2019'], h = heat(S, e), tot = 16, sl = M.slow || M.off ? .72 : 1;
    screen(`<div class="mg">${status()}<div class="mt"><span class="n">6 of 6 alive</span><div class="tm"><b></b></div></div><div class="srv">${N.map((n, i) => `<button class="sv" data-i="${i}"><u></u><span>${n}</span><em>Cool</em></button>`).join('')}</div></div>`);
    const V = $$('.sv').map((x, i) => ({x, u:$('u', x), h:.12 + Math.random() * .25, r:(.085 + Math.random() * .06) * (.5 + h * .5) * sl, dead:false})); let over = false, dead = 0, next = 3.2, pk = 0; const P = ['ETA?', 'Can I help?', 'Should I tweet about it?', 'Is it the DNS?', 'Update pls', 'I told the board it’s fine'];
    V.forEach(v => { const f = () => { if (v.dead || over) return; v.h = Math.max(0, v.h - .45); snd.hit(); }; v.x.onpointerdown = f; v.x.onkeydown = k => (k.key === 'Enter' || k.key === ' ') && f(); });
    loop((dt, t) => { if (over) return false; $('.mt .tm b').style.transform = `scaleX(${Math.max(0, 1 - t / tot)})`;
      for (const v of V) { if (v.dead) continue; v.h += v.r * dt * (1 + t / 20); v.u.style.transform = `scaleY(${Math.min(1, v.h)})`; v.x.className = 'sv ' + (v.h > .75 ? 'h2' : v.h > .45 ? 'h1' : ''); $('em', v.x).textContent = v.h > .75 ? 'HELP' : v.h > .45 ? 'Warm' : 'Cool'; if (v.h >= 1) { v.dead = true; dead++; v.x.className = 'sv dead'; $('em', v.x).textContent = 'Gone to a better place'; $('.n').textContent = `${6 - dead} of 6 alive`; snd.bad(); buzz(120); } }
      if (t > next && t < tot - 2) { next = t + 3.6 / Math.max(.8, h); const n = el(`<button class="note pest" style="top:${8 + Math.random() * 62}%"><i>${face('raghav')}</i><div><b>Raghav</b><p>${P[pk++ % P.length]}</p></div><em>${ic('x')}</em></button>`); n.onpointerdown = () => setTimeout(() => n.remove(), 60); n.onclick = () => n.remove(); $('.srv').append(n); snd.note(); }
      if (dead === 6 || t > tot) { over = true; later(() => end(dead <= 1 ? 'win' : dead <= 3 ? 'mid' : 'lose'), 500); return false; } });
  }
};

/* ---------- the other apps on the phone ---------- */
function calApp() {
  const big = {2:'Sprint 1', 5:'It’s a Friday', 10:'Sprint 2', 16:'Big Dhaniya Day', 18:'Ashwin (investor) “just looping back”', 21:'Sprint 3', 25:'Salary day talk', 26:'Appraisals', 30:'Board meeting'}, up = Object.keys(big).map(Number).filter(d => d >= S.day);
  screen(`<div class="app">${status()}${hud()}${plainHeader('Calendar')}<div class="page"><div class="list"><div class="days">${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(x => `<span class="h">${x}</span>`).join('')}${Array.from({length:30}, (_, i) => `<span class="${i + 1 < S.day ? 'past' : i + 1 === S.day ? 'now' : ''} ${big[i + 1] && i + 1 >= S.day ? 'ev' : ''}">${i + 1}</span>`).join('')}</div>${up.map(d => `<div class="pn"><h3><span>${esc(big[d])}</span><span>Day ${d}</span></h3></div>`).join('')}<div class="pn"><h3>Dentist</h3><p>Moved 6 times. The dentist has moved cities.</p></div></div></div></div>`);
}
function dashApp() {
  const H = [...S.hist, {u:S.u, m:S.m, d:S.d, b:S.b}], heatTxt = S.debt < 20 ? 'Cool. Engineers are humming.' : S.debt < 40 ? 'Normal. A little warm.' : S.debt < 60 ? 'Warm. Someone put a fan near it.' : S.debt < 80 ? 'Hot. It’s making a sound.' : 'You can cook maggi on it.';
  const P = (t, v, x, c) => `<div class="pn"><h3><span>${t}</span><span>${x}</span></h3>${chart('data', {v:H.map(h => h[v]), c})}</div>`;
  const per = -T.burn - S.u * T.earn, end = S.m / Math.max(.05, per);
  screen(`<div class="app">${status()}${hud()}${plainHeader('Numbers')}<div class="page"><div class="list">${P('Users', 'u', fmtU(S.u), '#1f8a4c')}${P('Money', 'm', fmtM(S.m), '#e0a100')}<div class="pn"><h3><span>Money lasts</span><span>${per <= 0 ? 'Forever?!' : end > 60 ? 'Long enough' : Math.max(1, Math.round(end)) + ' days'}</span></h3><p>${per <= 0 ? 'You earn more than you spend. Nitin is asking people to pinch him.' : `You spend about ₹${per.toFixed(1)} lakh more than you earn, every day.`}</p></div>${P('Team mood', 'd', Math.round(S.d) + '%', '#e5383b')}${P('Your battery', 'b', Math.round(S.b) + '%', '#3f7fb8')}<div class="pn"><h3>Server room</h3><p>${heatTxt}</p></div></div></div></div>`);
}
function people() {
  cur = 'lastnight';
  const r = n => S.rel[n] || 0, L = [['raghav', S.ceo > 75 ? 'Has started calling you “my PM” in meetings.' : S.ceo > 40 ? 'Typing… stopped… typing…' : S.ceo > 18 ? 'Has asked Nisha what a PM costs.' : 'Is looking at a desk in the corridor.'],
    ['meera', S.f.meeragone ? 'Works somewhere else now. Still knows line 214. The new Meera is trying.' : r('meera') > 2 ? 'Trusts you. Will deny it.' : r('meera') < 0 ? 'Has a folder of screenshots.' : 'Watching. Quietly. With tabs open.'],
    ['sunny', r('sunny') > 1 ? 'Has saved your number as “Boss 🫡”.' : r('sunny') < 0 ? 'Replies with only 👍 now.' : 'Done from his side.'], ['aunty', r('aunty') > 2 ? 'Tells the whole sector you’re her discovery.' : r('aunty') < 0 ? 'Has downloaded the pudina app.' : 'User no. 1. Has opinions.'],
    ['shankar', S.k.chai > 2 ? 'Keeps a special cup for you.' : r('shankar') < 0 ? 'Chai is ₹20 for you.' : 'Chai is ready. It’s always ready.'], ['nitin', r('nitin') > 2 ? 'Would kindly like to adopt you.' : r('nitin') < 0 ? 'Is typing from the floor.' : 'Kindly watching.'], ['mummy', S.k.mum > 1 ? 'Tells people you eat properly.' : 'Khana khaya?']];
  screen(`<div class="app">${status()}${hud()}${plainHeader('People')}<div class="page"><div class="list">${L.map(x => `<div class="pn ct"><i>${face(x[0], (x[0] === 'raghav' ? S.ceo < 25 : r(x[0]) < 0) ? 'sad' : (x[0] === 'raghav' ? S.ceo > 75 : r(x[0]) > 2) ? 'happy' : 'ok')}</i><div><h3>${esc(CAST[x[0]].s)}</h3><p>${esc(x[1])}</p></div></div>`).join('')}</div></div></div>`);
}
let from = 'title';
function settings() {
  from = S && !S.closed && $('.dock') ? 'lock' : 'title';
  const row = (k, on, t, d) => `<button class="pn tg ${on ? 'on' : ''}" data-s="${k}" role="switch" aria-checked="${!!on}"><span>${t}<br><span style="font-weight:400;font-size:14.5px">${d}</span></span><i></i></button>`;
  screen(`<div class="app"><div class="status">${esc(clock)}</div>${`<div class="bar plain"><button data-a="${from === 'lock' ? 'lock' : 'title'}" aria-label="Back">${ic('back')}</button><b>Settings</b></div>`}<div class="page"><div class="list">${row('sound', M.sound, 'Sound and vibration', 'Voice notes mumble. Phones ring.')}${row('slow', M.slow, 'More time', 'Twice as long to answer, slower tiny games.')}${row('off', M.off, 'No countdowns in chats', 'People wait for your reply. A fantasy, but a nice one.')}<div class="pn"><h3>How it works</h3><p>Users, money and team mood sit on top. The battery is you. If any of them hits zero, it’s over. Some choices come back days later, and people remember.</p></div>${from === 'lock' ? '<button class="big alt" data-a="title">Save and go to the first screen</button>' : ''}<div class="pn"><p>Dhanno, Pudinaah, WorkGram and everyone in this game are made up. Your progress stays on this device.</p></div></div></div></div>`);
  $$('[data-s]').forEach(b => b.onclick = () => { M[b.dataset.s] = !M[b.dataset.s]; b.classList.toggle('on'); b.setAttribute('aria-checked', !!M[b.dataset.s]); save(); snd.good(); });
}
function endings() {
  const n = Object.keys(M.ends).length;
  screen(`<div class="app"><div class="status">9:12</div><div class="bar plain"><button data-a="title" aria-label="Back">${ic('back')}</button><b>Endings, ${n} of 17</b></div><div class="page"><div class="list">${ENDORDER.map(id => { const E = ENDINGS[id], g = M.ends[id]; return `<div class="pn en"><i>${g ? face(E.who, E.bad ? 'sad' : 'happy') : ic('lock')}</i><div><h3>${g ? esc(E.t) : E.bad ? 'A bad day' : 'Not found yet'}</h3><p>${esc(g ? `Found ${g} time${g > 1 ? 's' : ''}` : E.hint)}</p></div></div>`; }).join('')}</div></div></div>`);
}

/* ---------- the end ---------- */
function theEnd() {
  const R = review(S), E = R.E, bad = E.bad; clock = bad ? '6:01' : '6:30';
  const isNew = !M.ends[R.id]; if (!S.closed) { M.ends[R.id] = (M.ends[R.id] || 0) + 1; M.best = Math.max(M.best, R.stars); S.closed = true; save(); }
  screen(`<div class="fin"><div class="art">${scene(bad ? 'night' : 'eve', clamp(S.u / 100, 0, 1), bad ? .1 : health(), {x:300, s:1.05})}<div class="hero">${face(E.who, bad ? 'sad' : 'happy')}</div></div>
  <div class="tx"><h2>${esc(E.t)}</h2><p>${esc(E.x)}</p></div>${card(R)}${LINK ? handbook(R) : ''}
  <div class="menu"><button class="big" data-a="pic">Get the card as a picture</button><div class="row"><button class="big alt" data-a="copy">Copy as text</button><button class="big alt" data-a="new">Play again</button></div><button class="big alt" data-a="ends">${isNew ? 'New ending found! ' : ''}Endings ${Object.keys(M.ends).length}/17</button></div></div>`);
  bad ? snd.bad() : snd.good(); last = R;
}
let last;
const handbook = R => `<aside class="hb"><span>From Rohan, who made this game</span><p>${esc(R.E.hb)}</p><a href="/handbook?utm_source=survive-as-a-pm&amp;utm_medium=game&amp;utm_content=${R.id}#sample" target="_blank" rel="noopener">Read a solved case free</a></aside>`;
const card = R => `<div class="pr"><header><div><span>Performance review, day ${R.day}</span><b>${esc(R.type)}</b></div><strong>${R.stars.toFixed(1)}</strong></header>
<section class="nums"><div><b>${fmtU(S.u)}</b><span>users</span></div><div><b>${fmtM(S.m)}</b><span>left</span></div><div><b>${Math.round(S.d)}%</b><span>team</span></div><div><b>${Math.round(S.b)}%</b><span>battery</span></div></section>
<section><h4>Things you actually did</h4>${R.hi.map(h => `<div class="hl"><b>Day ${h.d}</b><span>${esc(h.t)}</span></div>`).join('')}</section>
<section><h4>Strengths</h4>${R.good.map(g => `<p>${esc(g)}</p>`).join('')}<h4 style="margin-top:8px">Could improve</h4><p>${esc(R.bad)}</p></section>
<section>${R.peer.map(p => `<div class="pq"><i>${face(p[0])}</i><span>“${esc(p[1])}”</span></div>`).join('')}</section></div>`;
const shareText = R => `Survive as a PM: ${R.E.t}\n${R.type}, rated ${R.stars.toFixed(1)} out of 5\n${R.E.bad ? `Lasted ${R.day} days. ` : ''}${fmtU(S.u)} users, ${fmtM(S.m)} left, team mood ${Math.round(S.d)}%, battery ${Math.round(S.b)}%\n\n${R.hi.map(h => `Day ${h.d}: ${h.t}`).join('\n')}${LINK ? `\n\nPlay it: ${LINK}` : ''}`;
const svgImg = s => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" ')); });
async function picture() {
  const R = last, c = document.createElement('canvas'); c.width = 1080; c.height = 1350; const g = c.getContext('2d'); if (!g) return toast('This browser can’t draw the card. A screenshot works too.');
  try { await Promise.all([document.fonts.load('800 60px "Baloo 2"'), document.fonts.load('500 30px Hind')]); } catch {}
  const F = (w, s) => g.font = `${w} ${s}px "Baloo 2",sans-serif`, B = (w, s) => g.font = `${w} ${s}px Hind,sans-serif`;
  const wrap = (t, x, y, w, lh, max = 9) => { let l = '', n = 0; for (const k of t.split(' ')) { if (g.measureText(l + k).width > w && l) { n++; if (n === max) { g.fillText(l.trim() + '…', x, y); return y + lh; } g.fillText(l.trim(), x, y); y += lh; l = ''; } l += k + ' '; } g.fillText(l.trim(), x, y); return y + lh; };
  const box = (x, y, w, h, r, f) => { g.fillStyle = f; g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); g.fill(); };
  g.fillStyle = '#0f3d2e'; g.fillRect(0, 0, 1080, 1350); box(0, 0, 1080, 430, 0, '#ffc83d');
  const im = await svgImg(face(R.E.who, R.E.bad ? 'sad' : 'happy')); if (im) { g.save(); g.beginPath(); g.arc(880, 270, 150, 0, 7); g.clip(); g.drawImage(im, 730, 120, 300, 300); g.restore(); }
  g.fillStyle = '#12261c'; B(600, 34); g.fillText('Survive as a PM', 64, 88); F(800, 84); let y = wrap(R.E.t, 64, 178, 620, 80, 3); B(600, 36); g.fillText(`${R.type}`, 64, Math.min(400, y + 2));
  box(48, 462, 984, 168, 34, '#ffffff'); g.fillStyle = '#12261c'; [[R.stars.toFixed(1), 'out of 5'], [fmtU(S.u), 'users'], [fmtM(S.m), 'left'], [Math.round(S.d) + '%', 'team mood'], [Math.round(S.b) + '%', 'my battery']].forEach((n, i) => { g.textAlign = 'center'; F(800, i ? 48 : 68); g.fillText(n[0], 150 + i * 196, 555); B(500, 27); g.fillText(n[1], 150 + i * 196, 600); }); g.textAlign = 'left';
  y = 706; for (const h of R.hi) { g.fillStyle = '#7ccf3f'; F(800, 34); g.fillText(`Day ${h.d}`, 64, y); g.fillStyle = '#ffffff'; B(500, 35); y = wrap(h.t, 204, y, 800, 45, 2) + 24; }
  y = Math.max(y + 6, 1060); g.fillStyle = '#cfe6bf'; B(500, 32); for (const p of R.peer.slice(0, 2)) { const a = await svgImg(face(p[0])); if (a) { g.save(); g.beginPath(); g.arc(96, y + 24, 34, 0, 7); g.clip(); g.drawImage(a, 62, y - 10, 68, 68); g.restore(); } g.fillText(`“${p[1]}”`, 152, y + 36); y += 88; }
  g.fillStyle = '#ffc83d'; F(700, 32); g.fillText(LINK ? 'Play it: ' + LINK.replace('https://', '') : R.E.bad ? `Lasted ${R.day} of 30 days at Dhanno` : '30 days at Dhanno: dhaniya in 7 minutes', 64, 1300);
  let url; try { url = c.toDataURL('image/png'); } catch { return toast('This browser can’t save the card. A screenshot works too.'); }
  const o = el(`<div class="over"><img alt="Your performance review card"><span class="hint">Press and hold the picture to save or share it.</span><button class="big alt" data-a="shut">Close</button></div>`); $('img', o).src = url; app.append(o);
  if (LINK) c.toBlob(bl => { if (!bl || !o.isConnected) return;
    const f = new File([bl], 'survive-as-a-pm.png', {type:'image/png'}), can = navigator.canShare?.({files:[f]}), b = el(`<button class="big">${can ? 'Share the picture' : 'Save the picture'}</button>`); $('.hint', o).replaceWith(b);
    b.onclick = () => { if (can) return navigator.share({files:[f], text:shareText(R)}).catch(() => {}); const a = document.createElement('a'); a.href = url; a.download = f.name; a.click(); b.textContent = 'Saved'; }; });
  try { const d = await window.claude?.use?.('downloads'); if (d && o.isConnected) { const b = el('<button class="big">Save to phone</button>'); $('.hint', o).replaceWith(b); b.onclick = () => c.toBlob(async bl => { try { await d.save({filename:'survive-as-a-pm.png', data:bl}); b.textContent = 'Saved'; } catch { b.textContent = 'Not saved. Press and hold the picture.'; } }); } } catch {}
}

/* ---------- taps ---------- */
app.addEventListener('click', ev => {
  const n = ev.target.closest('[data-ev]'); if (n) { snd.pop(); return open(n.dataset.ev); }
  const b = ev.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a;
  if (a === 'skip') return skip?.();
  if (a === 'speed') { ev.stopPropagation(); rate = rate === 1 ? 2 : 9; b.textContent = rate === 2 ? '2x' : '⏭'; return; }
  snd.pop();
  if (a === 'bye') { b.classList.add('gone'); return setTimeout(() => b.remove(), 210); }
  if (a === 'new') { if (S && !S.closed && S.day > 1 && !b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Sure? Tap again'; return; } return begin(); }
  if (a === 'batt') return toast(S?.b < 21 ? 'You’re at ' + Math.round(S.b) + '%. Eat. Sleep. Say no to something.' : 'That’s your energy. Late calls drain it. Chai, food and “no” charge it.');
  if (a === 'copy') { const t = shareText(last); (navigator.clipboard?.writeText(t) ?? Promise.reject()).then(() => b.textContent = 'Copied', () => { const o = el(`<div class="over"><textarea readonly style="width:100%;height:50%;border-radius:14px;padding:12px;font:16px/1.4 var(--body)"></textarea><button class="big alt" data-a="shut">Close</button></div>`); $('textarea', o).value = t; app.append(o); $('textarea', o).select(); }); return; }
  ({title, cont:() => S.today.length || S.total ? lock(false) : morning(), ends:endings, set:settings, sleep:morning, lock:() => S.closed ? theEnd() : lock(false), calapp:calApp, dashapp:dashApp, people, pic:picture, shut:() => $('.over')?.remove()}[a])?.();
});
document.addEventListener('keydown', ev => { if (/^[1-3]$/.test(ev.key)) $$('.acts .ch')[ev.key - 1]?.click(); });

/* keeps your place when the page is updated while open */
const boot = d => { if (!S && d?.S) { load(d); title(); } };
title();
try { window.claude?.hot?.snapshot?.(() => ({S, M})); } catch {}
try { window.claude?.hot?.ready?.(boot); } catch {}
window.__game = {get S() { return S; }, set S(v) { S = v; }, M, lock, open, theEnd, title, endings, settings, micro, GAMES, result, calApp, dashApp, people, picture};
}
