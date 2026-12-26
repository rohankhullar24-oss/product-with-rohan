/* Survive as a PM: every picture is drawn here as SVG. */
const FACE = {
  raghav:{bg:'#ffc83d', skin:'#d99a6c', hair:'#1d1512', top:'#243b6b', style:'quiff', beard:'stubble', extra:'buds', shirt:'#f3f7ec', leaf:1},
  meera:{bg:'#7fb8d8', skin:'#a96b43', hair:'#17110f', top:'#3a3f55', style:'long', extra:'shawl', brow:'flat'},
  meera2:{bg:'#8fd0b5', skin:'#d09a6e', hair:'#5a2f22', top:'#5b3f7a', style:'pony', extra:'round', brow:'flat'},
  sunny:{bg:'#ff9b54', skin:'#c98a5b', hair:'#231815', top:'#e5383b', style:'messy', extra:'phones'},
  zoya:{bg:'#f6a6bd', skin:'#e2ab80', hair:'#2a1a2e', top:'#111111', style:'bob', extra:'round', streak:'#ff5d8f'},
  pintu:{bg:'#9ed36a', skin:'#b87a4b', hair:'#15100e', top:'#ffffff', style:'slick', extra:'shades', tie:'#e5383b', beard:'mous'},
  nisha:{bg:'#ffd6e2', skin:'#c88a5c', hair:'#3a2018', top:'#ff5d8f', style:'curly', extra:'flower'},
  nitin:{bg:'#cfd8c4', skin:'#c18356', hair:'#2b211d', top:'#dfe9f2', style:'side', extra:'pen', tie:'#0f3d2e', beard:'mous', glasses:1},
  golu:{bg:'#ffe08a', skin:'#cf9264', hair:'#1b1411', top:'#5cc1a4', style:'bowl', extra:'idcard', big:1},
  shankar:{bg:'#f28c38', skin:'#8f5936', hair:'#77706c', top:'#f7efdd', style:'short', extra:'gamcha', beard:'bigmous'},
  aunty:{bg:'#c9b3f0', skin:'#cb8f61', hair:'#8d8791', top:'#8a2f6b', style:'bun', extra:'twoglasses'},
  mummy:{bg:'#ffb4a2', skin:'#c88b5e', hair:'#2a1c18', top:'#1f8a4c', style:'bunmum', extra:'dupatta'},
  ashwin:{bg:'#b7c4cf', skin:'#dba275', hair:'#2b2320', top:'#8fa3b0', style:'side', extra:'vest'},
  tara:{bg:'#9fe3cf', skin:'#b97a4e', hair:'#16110f', top:'#0b8f77', style:'pony', extra:'mint'},
  hr:{bg:'#d5d9de', skin:'#aab2bb', hair:'#8b949e', top:'#7b8591', style:'none', extra:'q'},
  me:{bg:'#7ccf3f', skin:'#c98d60', hair:'#1b1411', top:'#0f3d2e', style:'messy', extra:'lanyard'},
  cat:{}, sys:{}
};
function hairBack(c) {
  const h = c.hair;
  if (c.style === 'long') return `<path d="M25 46c0-22 12-32 26-32s25 10 25 32v30H25z" fill="${h}"/>`;
  if (c.style === 'bob') return `<path d="M24 48c0-23 12-33 26-33s27 10 27 33c0 8-1 15-4 18H28c-3-4-4-11-4-18z" fill="${h}"/>`;
  if (c.style === 'curly') return `<g fill="${h}"><circle cx="29" cy="38" r="11"/><circle cx="71" cy="38" r="11"/><circle cx="26" cy="53" r="10"/><circle cx="74" cy="53" r="10"/><circle cx="29" cy="66" r="8"/><circle cx="71" cy="66" r="8"/><circle cx="50" cy="26" r="17"/></g>`;
  if (c.style === 'bun' || c.style === 'bunmum') return `<circle cx="50" cy="15" r="9.5" fill="${h}"/><path d="M27 45c0-19 10-27 23-27s23 8 23 27z" fill="${h}"/>`;
  if (c.style === 'pony') return `<path d="M66 24c18 2 20 26 12 42-3-10-6-20-14-26z" fill="${h}"/>`;
  return '';
}
function hairFront(c) {
  const h = c.hair, S = {
    quiff:'M29 42c-3-17 6-27 20-27 6-6 20-3 21 6 5 5 4 14 2 21-3-6-5-9-8-11-11 3-24 1-30 0-2 3-4 7-5 11z',
    messy:'M28 43c-5-12 0-24 9-25l-2-6 9 4 5-7 5 7 9-4-1 7c10 2 13 13 10 24-2-5-4-8-7-10l-4 4-4-6-6 5-6-5-5 5-4-3c-4 2-6 6-8 10z',
    slick:'M28 41c-2-17 8-25 22-25s25 8 22 25c-3-9-8-13-14-14-10 1-24 3-30 14z',
    side:'M28 42c-3-17 7-26 22-26s25 9 22 26c-2-7-5-10-8-12-9 0-20-2-26-6-4 5-8 10-10 18z',
    bowl:'M26 46c-3-20 8-31 24-31s27 11 24 31c-2-3-4-5-6-7-12 3-26 3-36 0-3 2-5 4-6 7z',
    short:'M29 40c-1-15 8-22 21-22s22 7 21 22c-3-7-6-9-10-10-7 1-16 1-22 0-4 1-7 3-10 10z',
    long:'M27 45c-1-18 9-27 23-27s24 9 23 27c-3-8-9-14-18-17-7 6-20 7-28 17z',
    bob:'M27 44c-1-18 9-26 23-26s24 8 23 26c-12 0-24-4-30-12-3 6-9 10-16 12z',
    curly:'M29 41c0-14 9-22 21-22s21 8 21 22c-5-2-8-7-10-10-6 5-22 5-24 1-2 4-4 8-8 9z',
    bun:'M28 43c-1-16 9-25 22-25s23 9 22 25c-4-9-12-15-22-15s-18 6-22 15z',
    bunmum:'M28 44c-1-17 9-26 22-26s23 9 22 26c-3-9-11-14-22-20-11 6-19 11-22 20z',
    pony:'M28 43c-1-17 9-26 22-26s23 9 22 26c-4-10-12-14-20-15-10 2-19 5-24 15z', none:''
  }[c.style];
  return `<path d="${S}" fill="${h}"/>` + (c.streak ? `<path d="M58 19c8 3 13 10 14 24-4 0-8-1-11-2 1-8 0-16-3-22z" fill="${c.streak}"/>` : '');
}
function face(id, mood = 'ok') {
  const c = FACE[id] || FACE.hr, ink = '#22140e';
  if (id === 'cat') return `<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="#ffc83d"/><path d="M22 100V44L18 16l20 14h24l20-14-4 28v56z" fill="#3a3a44"/><path d="M34 30l-9-6 2 13zM66 30l9-6-2 13z" fill="#ff9bb3"/><circle cx="38" cy="50" r="7" fill="#d9f26b"/><circle cx="62" cy="50" r="7" fill="#d9f26b"/><rect x="36.500" y="44" width="3" height="12" rx="1.500" fill="#111"/><rect x="60.500" y="44" width="3" height="12" rx="1.500" fill="#111"/><path d="M46 60h8l-4 5zM50 65c-2 5-7 5-9 2M50 65c2 5 7 5 9 2" fill="#ff9bb3" stroke="#111" stroke-width="1.500"/></svg>`;
  const eye = mood === 'happy' ? `<path d="M36 50q4-5 8 0M56 50q4-5 8 0" stroke="${ink}" stroke-width="2.600" fill="none" stroke-linecap="round"/>`
    : mood === 'sad' ? `<circle cx="40" cy="51" r="2.600" fill="${ink}"/><circle cx="60" cy="51" r="2.600" fill="${ink}"/><path d="M34 45l9-3M66 45l-9-3" stroke="${ink}" stroke-width="2.200" stroke-linecap="round"/>`
    : mood === 'panic' ? `<circle cx="40" cy="50" r="6" fill="#fff"/><circle cx="60" cy="50" r="6" fill="#fff"/><circle cx="40" cy="50" r="2" fill="${ink}"/><circle cx="60" cy="50" r="2" fill="${ink}"/><path d="M34 40q5-4 10-1M56 39q5-3 10 1" stroke="${ink}" stroke-width="2.200" fill="none" stroke-linecap="round"/>`
    : `<circle cx="40" cy="50" r="${c.big ? 3.8 : 2.9}" fill="${ink}"/><circle cx="60" cy="50" r="${c.big ? 3.8 : 2.9}" fill="${ink}"/><circle cx="41" cy="49" r="1" fill="#fff"/><circle cx="61" cy="49" r="1" fill="#fff"/>` + (c.brow === 'flat' ? `<path d="M34 43h11M55 43h11" stroke="${ink}" stroke-width="2.600" stroke-linecap="round"/>` : `<path d="M34 44q5-4 10-1M56 43q5-3 10 1" stroke="${ink}" stroke-width="2" fill="none" stroke-linecap="round"/>`);
  const mouth = mood === 'happy' ? `<path d="M41 62q9 12 18 0z" fill="#7a1f24"/><path d="M43 62.500h14l-1 2.500H44z" fill="#fff"/>` : mood === 'sad' ? `<path d="M43 67q7-6 14 0" stroke="${ink}" stroke-width="2.400" fill="none" stroke-linecap="round"/>` : mood === 'panic' ? `<ellipse cx="50" cy="66" rx="5" ry="6" fill="#7a1f24"/>` : `<path d="M43 64q7 ${c.brow === 'flat' ? 0 : 5} 14 0" stroke="${ink}" stroke-width="2.400" fill="none" stroke-linecap="round"/>`;
  const beard = c.beard === 'stubble' ? `<path d="M28 54c1 18 10 25 22 25s21-7 22-25c-4 6-8 5-12 5H40c-4 0-8 1-12-5z" fill="${c.hair}" opacity=".32"/>` : c.beard === 'mous' ? `<path d="M40 60q10-6 20 0-10 2.500-20 0z" fill="${c.hair}"/>` : c.beard === 'bigmous' ? `<path d="M36 62c3-6 10-6 14-3 4-3 11-3 14 3-5 2-10 2-14-1-4 3-9 3-14 1z" fill="${c.hair}"/>` : '';
  const X = {
    buds:'<rect x="24.500" y="50" width="4" height="9" rx="2" fill="#fff"/><rect x="71.500" y="50" width="4" height="9" rx="2" fill="#fff"/>',
    phones:'<path d="M25 50c0-34 50-34 50 0" stroke="#22303c" stroke-width="5" fill="none"/><rect x="19" y="45" width="10" height="17" rx="5" fill="#22303c"/><rect x="71" y="45" width="10" height="17" rx="5" fill="#22303c"/>',
    round:'<g fill="none" stroke="#ffc83d" stroke-width="2.200"><circle cx="40" cy="50" r="8"/><circle cx="60" cy="50" r="8"/><path d="M48 49h4"/></g>',
    shades:'<path d="M31 27h38l-2 8c-1 4-13 4-15 0l-2-3-2 3c-2 4-14 4-15 0z" fill="#111"/><path d="M35 29l6 0-3 5z" fill="#fff" opacity=".35"/>',
    flower:'<g transform="translate(73 33)"><g fill="#fff"><circle cx="0" cy="-5" r="4"/><circle cx="5" cy="-1" r="4"/><circle cx="3" cy="5" r="4"/><circle cx="-3" cy="5" r="4"/><circle cx="-5" cy="-1" r="4"/></g><circle r="3" fill="#ffc83d"/></g>',
    pen:'<rect x="69" y="84" width="3" height="12" rx="1" fill="#e5383b"/><rect x="73" y="84" width="3" height="12" rx="1" fill="#243b6b"/>',
    idcard:'<path d="M38 78l12 14 12-14" stroke="#e5383b" stroke-width="3" fill="none"/><rect x="43" y="89" width="14" height="12" rx="2" fill="#fff"/>',
    lanyard:'<path d="M38 78l12 15 12-15" stroke="#ffc83d" stroke-width="3" fill="none"/>',
    gamcha:'<path d="M24 86c6-9 16-10 26-4 10-6 20-5 26 4l-6 4c-6-5-13-5-20 1-7-6-14-6-20-1z" fill="#e5383b"/><path d="M30 84l5 6M40 82l4 6M60 82l-4 6M70 84l-5 6" stroke="#fff" stroke-width="1.600"/>',
    twoglasses:'<g fill="none" stroke="#6b2453" stroke-width="2.200"><circle cx="40" cy="50" r="8"/><circle cx="60" cy="50" r="8"/><path d="M48 49h4M36 27c4-5 24-5 28 0"/><circle cx="41" cy="28" r="5.500"/><circle cx="59" cy="28" r="5.500"/></g>',
    dupatta:'<path d="M22 100c-2-22 6-24 14-25l14 14 14-14c10 1 16 6 14 25h-10L50 93 32 100z" fill="#ffc83d"/>',
    vest:'<path d="M30 100l8-22 12 16 12-16 8 22z" fill="#2e4756"/>',
    shawl:'<path d="M18 100c0-18 14-24 24-23l8 12 10-12c10 0 22 6 22 23z" fill="#8a4b6b"/><path d="M26 92l8-10M74 92l-8-10" stroke="#c987a6" stroke-width="2"/>',
    mint:'<g transform="translate(64 86) rotate(20)"><path d="M0 0c6-10 14-8 16-2-6 6-12 6-16 2z" fill="#9fe3cf"/><path d="M0 0c-2-10 6-14 10-12 0 8-4 12-10 12z" fill="#d6fff2"/></g>',
    q:'<text x="50" y="63" text-anchor="middle" font-size="34" font-weight="700" fill="#fff" font-family="Baloo 2,sans-serif">?</text>'
  }[c.extra] || '';
  const body = `<path d="M14 104c0-20 16-27 36-27s36 7 36 27z" fill="${c.top}"/>` + (c.shirt ? `<path d="M38 78l12 20 12-20z" fill="${c.shirt}"/>` : '') + (c.leaf ? '<path d="M50 88c4-5 8-3 8 0-2 3-6 3-8 0z" fill="#1f8a4c"/>' : '') + (c.tie ? `<path d="M41 78l9 6 9-6-4 9H45z" fill="#fff"/><path d="M48 84h4l3 16h-10z" fill="${c.tie}"/>` : '');
  if (c.style === 'none') return `<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="${c.bg}"/>${body}<circle cx="50" cy="48" r="24" fill="${c.skin}"/>${X}</svg>`;
  const under = /shawl|dupatta|vest|gamcha/.test(c.extra);
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="${c.bg}"/>${hairBack(c)}${body}<rect x="42" y="66" width="16" height="16" rx="7" fill="${c.skin}"/><path d="M42 72q8 7 16 0v4q-8 7-16 0z" fill="#000" opacity=".14"/>${under ? X : ''}<circle cx="28" cy="51" r="4.500" fill="${c.skin}"/><circle cx="72" cy="51" r="4.500" fill="${c.skin}"/><path d="M28 46c0-17 9-25 22-25s22 8 22 25c0 18-9 30-22 30S28 64 28 46z" fill="${c.skin}"/><path d="M60 22c8 4 12 12 12 24 0 18-9 30-22 30 12-6 16-20 16-32 0-9-2-17-6-22z" fill="#000" opacity=".08"/>${beard}${hairFront(c)}${eye}<path d="M50 52l-2 6h4" stroke="#000" stroke-opacity=".28" stroke-width="1.800" fill="none" stroke-linecap="round"/>${mouth}${c.glasses ? '<g fill="none" stroke="#22303c" stroke-width="2.200"><rect x="32" y="44" width="15" height="12" rx="3"/><rect x="53" y="44" width="15" height="12" rx="3"/><path d="M47 48h6"/></g>' : ''}${under ? '' : X}</svg>`;
}

/* one coriander leaf: a fan of three lobes */
const LEAF = 'M0 0C-3-4-10-4-13-9c-4 0-6-6-2-8-2-5 4-8 7-5 1-6 8-7 9-2C2-29 9-28 10-22c4-2 9 2 6 6 4 3 1 8-3 7C10-4 3-4 0 0z';
/* the plant is the company: more users, more stems; an unhappy team makes it droop */
function plant(grow, health) {
  const n = 3 + Math.round(grow * 9), H = 95 + grow * 190, droop = (1 - health) * 55, A = [];
  const g = health > .55 ? ['#1f8a4c', '#2fa35a', '#54bd4b', '#7ccf3f'] : health > .3 ? ['#6f8f35', '#8ba63f', '#a5b84a', '#c0c455'] : ['#8a7a36', '#a58f40', '#bfa24a', '#cdb357'];
  for (let i = 0; i < n; i++) {
    const f = n === 1 ? 0 : i / (n - 1) * 2 - 1, h = H * (1 - Math.abs(f) * .38) * (i % 2 ? .86 : 1), x = f * (34 + grow * 74), dy = Math.abs(f) * droop + droop * .5;
    const tx = x + f * droop * .7, ty = -h + dy, mx = x * .28, my = -h * .62, c = g[i % 4], c2 = g[(i + 1) % 4];
    let s = `<path d="M${(f * 8).toFixed(1)} 0Q${mx.toFixed(1)} ${my.toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}" stroke="${g[0]}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    for (const [t, side, sc] of [[.52, -1, .95], [.68, 1, 1.05], [.84, -1, 1.1]]) {
      const u = 1 - t, px = u * u * f * 8 + 2 * u * t * mx + t * t * tx, py = 2 * u * t * my + t * t * ty;
      s += `<path d="${LEAF}" fill="${side > 0 ? c2 : c}" transform="translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${(side * (58 + droop * .8) + f * 16).toFixed(0)}) scale(${(sc * (.72 + grow * .32)).toFixed(2)})"/>`;
    }
    s += `<path d="${LEAF}" fill="${c}" transform="translate(${tx.toFixed(1)} ${ty.toFixed(1)}) rotate(${(f * (28 + droop)).toFixed(0)}) scale(${(1.15 + grow * .35).toFixed(2)})"/><path d="M0 -2L0 -17M0 -8L-6 -13M0 -8L6 -13" stroke="#fff" stroke-opacity=".28" stroke-width="1.400" fill="none" transform="translate(${tx.toFixed(1)} ${ty.toFixed(1)}) rotate(${(f * (28 + droop)).toFixed(0)}) scale(${(1.15 + grow * .35).toFixed(2)})"/>`;
    A.push([Math.abs(f), `<g class="stem" style="animation-delay:${(-i * .7).toFixed(1)}s">${s}</g>`]);
  }
  return A.sort((a, b) => b[0] - a[0]).map(a => a[1]).join('');
}
const SKY = {
  morn:['#ffe9a8','#ffc2a1','#f59a7c','#d8755f','#ffdf6b'], noon:['#8fd6e8','#d9f1e4','#a9cfc0','#6fa694','#fff3b0'],
  eve:['#ff9a62','#ffcf87','#c2607a','#7d3b63','#ffe08a'], night:['#101b3b','#2c3a6e','#22305c','#17224a','#f7f3d6'] };
