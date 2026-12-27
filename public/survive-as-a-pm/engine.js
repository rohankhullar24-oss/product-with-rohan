/* Survive as a PM: the rules. No screen code here, so the game can also be played by a script. */
const DAYS = 30, WEEK = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
/* the dials that make it hard or easy */
const T = {burn:-2.4, earn:.025, forget:.012, grumble:1.5, weekend:3, night:-1.6, rust:.8, up:.8, joy:.62, rest:.62, cash:.8, trust:.8};
const val = (x, s) => typeof x === 'function' ? x(s) : x;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

/* small seeded random, so a saved game carries on the same way */
function rnd(s) {
  s.seed = (s.seed + 0x6D2B79F5) | 0;
  let t = Math.imul(s.seed ^ (s.seed >>> 15), 1 | s.seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const pick = (s, a) => a[Math.floor(rnd(s) * a.length)];

function newGame(seed, seen) {
  return {v:1, seed: seed ?? (Math.random() * 1e9 | 0), day:0, u:12, m:60, d:62, b:85, debt:30, ceo:50,
    rel:{}, f:{}, k:{ai:0,chai:0,mum:0,data:0,samosa:0,chores:0}, cuts:[], log:[], done:[], queue:[], today:[], noise:[], notes:[],
    hist:[], shots:0, over:null, prev:null, lastSeen:seen || []};
}
const weekend = d => (d - 1) % 7 > 4;

const ALLEV = () => { if (!ALLEV.m) { ALLEV.m = {}; for (const e of [...Object.values(SPINE).flat(), ...POOL, ...LATER]) ALLEV.m[e.id] = e; } return ALLEV.m; };

/* move to the next morning and decide what lands on the phone */
function startDay(s) {
  s.prev = {u:s.u, m:s.m, d:s.d, b:s.b};
  s.day++;
  const D = s.day;
  if (D > 1) {
    s.m += T.burn + s.u * T.earn + (s.f.sub ? 0.3 : 0) + (s.f.stalls ? 0.6 : 0);
    s.u *= 1 - T.forget - Math.max(0, s.debt - 40) / 1100;
    s.d = Math.max(1, s.d - T.grumble - (s.debt > 65 ? .8 : 0) - (s.m < 12 ? 1 : 0));
    s.b = clamp(s.b + (weekend(D) ? T.weekend : T.night), 1, 100);
    s.debt = clamp(s.debt + T.rust + s.u / 160, 0, 100);
    s.ceo = clamp(s.ceo + (s.ceo < 50 ? .5 : -.7), 1, 100);
  }
  s.notes = [];
  for (const q of s.queue.filter(q => q.note && q.day <= D)) { apply(s, q.note, true); s.notes.push({who:q.note.who, text:q.note.text, fx:val(q.note.fx, s)}); }
  s.queue = s.queue.filter(q => !(q.note && q.day <= D));

  const today = [];
  for (const e of SPINE[D] || []) if (!e.if || e.if(s)) today.push(e.id);
  s.queue = s.queue.filter(q => !(q.ev && s.done.includes(q.ev)));
  const due = s.queue.filter(q => q.ev && q.day <= D);
  for (const q of due) if (today.length < 3) { today.push(q.ev); s.queue = s.queue.filter(x => x !== q); }
  if (!today.includes('brokecal') && s.cuts.length && D >= 19 && D <= 27 && today.length < 2 && !s.done.includes('brokecal') && rnd(s) < .35) today.push('brokecal');

  const want = D === 1 ? 1 : D === 30 || D === 29 ? 1 : weekend(D) ? 1 : D < 4 ? 2 : 2 + (D % 7 === 3 ? 1 : 0);
  let guard = 0;
  while (today.length < want && guard++ < 20) {
    const c = POOL.filter(e => !s.done.includes(e.id) && !today.includes(e.id) && D >= e.d[0] && D <= e.d[1] && (!!e.we === weekend(D)) && (!e.if || e.if(s))
      && !(e.app === 'micro' && today.some(i => ALLEV()[i].app === 'micro')));
    if (!c.length) break;
    const W = c.map(e => (e.w || 5) * (s.lastSeen.includes(e.id) ? .35 : 1) * (e.d[1] - D < 2 ? 1.6 : 1));
    let r = rnd(s) * W.reduce((a, b) => a + b, 0), i = 0;
    while ((r -= W[i]) > 0 && i < c.length - 1) i++;
    today.push(c[i].id);
  }
  today.sort((a, b) => (ALLEV()[a].night ? 1 : 0) - (ALLEV()[b].night ? 1 : 0));
  s.today = today;
  const n = NOISE.map((_, i) => i).filter(i => !s.noise.includes(i) && !(s.f.meeragone && NOISE[i][0] === 'meera') && !(D < 6 && NOISE[i][0] === 'tara'));
  s.buzz = [];
  for (let i = 0; i < (D === 1 ? 2 : 1 + (rnd(s) < .4 ? 1 : 0)) && n.length; i++) { const x = n.splice(Math.floor(rnd(s) * n.length), 1)[0]; s.noise.push(x); s.buzz.push(x); }
  s.hist.push({u:+s.u.toFixed(1), m:+s.m.toFixed(1), d:Math.round(s.d), b:Math.round(s.b)});
  check(s);
  return s;
}

/* apply one choice and return what the player should see */
function apply(s, c, quiet) {
  const fx = val(c.fx, s) || {}, out = {fx:{}, shot:null};
  const add = (key, v, lo, hi, name) => { const old = s[key]; s[key] = clamp(s[key] + v, lo, hi); out.fx[name || key] = s[key] - old; };
  for (const k in fx) {
    const v = val(fx[k], s); if (!v) continue;
    if (k === 'u') add('u', v > 0 ? v * T.up * (1 + Math.min(.4, s.u / 150)) : v * (1 + s.u / 70), 0, 999);
    else if (k === 'm') add('m', v > 0 ? v * T.cash : v, -50, 999);
    else if (k === 'd') add('d', v > 0 ? v * T.joy * (s.d > 80 ? .6 : 1) : v, 0, 100);
    else if (k === 'b') add('b', v > 0 ? v * T.rest : v, 0, 100);
    else if (k === 't') { s.debt = clamp(s.debt + v, 0, 100); }
    else if (k === 'c') { s.ceo = clamp(s.ceo + (v > 0 ? v * T.trust : v), 0, 100); out.ceo = v; }
  }
  for (const k in c.r || {}) s.rel[k] = (s.rel[k] || 0) + c.r[k];
  Object.assign(s.f, c.f || {});
  for (const k in c.k || {}) s.k[k] = (s.k[k] || 0) + c.k[k];
  for (const [ev, n] of c.later || []) if (s.day + n < 29) s.queue.push({day:s.day + n, ev});
  if (c.note) s.queue.push({day:s.day + c.note[0], note:{who:c.note[1], text:c.note[2], fx:c.note[3]}});
  if (c.cut) s.cuts.push({d:s.day, t:c.cut});
  if (c.shot) { s.shots++; out.shot = c.shot; }
  if (c.log && !quiet) s.log.push({d:s.day, t:c.log, w:Math.abs(fx.u && val(fx.u,s) || 0) + Math.abs(fx.d || 0) + (c.shot ? 4 : 0)});
  return out;
}

function choices(s, e) { return (e.c || []).filter(c => !c.if || c.if(s)); }

function finish(s, id) { s.done.push(id); if (id === 'otpback' || id === 'nologin') s.cuts = s.cuts.filter(c => !/1234|no login/.test(c.t)); s.today = s.today.filter(x => x !== id); check(s); }

/* sprint: what the team commits to ships two to four days later */
function sprint(s, e, ids) {
  const L = TICKETS[e.no], got = ids.map(i => L[i]), pts = got.reduce((a, t) => a + t.p, 0), over = pts - e.cap;
  let ship = got, slip = [];
  if (over > 0) {
    ship = []; let left = e.cap;
    for (const t of [...got].sort((a, b) => a.p - b.p)) if (t.p <= left) { ship.push(t); left -= t.p; } else slip.push(t);
  }
  const res = apply(s, {fx:{d: over > 0 ? -3 - over * 1.4 : pts < e.cap - 2 ? 5 : 3, b: over > 0 ? -over : 0, c: pts < e.cap - 2 ? -4 : over > 0 ? 4 : 1},
    log: over > 3 ? `Planned ${pts} points for a team that does ${e.cap}.` : null});
  ship.forEach((t, i) => s.queue.push({day: s.day + 2 + i % 3, note:{fx:t.fx, f:t.f, k:t.k, r:t.r, who:t.by, text:t.ship}}));
  if (slip.length) s.queue.push({day:s.day + 4, note:{fx:{d:-2}, who:'meera', text:`“${slip[0].t}” didn’t make it. I did say.`}});
  return {res, slip, pts, over};
}

/* calendar: accept up to three */
function calendar(s, e, yes) {
  const lines = [], tot = {};
  INVITES[e.set].forEach((v, i) => {
    const o = yes.includes(i) ? {fx:v.fx, r:v.r, k:v.k} : v.no, r = apply(s, o, true);
    for (const k in r.fx) tot[k] = (tot[k] || 0) + r.fx[k];
    if (yes.includes(i)) lines.push([v.by, v.ok]);
  });
  s.log.push({d:s.day, t: yes.length ? `Accepted ${yes.length} of 6 meetings on one morning. ${yes.length === 1 ? 'A hero.' : 'Attended with dignity.'}` : 'Declined six meetings in a row. Nobody died.', w: yes.length ? 1 : 9});
  return {res:{fx:tot}, lines};
}

/* the launch depends on what you prepared */
function heat(s, e) {
  let h = .5 + s.debt / 100;
  if (e.big) h += (s.f.bang ? .28 : 0) - (s.f.batches ? .18 : 0) - (s.f.prep ? .15 : 0) - (s.f.server ? .15 : 0) - (s.f.loadtest ? .15 : 0);
  return clamp(h, .35, 1.5);
}

/* ---------- the end ---------- */
function check(s) {
  if (s.over) return s.over;
  if (s.m <= 0) s.over = 'broke';
  else if (s.u < 1.5) s.over = 'nousers';
  else if (s.d <= 0) s.over = 'allquit';
  else if (s.b <= 0) s.over = 'burnout';
  else if (s.ceo <= 0) s.over = 'promoted';
  return s.over;
}
/* hb: the Handbook line under each ending, shown only on the public site. Every claim in it matches the book. */
const ENDINGS = {
  broke:{bad:1, t:'Paid in dhaniya', who:'nitin', x:'The money ran out. Nitin closed the office with a small ceremony. Everyone’s last salary came in fresh, green bunches. It was, to be fair, very fresh.', hint:'Run out of money.', hb:'Dhaniya doesn’t pay rent. My PM Handbook has a solved case on pricing and monetisation.'},
  nousers:{bad:1, t:'Only Kusum Aunty is left', who:'aunty', x:'Every user has left except one. She calls every morning at 8:10 with feedback. You now deliver to her personally. She says service has improved.', hint:'Lose almost every user.', hb:'One user left, and she has notes. My PM Handbook has a chapter on finding the real problem sooner.'},
  allquit:{bad:1, t:'You left the group', who:'sunny', x:'At 6:01 PM, everybody resigned with the same mail, different fonts. The group now has two members: you and Raghav. He’s typing…', hint:'Break the team’s spirit.', hb:'Raghav is still typing. My PM Handbook has a chapter on leading people who don’t report to you.'},
  burnout:{bad:1, t:'Phone switched off', who:'mummy', x:'Your battery hit zero, and so did you. Mummy came, took the phone, put it in the rice dabba, and gave you curd rice. You slept for two days. The company somehow survived.', hint:'Run your own battery to zero.', hb:'Leave the phone in the rice. My PM Handbook has a chapter on deciding what can wait.'},
  promoted:{bad:1, t:'Promoted to Strategic Initiatives', who:'raghav', x:'Raghav has “promoted” you to Head of Strategic Initiatives. You have a new desk. It’s in the corridor. It has no laptop, but it does have a plant.', hint:'Lose the CEO’s trust.', hb:'Now that you have a corridor and free time: my PM Handbook has a chapter on influence without authority.'},
  shankar:{t:'Chai & Dhaniya Pvt Ltd', who:'shankar', x:'Shankar Bhaiya’s 300 cousins now sell your dhaniya next to their chai. He bought 51% in cash, from a steel dabba. First order as chairman: meetings end when the chai does.', hint:'Someone downstairs has the best product sense in the building.', hb:'Shankar Bhaiya never needed a framework. For the rest of us, my PM Handbook has 100.'},
  aunty:{t:'Kusum Aunty takes over', who:'aunty', x:'The board asked who really understands the customer. She was already in the big chair. The app has bigger text, free mirchi and no survey page. Profit is up. Raghav raises his hand to speak.', hint:'Listen to your first user until the very end.', hb:'Kusum Aunty did her research by phone, at 8:10 AM. My PM Handbook has a chapter on a calmer way.'},
  chutney:{t:'The Great Chutney Merger', who:'tara', x:'Dhanno and Pudinaah are now one company. The press calls it a merger. You call it a chutney. The mixer grinder sits in reception, under glass.', hint:'Sleep with one eye on the pudina.', hb:'A mixer grinder is not a strategy. My PM Handbook has a chapter on writing a real one.'},
  aipivot:{t:'Dhanno.ai', who:'raghav', x:'You raised ₹400 crore. There is no dhaniya any more. There’s no app either. There’s a waitlist. The dhaniya was “version one thinking”. Kusum Aunty is on the waitlist, and she’s furious.', hint:'Say “AI” until it comes true.', hb:'Before the next pivot: my PM Handbook has 16 chapters on AI products that do more than a waitlist.'},
  unicorn:{t:'Unicorn (on paper)', who:'ashwin', x:'One lakh users and a valuation with too many zeros. You’re worth 11 crore, on paper. Your UPI balance is ₹340. Raghav is on a magazine, holding you by the shoulder. You’re cropped.', hint:'Grow very, very big.', hb:'Those crores are on paper. My PM Handbook has a chapter on numbers that mean something.'},
  profit:{t:'Quietly profitable', who:'nitin', x:'The company makes more than it spends. No magazine called. No panel invited you. Everyone goes home at 6. Nitin has bought a new stapler and written his name on it. This is the rarest ending in the country.', hint:'Money in the bank, calm team, clean code.', hb:'Nitin has already put his name on chapter 9 of my PM Handbook. It’s the one on metrics.'},
  teamwalk:{t:'The team left. With you.', who:'meera', x:'You all quit on the same day and met at the tea stall. Seven people, one laptop, zero logos. Meera has already named the group: “Dev Team (no Raghav) (final)”. You start on Monday. Late Monday.', hint:'A team that would follow you anywhere, and a CEO who wouldn’t.', hb:'New team, day one, no Raghav. My PM Handbook has PRD and roadmap templates to start with.'},
  otherjob:{t:'Rahul has left the chat', who:'hr', x:'You took the other offer. New company, new laptop, new 14 groups. On day one the CEO sends a voice note: “I just came back from a conference.” It is 47 seconds long.', hint:'Answer to the name Rahul.', hb:'Rahul could have used some practice. My PM Handbook has 5 full mock interviews.'},
  home:{t:'Home by 6:30', who:'mummy', x:'The board meeting went fine. Not amazing. Fine. You ate dinner at a table, with people, while it was hot. Your phone was in the other room. This is what winning looks like. Don’t tell WorkGram.', hint:'Finish with a full battery.', hb:'Go eat, it’s getting cold. My PM Handbook has 93 chapters, and all of them can wait till tomorrow.'},
  meme:{t:'You are a sticker now', who:'zoya', x:'Nobody remembers the numbers, but the snail, the “asdf” and that one reply are on every phone in the country. You’re a sticker pack. Your cousins send you to you.', hint:'Go viral more than once.', hb:'You went viral by accident. For the launches you plan, my PM Handbook has a chapter.'},
  survived:{t:'Meets expectations', who:'nisha', x:'You survived. Three stars, “meets expectations”, and a mug that says TEAM PLAYRE. The company is alive, the team is mostly smiling, and Raghav has an idea for the next 30 days.', hint:'Just survive. It’s harder than it sounds.', hb:'For the interview where you want to exceed expectations, my PM Handbook has 19 solved cases.'},
  legend:{t:'The PM they tell stories about', who:'raghav', x:'Users grew, the money lasted, the team stayed, and you still know what sunlight is. Raghav has nothing to add. He sent a voice note. It’s one second long. It just says “thanks”.', hint:'Do everything well. Everything.', hb:'You clearly don’t need it. But my PM Handbook has 100 practice prompts, in case Raghav has a question.'}
};
const ENDORDER = ['legend','unicorn','profit','teamwalk','home','shankar','aunty','chutney','meme','aipivot','otherjob','survived','promoted','allquit','burnout','nousers','broke'];

function ending(s) {
  if (s.over) return s.over;
  const f = s.f, viral = (f.asdf ? 1 : 0) + (f.snail ? 1 : 0) + (f.haanbhejdo ? 1 : 0) + (f.catfix ? 1 : 0);
  if (s.u >= 90 && s.m >= 45 && s.d >= 80 && s.b >= 50) return 'legend';
  if (f.offer && (s.d < 45 || s.b < 35 || s.ceo < 35)) return 'otherjob';
  if (viral >= 3) return 'meme';
  if (f.path === 'profit' && s.m >= 42 && s.d >= 60 && s.debt < 36) return 'profit';
  if (f.path === 'scale' && s.u >= 85) return 'unicorn';
  if (f.stalls && s.k.chai >= 4) return 'shankar';
  if (f.merge) return 'chutney';
  if (s.k.ai >= 4) return 'aipivot';
  if (f.auntyboss && (s.rel.aunty || 0) >= 7) return 'aunty';
  if (s.u >= 95) return 'unicorn';
  if (s.d >= 80 && s.ceo < 38) return 'teamwalk';
  if (s.m >= 48 && s.d >= 60 && s.debt < 34) return 'profit';
  if (s.b >= 72 && s.k.mum >= 3) return 'home';
  if (viral >= 2 && s.u >= 60) return 'meme';
  return 'survived';
}

/* closing performance review */
function review(s) {
  const id = ending(s), E = ENDINGS[id];
  const u = clamp(s.u / 90, 0, 1), m = clamp(s.m / 60, 0, 1), d = s.d / 100, b = s.b / 100;
  let stars = 1 + (u + m + d + b);
  if (E.bad) stars = Math.min(2.2, stars * .55);
  if (id === 'legend') stars = Math.max(4.8, stars);
  stars = Math.round(clamp(stars, 1, 5) * 10) / 10;
  const k = s.k, f = s.f, kinds = [
    [k.chai * 2.2, 'Chai-Driven PM'], [k.ai * 2.4, 'Chief “AI-Powered” Officer'], [k.data * 2.6, 'The One Who Checked the Axis'],
    [s.shots * 2.1, 'Most Screenshotted PM'], [s.cuts.length * 2.4, 'Jugaad Architect'], [k.mum * 2.3, 'Mummy-Approved PM'],
    [s.d > 80 ? 7.5 : 0, 'The PM People Stay For'], [s.debt < 15 ? 7 : 0, 'Friend of Engineers'], [s.b < 22 ? 7.2 : 0, 'Runs on 2% Battery'],
    [s.ceo > 90 ? 6.8 : 0, 'CEO Whisperer'], [s.u > 85 ? 7.4 : 0, 'Human Growth Hack'], [s.m > 75 ? 7.2 : 0, 'Nitin’s Favourite Person'], [k.samosa * 3, 'Samosa Product Manager'], [3.5, 'Certified Survivor']];
  const type = kinds.sort((a, b) => b[0] - a[0])[0][1];
  const good = [[u, 'Users came. Some even stayed.'], [m, 'Spent money like it was their own.'], [d, 'People smiled in meetings. Real ones.'], [b, 'Slept. Regularly. In a startup.'], [1 - s.debt / 100 - .1, 'Left the code cleaner than they found it.'], [s.ceo / 110, 'Can translate Raghav into English.']].sort((a, b) => b[0] - a[0]).slice(0, 2).map(x => x[1]);
  const bad = [[1 - u, 'Growth is “organic”, meaning slow.'], [1 - m, 'Nitin has asked for a private word.'], [1 - d, 'Team laughs only when you leave.'], [1 - b, 'Blinks twice when asked “how are you?”'], [s.debt / 100, 'The code has started making a sound.'], [1 - s.ceo / 100, 'Replies “why?” to the CEO.']].sort((a, b) => b[0] - a[0])[0][1];
  const L = s.log.slice().sort((a, b) => b.w - a.w), hi = [];
  for (const x of L) if (hi.length < 3 && !hi.some(h => Math.abs(h.d - x.d) < 4)) hi.push(x);
  hi.sort((a, b) => a.d - b.d);
  const peer = [];
  const R = n => s.rel[n] || 0;
  peer.push(f.meeragone ? (R('meera') >= 2 ? ['meera','I left, and I’d still take their call.'] : ['meera','No comment. I have a folder.']) : R('meera') >= 3 ? ['meera','I would merge their code without reading it.'] : R('meera') < 0 ? ['meera','I have screenshots.'] : ['meera','Fine. Which is my highest rating.']);
  peer.push(R('sunny') >= 2 ? ['sunny','best PM. (only PM. but best)'] : R('sunny') < 0 ? ['sunny','they know what they did'] : ['sunny','always replied 👍. never knew which 👍']);
  peer.push(R('aunty') >= 3 ? ['aunty','Good child. Too thin.'] : R('aunty') < 0 ? ['aunty','I remember everything.'] : ['aunty','8 out of 10. Don’t become proud.']);
  return {id, E, stars, type, good, bad, hi, peer, day:s.day};
}
if (typeof module !== 'undefined') Object.assign(globalThis, {newGame, startDay, apply, choices, finish, sprint, calendar, heat, ending, review, ENDINGS, ENDORDER, ALLEV, val, rnd, pick, weekend, clamp});

