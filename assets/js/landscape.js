/* The Ely landscape: draws the scene on the landing page and the river in every page's footer.
   Each drawing returns strokes [class, path]. Ground and waterline are y = 0, up is negative.
   Classes: s = main line, f = faint line, o = main line that hides what is behind it,
   r = red, t = twigs (fades in rather than drawing)
   Each animated element costs the browser a layer, so things that move are grouped, and the
   intro's hundreds of separate strokes are swapped for a few merged ones once it has played. */
(() => {
  const river = document.getElementById('river'), scene = document.getElementById('scene');
  if (!river) return;

  const n = v => Math.round(v * 10) / 10;
  const L = (pts, close) => 'M' + pts.map(p => n(p[0]) + ',' + n(p[1])).join('L') + (close ? 'Z' : '');
  const box = (x0, y0, x1, y1) => L([[x0, y0], [x0, y1], [x1, y1], [x1, y0]], true);
  const rng = seed => () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

  // Round-headed (Norman) or pointed (Gothic) arch, open at the base
  const arch = (x, y, w, h, pointed) => {
    const top = y - h + w / 2;
    return pointed
      ? `M${n(x)},${n(y)}V${n(top)}Q${n(x)},${n(top - w * .55)} ${n(x + w / 2)},${n(top - w * .9)}Q${n(x + w)},${n(top - w * .55)} ${n(x + w)},${n(top)}V${n(y)}`
      : `M${n(x)},${n(y)}V${n(top)}A${n(w / 2)},${n(w / 2)} 0 0 1 ${n(x + w)},${n(top)}V${n(y)}`;
  };
  const arcade = (cls, x0, x1, y, count, h, pointed, fill = .6) => {
    const step = (x1 - x0) / count, w = step * fill;
    return Array.from({ length: count }, (_, i) => [cls, arch(x0 + step * i + (step - w) / 2, y, w, h, pointed)]);
  };
  const crenel = (x0, x1, y, count, h) => {
    const step = (x1 - x0) / (count * 2 - 1);
    let d = `M${n(x0)},${n(y)}`;
    for (let i = 0; i < count * 2 - 1; i++) d += `V${n(i % 2 ? y : y - h)}H${n(x0 + step * (i + 1))}`;
    return d + `V${n(y)}`;
  };
  const pinnacle = (x, y, w, h) => ['o', L([[x - w / 2, y], [x - w / 2, y - h * .4], [x, y - h], [x + w / 2, y - h * .4], [x + w / 2, y]])];

  /* Ely Cathedral from the park, traced from the November 2016 photo */
  function ely() {
    const a = [];
    // choir (east arm)
    a.push(['o', L([[512, 0], [512, -137], [752, -137], [760, -85], [760, 0]], true)]);
    a.push(['s', 'M512,-85H760']);
    for (let x = 530; x < 752; x += 14) a.push(['f', `M${x},-135L${x + 4},-87`]);
    a.push(...arcade('s', 520, 756, -50, 8, 28, true, .5), ...arcade('s', 520, 756, -8, 8, 34, true, .55));
    a.push(['f', 'M512,-44H760']);
    for (let i = 0; i <= 8; i++) a.push(pinnacle(520 + i * 29.5, -72, 7, 46), ['s', `M${n(520 + i * 29.5)},-72V0`]);
    // nave
    a.push(['o', L([[146, 0], [146, -115], [374, -115], [374, 0]], true)]);
    a.push(['s', 'M146,-77H374'], ['s', 'M146,-44H374']);
    for (let x = 160; x < 372; x += 13) a.push(['f', `M${x},-114V-78`]);
    a.push(...arcade('s', 154, 370, -48, 12, 21), ...arcade('s', 154, 370, -4, 12, 28));
    // octagon
    a.push(['o', L([[370, 0], [370, -138], [408, -146], [476, -146], [514, -138], [514, 0]], true)]);
    a.push(['s', 'M408,-146V0'], ['s', 'M476,-146V0'], ['f', 'M370,-122L408,-128H476L514,-122']);
    a.push(['s', arch(420, -72, 44, 46, true)], ['f', arch(427, -72, 14, 34, true)], ['f', arch(443, -72, 14, 34, true)]);
    a.push(...arcade('f', 412, 472, -40, 4, 26, true), ...arcade('f', 374, 405, -62, 2, 34, true), ...arcade('f', 479, 510, -62, 2, 34, true), ...arcade('f', 412, 472, -6, 4, 26, true));
    a.push(pinnacle(373, -136, 9, 40), pinnacle(390, -142, 7, 32), pinnacle(494, -142, 7, 32), pinnacle(511, -136, 9, 40));
    // lantern
    a.push(['o', L([[414, -146], [424, -168], [424, -216], [460, -216], [460, -168], [470, -146]], true)]);
    a.push(['o', L([[418, -150], [418, -212], [432, -217], [452, -217], [466, -212], [466, -150]], true)]);
    a.push(['s', 'M432,-217V-150'], ['s', 'M452,-217V-150'], ['s', arch(436, -160, 12, 48, true)], ['f', arch(421, -158, 8, 44, true)], ['f', arch(455, -158, 8, 44, true)]);
    a.push(['f', 'M418,-182L432,-184H452L466,-182']);
    a.push(pinnacle(408, -144, 9, 46), pinnacle(476, -144, 9, 46));
    for (const x of [418, 432, 452, 466]) a.push(pinnacle(x, -210, 6, 30));
    // south-west transept and its turret
    a.push(['o', box(30, 0, 60, -96)], ['s', crenel(30, 60, -96, 4, 5)], ...arcade('s', 33, 58, -62, 2, 24), ...arcade('f', 33, 58, -34, 3, 20), ...arcade('f', 33, 58, -6, 3, 22));
    a.push(['o', box(0, 0, 33, -134)], ['s', crenel(-1, 34, -134, 5, 6)], ['f', 'M11,-134V0'], ['f', 'M22,-134V0']);
    for (const y of [-112, -84, -58, -30]) a.push(['f', `M0,${y}H33`]);
    a.push(['s', arch(13, -90, 7, 17)], ['s', arch(13, -36, 7, 17)], ['f', arch(13, -62, 7, 17)]);
    // west tower
    a.push(['o', box(53, 0, 150, -162)]);
    for (const y of [-140, -112, -82, -50]) a.push(['f', `M53,${y}H150`]);
    a.push(['s', 'M68,-162V0'], ['s', 'M135,-162V0']);
    a.push(...arcade('s', 70, 133, -116, 3, 20), ...arcade('s', 70, 133, -86, 3, 23), ...arcade('f', 70, 133, -56, 6, 22), ...arcade('s', 70, 133, -10, 3, 36), ...arcade('f', 70, 133, -142, 7, 16));
    a.push(['s', crenel(53, 150, -162, 9, 5)]);
    a.push(['o', L([[60, -166], [60, -236], [143, -236], [143, -166]])], ['s', crenel(73, 130, -236, 6, 6)]);
    a.push(['s', arch(91, -186, 20, 38, true)], ['f', 'M101,-186V-222'], ['f', 'M73,-178H130'], ['f', 'M80,-236V-166'], ['f', 'M122,-236V-166']);
    for (const x of [58, 130]) a.push(['o', box(x, -166, x + 15, -254)], ['s', crenel(x - 1, x + 16, -254, 3, 5)], ['f', `M${x},-236H${x + 15}`], ['f', `M${x},-206H${x + 15}`], ['f', `M${x + 7.5},-254V-166`]);
    a.push(['s', 'M101,-242V-278']);
    return a;
  }

  // ---- the calendar (home page only) ----
  /* Follows the visitor's own date. To preview another day, add it to the address: /?date=11-05 */
  const today = (() => {
    const q = /(\d\d?)-(\d\d?)$/.exec(new URLSearchParams(location.search).get('date') || ''), d = new Date();
    const m = q ? +q[1] : d.getMonth() + 1, day = q ? +q[2] : d.getDate(), on = m * 100 + day;
    const season = ['winter', 'spring', 'summer', 'autumn'][Math.floor(m % 12 / 3)], through = ((m % 3) * 30.5 + day) / 92;
    return {
      season,
      leaves: { winter: 0, spring: .12 + .88 * through, summer: 1, autumn: 1 - .88 * through }[season],   // how much of the leaf is out
      christmas: on >= 1221 && on <= 1227,
      fireworks: on === 1105 || on >= 1228 || on <= 103
    };
  })();

  const leaf = (x, y, ang, l) => {
    const ex = x + Math.cos(ang) * l, ey = y + Math.sin(ang) * l, mx = (x + ex) / 2, my = (y + ey) / 2, px = -Math.sin(ang) * l * .42, py = Math.cos(ang) * l * .42;
    return `M${n(x)},${n(y)}Q${n(mx + px)},${n(my + py)} ${n(ex)},${n(ey)}Q${n(mx - px)},${n(my - py)} ${n(x)},${n(y)}Z`;
  };

  /* Tree, in leaf according to the season. split divides the trunk like the riverside willow. */
  function tree(seed, size, split) {
    const r = rng(seed), a = [], twigs = [], tips = [];
    const grow = (x, y, ang, len, depth) => {
      const bend = (r() - .5) * .5, mx = x + Math.cos(ang + bend) * len * .5, my = y + Math.sin(ang + bend) * len * .5;
      const ex = x + Math.cos(ang) * len, ey = y + Math.sin(ang) * len;
      const d = `M${n(x)},${n(y)}Q${n(mx)},${n(my)} ${n(ex)},${n(ey)}`;
      if (depth > 4) { twigs.push(d); tips.push([ex, ey, ang]); } else a.push([depth > 2 ? 'f' : 's', d]);
      if (depth > 5) return;
      const kids = depth < 2 ? 3 : 2 + (r() > .6 ? 1 : 0);
      for (let i = 0; i < kids; i++) {
        const spread = (i - (kids - 1) / 2) * (depth < 2 ? .5 : .66) + (r() - .5) * .5;
        let na = ang + spread; na += (-Math.PI / 2 - na) * .16;
        grow(ex, ey, na, len * (.6 + r() * .26), depth + 1);
      }
    };
    if (split) { grow(-3, 0, -2.05, size * .34, 0); grow(4, 0, -1.12, size * .3, 0); }
    else grow(0, 0, -1.55, size * .26, 0);
    a.push(['t', twigs.join('')]);
    a.tips = tips;
    if (today.leaves) {
      // several batches, so that in spring they open one after another
      const batches = Array.from({ length: 6 }, () => ''), l = Math.min(9, 3.5 + size * .02) * (today.season === 'spring' ? .55 + .45 * today.leaves : 1);
      tips.forEach(([x, y, ang], i) => { if (r() < today.leaves) batches[i % 6] += leaf(x, y, ang + (r() - .5) * 1.8, l * (.75 + r() * .5)); });
      batches.forEach((d, i) => { if (d) a.push([`leaf ${today.season}${i % 3 ? '' : ' alt'}`, d, today.season === 'spring' ? 1 + i * .5 : .4]); });
    }
    return a;
  }

  /* Christmas tree: o tiers, garlands, red baubles and a star */
  function fir(h) {
    const a = [['o', box(-h * .035, 0, h * .035, -h * .12)]], tiers = 5, baubles = [];
    for (let i = 0; i < tiers; i++) {
      const y = -h * (.1 + i * .165), w = h * (.31 - i * .05), top = Math.max(-h * .96, y - h * .3), pts = [[0, top], [-w, y]];
      for (let j = 1; j < 6; j++) pts.push([-w + w * 2 * j / 6, y + (j % 2 ? -h * .03 : h * .008)]);
      pts.push([w, y]);
      a.push(['o', L(pts, true)], ['f', `M${n(-w * .72)},${n(y - h * .055)}Q0,${n(y - h * .01)} ${n(w * .55)},${n(y - h * .1)}`]);
      for (const f of i % 2 ? [-.42, .4] : [-.66, 0, .62]) baubles.push([w * f, y - h * .045]);
    }
    const R = h * .018;
    for (const [x, y] of baubles) a.push(['bauble', `M${n(x - R)},${n(y)}a${n(R)},${n(R)} 0 1 0 ${n(R * 2)},0a${n(R)},${n(R)} 0 1 0 ${n(-R * 2)},0Z`]);
    a.push(['bauble', L(Array.from({ length: 10 }, (_, i) => { const k = h * (i % 2 ? .02 : .052), t = -Math.PI / 2 + i * Math.PI / 5; return [Math.cos(t) * k, -h * .985 + Math.sin(t) * k]; }), true)]);
    return a;
  }

  /* Telegraph poles receding along a drove */
  function poles(count, step, h) {
    const a = []; let x = 0, k = 1, prev;
    for (let i = 0; i < count; i++) {
      const H = h * k, tops = [[x - 13 * k, -H + 7 * k], [x + 13 * k, -H + 7 * k], [x - 9 * k, -H + 17 * k], [x + 9 * k, -H + 17 * k]];
      a.push(['s', `M${n(x)},0V${n(-H)}`], ['s', `M${n(x - 14 * k)},${n(-H + 8 * k)}H${n(x + 14 * k)}`], ['s', `M${n(x - 10 * k)},${n(-H + 18 * k)}H${n(x + 10 * k)}`]);
      if (prev) tops.forEach((t, j) => a.push(['f', `M${n(prev[j][0])},${n(prev[j][1])}Q${n((t[0] + prev[j][0]) / 2)},${n(Math.max(t[1], prev[j][1]) + 12 * k)} ${n(t[0])},${n(t[1])}`]));
      prev = tops; x += step * k; k *= .8;
    }
    return a;
  }

  function reeds(seed, count, width, h, heads = true) {
    const r = rng(seed), a = [];
    for (let i = 0; i < count; i++) {
      const x = (r() - .5) * width, k = h * (.45 + r() * .55), l = (r() - .35) * k * .5;
      a.push([r() > .5 ? 's' : 'f', `M${n(x)},0Q${n(x + l * .1)},${n(-k * .65)} ${n(x + l)},${n(-k)}`]);
      if (heads && i % 6 === 0) { const hx = x + l * .35; a.push(['s', `M${n(x)},0Q${n(x)},${n(-k * .7)} ${n(hx)},${n(-k * 1.16)}`], ['o', `M${n(hx - 3)},${n(-k * 1.16)}v-20a3,3 0 0 1 6,0v20a3,3 0 0 1 -6,0Zm3,-23v-12`]); }
    }
    return a;
  }
  /* Mute swan, swimming right */
  function swan() {
    return [
      ['o', 'M-42,-5C-46,-14 -56,-20 -64,-27C-48,-33 -26,-37 -8,-32C4,-29 13,-25 19,-21C29,-27 30,-36 25,-45C17,-58 20,-73 33,-73C40,-73 44,-69 46,-65L57,-57L45,-58C41,-59 38,-62 34,-61C29,-59 31,-53 35,-46C44,-30 44,-10 31,-2C12,4 -26,4 -42,-5Z'],
      ['s', 'M-50,-24C-38,-10 -12,-5 8,-15'], ['f', 'M-38,-26C-26,-17 -8,-15 5,-21'],
      ['r', 'M45,-64L57,-57L45,-59']
    ];
  }
  function geese() {
    const a = [];
    [[0, 0], [-24, -11], [-26, 13], [-49, -21], [-51, 25], [-75, -30], [-101, -40]].forEach(([x, y], i) =>
      a.push(['s', `M${x - 9},${y - (i % 2 ? 6 : 3)}Q${x - 4},${y - 5} ${x},${y}Q${x + 4},${y - 6} ${x + 10},${y - (i % 2 ? 7 : 4)}M${x},${y}h6`]));
    return a;
  }
  function sun(r) {
    const a = [['r', `M${-r},0A${r},${r} 0 0 1 ${r},0`]];
    for (let y = -r + 8, i = 0; y < 0; y += 6 + i * .5, i++) { const w = Math.sqrt(r * r - y * y); a.push(['r', `M${n(-w)},${n(y)}H${n(w)}`]); }
    return a;
  }

  // ---- output ----
  const startX = d => +/^M(-?[\d.]+)/.exec(d)[1];
  /* draw: strokes animate in, delayed by their x position. Otherwise strokes are merged where possible. */
  function place(strokes, x, y, s = 1, { draw = true, flip = 1, cls = '', from = 0, speed = 900, inner = '' } = {}) {
    let out = '';
    if (draw) for (const [c, d, wait = 0] of strokes) {
      const wx = x + flip * s * startX(d), t = Math.max(0, (wx - from) / speed) + wait;
      out += `<path class="${c}" pathLength="1" style="--t:${t.toFixed(2)}s" d="${d}"/>`;
    } else {
      let last = '', buf = '';
      const flush = () => { if (buf) out += `<path class="${last}" d="${buf}"/>`; buf = ''; };
      for (const [c, d] of strokes) { if (c !== last || c === 'o') flush(); last = c; buf += d; }
      flush();
    }
    return `<g class="${cls}" transform="translate(${n(x)} ${n(y)}) scale(${n(s * flip * 100) / 100} ${s})" style="stroke-width:calc(var(--w, 1.5px) / ${s})">${out}${inner}</g>`;
  }
  // Six groups that sway together, keeping only the ripples in view
  function ripples(x0, W) {
    const r = rng(9), groups = Array(6).fill('');
    for (let i = 0; i < 110; i++) {
      const k = Math.pow(r(), 1.4), y = 14 + 191 * k, w = 30 + 150 * k * (.4 + r()), x = -1700 + 4700 * r();
      if (x + w > x0 - 20 && x < x0 + W + 20) groups[i % 6] += `M${n(x)},${n(y)}h${n(w)}`;
    }
    return groups.map((d, i) => `<path class="ripple" style="--d:${-i * 1.5}s" d="${d}"/>`).join('');
  }

  // ---- layout ----
  const WATER = 212;   // just deep enough for the cathedral's reflection
  const root = document.documentElement, water = river.querySelector('svg'), horizon = river.querySelector('.line');
  const store = { get: k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} } };
  // Swans keep time from the first page of the visit, so they carry on swimming from page to page
  const began = +store.get('river') || Date.now(); store.set('river', began);

  const FROM = -900;
  const TREES = [[tree(4242, 270, true), -290], [tree(5, 250), 1120], [tree(31, 96), 300], [tree(12, 80), 910], [tree(77, 190), 1420]];
  if (today.christmas) TREES[2] = [fir(196), 338];
  const land = draw => { const q = { from: FROM, draw }; return [
    place(poles(9, 190, 120), -1250, 0, 1, q),
    ...TREES.slice(0, 2).map(([t, x]) => place(t, x, 0, 1, q)),
    place(ely(), 0, 0, 1.3, q),
    ...TREES.slice(2).map(([t, x]) => place(t, x, 0, 1, q)),
    place(poles(6, 260, 100), 1700, 0, 1, q)
  ].join(''); };

  // settled: the intro has played, or is skipped, so strokes are merged and still
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let settled = !scene || calm;
  const sunrise = draw => today.season === 'summer' ? place(sun(236), 338, 0, 1, { from: FROM, draw }) : '';
  if (scene) scene.innerHTML = `<g class="draw" id="sun">${sunrise(!settled)}</g>
    <g class="geese">${place(geese(), 0, -430, 1, { draw: false })}</g><g class="draw" id="land">${land(!settled)}</g><g class="late" id="weather"></g>`;

  // The landing page's water also carries the reflection, cut into bands that sway
  function reflection() {
    let clips = '', bands = '', y = 0;
    for (let i = 0; i < 9; i++) {
      const h = 10 + i * 4.5;
      clips += `<clipPath id="b${i}"><rect x="-3000" y="${y}" width="7000" height="${h - 2 - i * .5}"/></clipPath>`;
      bands += `<g class="band" style="--a:${(1 + i * .9).toFixed(1)}px;--d:${-i * 1.1}s"><g clip-path="url(#b${i})"><use href="#mirror"/></g></g>`;
      y += h;
    }
    const glints = (today.season === 'summer' ? [0, 1, 2, 3, 4, 5] : []).map(i => `<path class="ripple" style="stroke:var(--red);stroke-width:2;--d:${-i * 1.3}s" d="M${254 + i * 11},${20 + i * i * 2.2 + i * 13}h${168 - i * 22}"/>`).join('');
    return `<defs>${clips}<g id="mirror" transform="scale(1 -.62)">${land(false)}</g></defs><g opacity=".34">${bands}</g>${glints}`;
  }
  water.innerHTML = `<g class="late">${scene ? reflection() : ''}<g id="ripples"></g><g id="swans"></g></g><g class="draw" id="bank"></g>`;
  const ripple = document.getElementById('ripples'), swans = document.getElementById('swans'), bank = document.getElementById('bank');

  function flock(narrow, x0, W) {
    // [start across the screen, depth, size, direction]: a pair together and one coming the other way
    const birds = narrow ? [[.62, 74, 1, 1], [.4, 100, 1.1, 1]] : [[.665, 62, .8, 1], [.575, 92, .95, 1], [.17, 78, .85, -1]];
    const a = x0 - 120, b = x0 + W + 120, span = b - a, time = span / 11, since = (Date.now() - began) / 1000;
    return birds.map(([f, y, k, dir]) => {
      const x = x0 + W * f, done = (dir > 0 ? x - a : b - x) / span;
      const one = place(swan(), 0, 0, k, { draw: false, flip: dir });
      const wake = [[-70, 6, 58], [-104, 13, 74]].map(([u, v, l]) => `<path class="f" d="M${(dir > 0 ? u : -u - l) * k},${v * k}h${l * k}"/>`).join('');
      return `<g transform="translate(0 ${y})"><g class="swan" style="--x:${x}px;--from:${dir > 0 ? a : b}px;--to:${dir > 0 ? b : a}px;--swim:${time}s;--at:${-(done * time + since)}s"><g transform="scale(1 -.5)" opacity=".3">${one}</g>${wake}${one}</g></g>`;
    }).join('');
  }
  function reedbank(narrow, x0, W) {
    const base = WATER + 6, q = { from: FROM, draw: !settled };
    const clumps = narrow ? [[.1, 8, 34, 200, 128], [.52, 63, 14, 120, 84], [.95, 21, 30, 190, 120]]
      : [[.06, 63, 26, 230, 104], [.27, 14, 14, 130, 80], [.45, 8, 44, 270, 150], [.68, 90, 16, 150, 88], [.96, 21, 36, 230, 136]];
    return place(reeds(55, Math.round(W / 8), W * 1.04, 58, false), x0 + W * .5, base, 1, q)
      + clumps.map(([f, seed, count, wide, tall]) => place(reeds(seed, count, wide, tall), x0 + W * f, base, 1.1, q)).join('');
  }

  // ---- weather and celebrations ----
  /* Four sheets of snow, each one element falling at its own speed. A sheet is two screens tall
     and repeats, so it loops without a seam. */
  function snow(narrow, x0, W, H) {
    const r = rng(2412), k = narrow ? 1.5 : 1, count = Math.min(130, W * H / 13300);
    return [[2, .42, 54], [3.6, .28, 60], [5.2, .18, 68], [7.6, .12, 78]].map(([size, share, speed], i) => {
      let d = '';
      for (let f = 0; f < count * share; f++) {
        const x = x0 + W * r(), y = H * r(), turn = r();
        for (const v of [y, y + H]) {
          if (!i) { d += `M${n(x)},${n(v)}h.1`; continue; }
          for (let j = 0; j < 3; j++) {
            const a = (j + turn) * Math.PI / 3, l = size * k, c = Math.cos(a) * l, s = Math.sin(a) * l;
            d += L([[x - c, v - s], [x + c, v + s]]);
            if (i > 1) for (const e of [-1, 1]) for (const t of [-.6, .6]) d += L([[x + c * .5 * e, v + s * .5 * e], [x + (c * .5 + Math.cos(a + t) * l * .4) * e, v + (s * .5 + Math.sin(a + t) * l * .4) * e]]);
          }
        }
      }
      return `<div class="sway" style="--a:${8 + i * 4}px;--d:${-i * 1.7}s"><svg class="sheet" style="--fall:${n(H / speed)}s" viewBox="${n(x0)} 0 ${n(W)} ${n(H * 2)}" preserveAspectRatio="none"><path class="flake" style="stroke-width:${(i ? 1.1 : 3) * k}" d="${d}"/></svg></div>`;
    }).join('');
  }
  function leafFall(narrow, x0, W) {
    const r = rng(1031); let out = '';
    TREES.forEach(([t, x]) => {
      const size = Math.max(...t.tips.map(p => -p[1]));
      for (let i = 0; i < Math.round(size / (narrow ? 11 : 17)); i++) {
        const [tx, ty] = t.tips[Math.floor(r() * t.tips.length)], fall = 5 + -ty / 26 + r() * 4, y = ty * r(), a = 10 + r() * 18, wait = r() * fall, alt = r() > .4 ? '' : ' alt';
        if (x + tx < x0 - 40 || x + tx > x0 + W + 40) continue;
        out += `<path class="leaf autumn${alt} falling" style="--x:${n(x + tx)}px;--y:${n(y)}px;--top:${n(ty)}px;--a:${n(a)}px;--fall:${n(fall)}s;--at:${n(-wait)}s" d="${leaf(-4, 0, 0, narrow ? 10 : 8.5)}"/>`;
      }
    });
    return out;
  }
  function fireworks(narrow, x0, W, H) {
    // in the open sky: right of the name on wide screens, below the words on phones
    const r = rng(511), spots = narrow ? [[.24, .42], [.72, .45], [.48, .36], [.85, .37]] : [[.62, .78], [.86, .7], [.74, .58], [.94, .84], [.55, .62]];
    return spots.map(([fx, fy], i) => {
      const x = x0 + W * fx, y = -Math.max(410, H * fy), R = (narrow ? 95 : 85) + r() * 40, rays = 18, at = i * 1.7;
      let a = '', b = '';
      for (let j = 0; j < rays; j++) {
        const t = j / rays * Math.PI * 2, q = R * (j % 2 ? .68 : 1), c = Math.cos(t) * q, s = Math.sin(t) * q;
        const d = `M${n(c * .3)},${n(s * .3 + R * .03)}Q${n(c * .7)},${n(s * .7)} ${n(c)},${n(s + R * .16)}`;
        if (j % 2) b += d; else a += d;
      }
      return `<g transform="translate(${n(x)} ${n(y)})" style="--at:${n(at)}s"><path class="rocket" style="--from:${n((r() - .5) * 60)}px,${n(-y)}px" d="M0,0v44"/><path class="ray ${i % 2 ? 's' : 'r'}" d="${a}"/><path class="ray ${i % 2 ? 'r' : 's'}" d="${b}"/></g>`;
    }).join('');
  }
  const sky = document.getElementById('sky'), weather = document.getElementById('weather'), snowfall = document.getElementById('snow');
  if (scene) {
    const extras = [today.season === 'summer' && 'the summer sun', today.season === 'autumn' && 'falling leaves', today.season === 'winter' && 'falling snow', today.christmas && 'a Christmas tree', today.fireworks && 'fireworks'].filter(Boolean);
    if (extras.length) scene.setAttribute('aria-label', scene.getAttribute('aria-label') + ', with ' + extras.join(' and '));
  }

  let drawn, sized;
  function frame() {
    const w = root.clientWidth, h = Math.max(600, window.innerHeight), narrow = w / h < 1;
    // phones crop in on the tower and octagon; wider windows show the whole cathedral
    const s = narrow ? w / Math.min(1050, Math.max(700, 500 + w * .45)) : Math.min(h / 960, w / 1700);
    const W = w / s, x0 = narrow ? -24 : 1000 - W * .975, thick = Math.max(3, 3 * s);
    river.style.height = WATER * s + 'px';
    water.setAttribute('viewBox', `${x0} 0 ${W} ${WATER}`);
    horizon.style.height = thick + 'px'; horizon.style.top = -thick / 2 + 'px';
    if (scene) {
      const H = scene.parentNode.clientHeight / s; for (const el of [sky, scene]) el.setAttribute('viewBox', `${x0} ${-H} ${W} ${H}`);
      if (sized !== W + ' ' + H) {
        sized = W + ' ' + H;
        sky.innerHTML = today.fireworks ? fireworks(narrow, x0, W, H) : '';
        if (today.season === 'winter') snowfall.innerHTML = snow(narrow, x0, W, H);
        if (today.season === 'autumn') weather.innerHTML = leafFall(narrow, x0, W);
      }
    }
    if (drawn === W) return;
    drawn = W; ripple.innerHTML = ripples(x0, W); swans.innerHTML = flock(narrow, x0, W); bank.innerHTML = reedbank(narrow, x0, W);
  }
  let queued;
  addEventListener('resize', () => { cancelAnimationFrame(queued); queued = requestAnimationFrame(frame); }); frame();
  if (scene && document.fonts) document.fonts.ready.then(frame);

  function settle() {
    if (settled) return;
    settled = true;
    document.getElementById('sun').innerHTML = sunrise(false); document.getElementById('land').innerHTML = land(false);
    drawn = 0; frame();
    root.classList.add('settled');
  }
  if (!settled) {
    addEventListener('pagereveal', e => { if (e.viewTransition) settle(); });   // arriving from another page skips the intro
    setTimeout(settle, today.season === 'spring' ? 8500 : 5500);
  }
  // Nothing needs to move while the river is off screen
  if (!scene && 'IntersectionObserver' in window) new IntersectionObserver(([e]) => river.classList.toggle('paused', !e.isIntersecting)).observe(river);

  const button = river.querySelector('.pause');
  const pause = on => { root.classList.toggle('paused', on); button.textContent = on ? 'Resume motion' : 'Pause motion'; store.set('paused', on ? '1' : ''); };
  pause(!!store.get('paused'));
  button.addEventListener('click', () => pause(!root.classList.contains('paused')));
})();