/* the wallpaper: street, office, tea stall and the plant */
function scene(time, grow, health, opt = {}) {
  const [a, b, far, near, sun] = SKY[time], nt = time === 'night', lit = nt || time === 'eve', win = lit ? '#ffd873' : '#e8f4f2';
  const bl = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  let W = ''; for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) W += `<rect x="${30 + c * 27}" y="${366 + r * 32}" width="17" height="19" rx="2" fill="${(r * 5 + c * 3) % 7 < (nt ? 3 : 5) ? win : nt ? '#2b3c55' : '#9cc4bd'}"/>`;
  return `<svg class="scene" viewBox="0 0 400 860" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="sk${time}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".7" stop-color="${b}"/></linearGradient></defs>
<rect width="400" height="860" fill="url(#sk${time})"/><circle cx="${nt ? 318 : 300}" cy="${time === 'noon' ? 96 : nt ? 92 : 250}" r="${nt ? 26 : 38}" fill="${sun}"/>${nt ? `<circle cx="307" cy="84" r="23" fill="${a}"/><g fill="#fff">${[[40, 60], [90, 130], [150, 48], [230, 110], [370, 190], [60, 230], [200, 200], [260, 40]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="1.600"/>`).join('')}</g>` : ''}
<g fill="${far}">${bl(0, 470, 40, 200)}${bl(150, 430, 44, 240)}${bl(200, 480, 50, 200)}${bl(256, 410, 38, 260)}${bl(300, 460, 52, 200)}${bl(356, 440, 44, 230)}<rect x="272" y="380" width="4" height="34"/></g>
<rect x="16" y="340" width="122" height="300" rx="4" fill="${near}"/><rect x="16" y="340" width="122" height="300" rx="4" fill="#000" opacity=".12"/><rect x="104" y="340" width="34" height="300" fill="#000" opacity=".12"/>${W}
<rect x="24" y="312" width="106" height="32" rx="6" fill="#0f3d2e"/><text x="77" y="335" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="23" fill="#7ccf3f">Dhanno</text>
<rect y="636" width="400" height="230" fill="${nt ? '#16302b' : '#3f7a5a'}"/><rect y="636" width="400" height="16" fill="${nt ? '#204239' : '#5b9a72'}"/>
<g><rect x="22" y="596" width="112" height="60" fill="#7a4526"/><rect x="22" y="596" width="112" height="9" fill="#a5643a"/><rect x="26" y="548" width="5" height="52" fill="#5a3320"/><rect x="125" y="548" width="5" height="52" fill="#5a3320"/><path d="M12 552l12-26h108l12 26z" fill="#e5383b"/><path d="M36 526h18l-3 26H33zM72 526h16l3 26H69zM106 526h16l8 26h-20z" fill="#fff"/><g transform="translate(62 552) scale(.42)"><g>${face('shankar', 'happy').replace(/<svg[^>]*>|<\/svg>/g, '').replace(/<rect width="100" height="100"[^>]*>/, '')}</g></g><rect x="106" y="580" width="16" height="16" rx="3" fill="#c9d3d8"/><path d="M112 578c-4-6 4-8 0-14" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/><text x="78" y="630" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="700" font-size="17" fill="#ffc83d">CHAI ₹10</text></g>
<g transform="translate(${opt.x || 272} 640)"><ellipse cx="0" cy="34" rx="70" ry="9" fill="#000" opacity=".18"/><g transform="scale(${opt.s || 1})">${plant(grow, health)}</g><path d="M-44-8h88l-10 44h-68z" fill="#d96f3c"/><path d="M22-8h22l-10 44H16z" fill="#b4532a"/><rect x="-50" y="-16" width="100" height="14" rx="4" fill="#e98650"/></g></svg>`;
}
const IC = {
  users:'<path d="M8 11a4 4 0 100-8 4 4 0 000 8zm8.500 0a3.200 3.200 0 100-6.400M1.500 20c0-4 3-6.500 6.500-6.500s6.500 2.500 6.500 6.500M17 13.700c3 .3 5.500 2.600 5.500 6.300"/>', rupee:'<path d="M6 4h12M6 9h12M14.500 20L7 14h2.500c7 0 7-10 0-10"/>', team:'<path d="M12 20.500S3 15 3 8.800C3 5.500 5.500 3.500 8 3.500c1.800 0 3.200 1 4 2.500.8-1.500 2.200-2.500 4-2.500 2.500 0 5 2 5 5.300 0 6.200-9 11.700-9 11.700z"/>',
  cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 2.500V7M16 2.500V7"/>', chart:'<path d="M4 20V4M4 20h16M8 16v-4M12.500 16V8M17 16v-6"/>', people:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.500 3.500-7.500 8-7.500s8 3 8 7.500"/>', gear:'<circle cx="12" cy="12" r="3.500"/><path d="M12 2.500v3M12 18.500v3M2.500 12h3M18.500 12h3M5.300 5.300l2.100 2.100M16.600 16.600l2.100 2.100M18.700 5.300l-2.100 2.100M7.400 16.600l-2.100 2.100"/>',
  back:'<path d="M15 4l-8 8 8 8"/>', mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3M4 4l16 16"/>', cam:'<rect x="2.500" y="6" width="13" height="12" rx="3"/><path d="M15.500 11l6-3.500v9l-6-3.500"/>', hand:'<path d="M7 12V6a1.500 1.500 0 013 0V4a1.500 1.500 0 013 0v2a1.500 1.500 0 013 0v2a1.500 1.500 0 013 0v7c0 4-3 6.500-6.500 6.500S7 19 4 14c1-1.500 2-1.500 3 0"/>', leave:'<path d="M3 14c5-5 13-5 18 0l-2.500 3-4-1.500v-3h-5v3l-4 1.500z"/>', screen:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 14V8M9 10.500L12 7.500l3 3M8 21h8"/>',
  phone:'<path d="M6 3l3 5-2 2c1.500 3 4 5.500 7 7l2-2 5 3c0 2-2 4-4 4C10 21 3 14 3 7c0-2 1-4 3-4z"/>', x:'<path d="M5 5l14 14M19 5L5 19"/>', play:'<path d="M7 4l13 8-13 8z" fill="currentColor"/>', msg:'<path d="M4 5h16v11H9l-5 4z"/>', star:'<path d="M12 3l2.800 5.800 6.200.9-4.500 4.400 1 6.200L12 17.400l-5.500 2.900 1-6.200L3 9.700l6.200-.9z" fill="currentColor" stroke="none"/>', trash:'<path d="M4 6h16M9 6V3.500h6V6M6 6l1 15h10l1-15"/>', lock:'<rect x="5" y="11" width="14" height="10" rx="2.500"/><path d="M8 11V8a4 4 0 018 0v3"/>', cup:'<path d="M4 8h13v7a5 5 0 01-5 5H9a5 5 0 01-5-5zM17 10h2a2.500 2.500 0 010 5h-2"/>'
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg>`;

/* small charts for the dashboard scenes and the dashboard app */
function chart(kind, data) {
  const P = {spike:[8,9,8,10,9,11,10,34,71,96], flat:[40,41,40,41,41,40,41,41,40,41], up:[12,14,13,19,25,40,52,66,80,93], two:[60,64,70,74,80,83,88,92,96,99]};
  const line = (d, max = 100) => d.map((v, i) => `${i ? 'L' : 'M'}${(12 + i / Math.max(1, d.length - 1) * 296).toFixed(1)} ${(138 - v / max * 122).toFixed(1)}`).join('');
  if (kind === 'data') { const mx = Math.max(...data.v, 1) * 1.1, p = line(data.v, mx); return `<svg class="chart" viewBox="0 0 320 146" aria-hidden="true"><path d="${p}L308 138L12 138Z" fill="${data.c}" opacity=".18"/><path d="${p}" fill="none" stroke="${data.c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`; }
  const p = line(P[kind]);
  return `<svg class="chart" viewBox="0 0 320 150" aria-hidden="true"><path d="M12 138H308" stroke="#b9cdb0" stroke-width="2"/><path d="${p}L308 138L12 138Z" fill="${kind === 'up' ? '#e5383b' : '#1f8a4c'}" opacity=".16"/><path d="${p}" fill="none" stroke="${kind === 'up' ? '#e5383b' : '#1f8a4c'}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>${kind === 'flat' ? `<path d="${line([41,40,41,40,41,41,40,41,41,41])}" fill="none" stroke="#7ccf3f" stroke-width="4" stroke-linecap="round"/>` : ''}${kind === 'two' ? `<path d="${line([14,15,17,18,20,21,23,24,26,28])}" fill="none" stroke="#e5383b" stroke-width="4" stroke-linecap="round"/><text x="196" y="30" class="cl" text-anchor="end">Pintu</text><text x="196" y="106" class="cl">Meera</text>` : ''}</svg>`;
}
if (typeof module !== 'undefined') Object.assign(globalThis, {face, plant, scene, ic, chart, FACE});
