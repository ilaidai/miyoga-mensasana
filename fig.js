// Motor de la figura: esqueleto 2D articulado sobre una silla, con poses clave interpoladas.
// Vista lateral ('side', mirando a la derecha) y frontal ('front'). Ángulos en grados, 0 = arriba, sentido horario.
const FIG = (() => {
  const D = Math.PI / 180;
  const dir = (a, L) => [Math.sin(a * D) * L, -Math.cos(a * D) * L];
  const add = (p, v) => [p[0] + v[0], p[1] + v[1]];
  const C = { skin: '#f1c3a1', skin2: '#dba582', top: '#2f8f6f', top2: '#226b53', pants: '#3e4c70', pants2: '#2c3753', shoe: '#33302e', hair: '#5a3d2b', chair: '#c9a27c', chair2: '#a98260', band: '#e3577a' };
  const SIDE0 = { t: 0, n: 0, a: 0, e: 10, k: 0, x: 0, f: 0, a2: null, e2: null, k2: null, x2: null, f2: null, lift: 0, stand: 0, b: 0, band: 0 };
  const FRONT0 = { s: 0, w: 0, n: 0, h: 0, rl: 12, rr: 12, el: 0, er: 0, kl: 0, kr: 0, xl: 0, xr: 0, fold: 0, sh: 0, b: 0, ab: 0, band: 0, eyes: 1 };

  function seg(svg, p, q, w, col) {
    return `<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
  }
  function chairSide(stand) {
    if (stand) return `<line x1="20" y1="262" x2="280" y2="262" stroke="#e7d8c6" stroke-width="4" stroke-linecap="round"/>`;
    return `<g>
      <rect x="78" y="188" width="92" height="10" rx="5" fill="${C.chair}"/>
      <rect x="78" y="96" width="10" height="100" rx="5" fill="${C.chair2}"/>
      <line x1="86" y1="196" x2="86" y2="262" stroke="${C.chair2}" stroke-width="7" stroke-linecap="round"/>
      <line x1="162" y1="196" x2="162" y2="262" stroke="${C.chair}" stroke-width="7" stroke-linecap="round"/>
      <line x1="20" y1="264" x2="280" y2="264" stroke="#e7d8c6" stroke-width="4" stroke-linecap="round"/></g>`;
  }
  function chairFront() {
    return `<g>
      <rect x="92" y="96" width="116" height="94" rx="10" fill="${C.chair2}" opacity=".55"/>
      <rect x="98" y="186" width="104" height="12" rx="6" fill="${C.chair}"/>
      <line x1="104" y1="196" x2="104" y2="262" stroke="${C.chair2}" stroke-width="7" stroke-linecap="round"/>
      <line x1="196" y1="196" x2="196" y2="262" stroke="${C.chair2}" stroke-width="7" stroke-linecap="round"/>
      <line x1="20" y1="264" x2="280" y2="264" stroke="#e7d8c6" stroke-width="4" stroke-linecap="round"/></g>`;
  }
  function head(c, r, faceDx, eyes, tilt) {
    const ex = faceDx;
    let s = `<circle cx="${c[0].toFixed(1)}" cy="${c[1].toFixed(1)}" r="${r}" fill="${C.skin}"/>`;
    s += `<path d="M ${(c[0] - r).toFixed(1)} ${(c[1] - 2).toFixed(1)} A ${r} ${r} 0 0 1 ${(c[0] + r).toFixed(1)} ${(c[1] - 2).toFixed(1)} Q ${c[0].toFixed(1)} ${(c[1] - r * 0.55).toFixed(1)} ${(c[0] - r).toFixed(1)} ${(c[1] - 2).toFixed(1)}Z" fill="${C.hair}" transform="rotate(${tilt.toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)})"/>`;
    if (eyes) {
      const y = c[1] + 3;
      s += `<circle cx="${(c[0] - 5 + ex).toFixed(1)}" cy="${y.toFixed(1)}" r="1.7" fill="#3a2a20"/><circle cx="${(c[0] + 5 + ex).toFixed(1)}" cy="${y.toFixed(1)}" r="1.7" fill="#3a2a20"/>`;
    } else {
      const y = c[1] + 3;
      s += `<path d="M ${(c[0] - 8 + ex).toFixed(1)} ${y} q 3 2 6 0 M ${(c[0] + 2 + ex).toFixed(1)} ${y} q 3 2 6 0" stroke="#3a2a20" stroke-width="1.4" fill="none"/>`;
    }
    s += `<path d="M ${(c[0] - 4 + ex).toFixed(1)} ${(c[1] + 9).toFixed(1)} q 4 3 8 0" stroke="#b86e55" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
    return s;
  }

  function side(P) {
    const hip = P.stand ? [150, 144] : [138 + P.lift * 14, 182 - P.lift * 42];
    const T = 72 + P.b * 2;
    const sh = add(hip, dir(P.t, T));
    const neck = add(sh, dir(P.t, 6));
    const hc = add(neck, dir(P.t + P.n, 18));
    const arm = (a, e) => { const A = P.t + 180 - a; const el = add(sh, dir(A, 42)); const wr = add(el, dir(A - e, 40)); return [el, wr]; };
    const leg = (k, x, f) => {
      const th = P.stand ? 180 - k : 90 - k + P.lift * 55;
      const kn = add(hip, dir(th, 60));
      const shA = P.stand ? 180 + x : (th + 90 - x) * (1 - P.lift) + 172 * P.lift;
      const an = add(kn, dir(shA, 58));
      const ft = add(an, dir((P.stand ? 90 : shA - 90) + f, 20));
      return [kn, an, ft];
    };
    const near = leg(P.k, P.x, P.f), far = leg(P.k2 ?? P.k, P.x2 ?? P.x, P.f2 ?? P.f);
    const an = arm(P.a, P.e), af = arm(P.a2 ?? P.a, P.e2 ?? P.e);
    let s = chairSide(P.stand);
    // lado lejano
    s += seg(s, hip, far[0], 17, C.pants2) + seg(s, far[0], far[1], 14, C.pants2) + seg(s, far[1], far[2], 9, C.shoe);
    s += seg(s, sh, af[0], 13, C.top2) + seg(s, af[0], af[1], 10, C.skin2);
    // tronco
    s += seg(s, hip, sh, 30, C.top);
    s += seg(s, sh, hc, 9, C.skin);
    s += head(hc, 16, 7, 1, P.t + P.n);
    // lado cercano
    s += seg(s, hip, near[0], 18, C.pants) + seg(s, near[0], near[1], 15, C.pants) + seg(s, near[1], near[2], 10, C.shoe);
    if (P.band) s += `<path d="M ${near[2][0].toFixed(1)} ${near[2][1].toFixed(1)} L ${an[1][0].toFixed(1)} ${an[1][1].toFixed(1)}" stroke="${C.band}" stroke-width="4" stroke-linecap="round" fill="none"/>`;
    s += seg(s, sh, an[0], 14, C.top) + seg(s, an[0], an[1], 11, C.skin);
    s += `<circle cx="${an[1][0].toFixed(1)}" cy="${an[1][1].toFixed(1)}" r="6" fill="${C.skin}"/>`;
    return s;
  }

  function front(P) {
    const pel = [150, 184];
    const fold = Math.cos(P.fold * D);
    const T = 70 * fold;
    const shC = add(pel, dir(P.s, T));
    const shY = shC[1] - P.sh * 7;
    const half = (26 + P.b * 3) * Math.max(0.35, Math.cos(P.w * D));
    const lS = [shC[0] - half, shY], rS = [shC[0] + half, shY];
    const neck = [shC[0], shY - 4];
    const hc = add(neck, dir(P.s + P.n, 20 * (0.7 + 0.3 * fold)));
    const faceDx = P.h * 7 + Math.sin(P.w * D) * 6;
    const arm = (S, r, e, side) => {
      const A = side < 0 ? 180 + r + P.s : 180 - r + P.s;
      const el = add(S, dir(A, 42));
      const wr = add(el, dir(side < 0 ? A + e : A - e, 40));
      return [el, wr];
    };
    const leg = (hx, k, x, side) => {
      const hp = [pel[0] + hx + side * P.ab * 4, pel[1] + 4];
      const kn = [hp[0] + side * (6 + P.ab * 14), hp[1] + 14 - k * 0.55];
      const an = [kn[0] + side * P.ab * 2, kn[1] + 62 * Math.cos(x * D) - 0];
      const ft = [an[0] + side * 6, an[1] + 3];
      return [hp, kn, an, ft];
    };
    const L = leg(-16, P.kl, P.xl, -1), R = leg(16, P.kr, P.xr, 1);
    const la = arm(lS, P.rl, P.el, -1), ra = arm(rS, P.rr, P.er, 1);
    let s = chairFront();
    s += seg(s, [pel[0] - 20, pel[1]], [pel[0] + 20, pel[1]], 26, C.pants);
    for (const G of [L, R]) {
      s += seg(s, G[0], G[1], 19, C.pants) + seg(s, G[1], G[2], 15, C.pants);
      s += `<ellipse cx="${G[3][0].toFixed(1)}" cy="${(G[2][1] + 4).toFixed(1)}" rx="10" ry="5" fill="${C.shoe}"/>`;
    }
    // tronco como trapecio
    s += `<path d="M ${(pel[0] - 20).toFixed(1)} ${pel[1]} L ${(lS[0] - 4).toFixed(1)} ${(lS[1] + 4).toFixed(1)} Q ${shC[0].toFixed(1)} ${(shY - 6).toFixed(1)} ${(rS[0] + 4).toFixed(1)} ${(rS[1] + 4).toFixed(1)} L ${(pel[0] + 20).toFixed(1)} ${pel[1]} Z" fill="${C.top}" stroke="${C.top}" stroke-width="8" stroke-linejoin="round"/>`;
    if (Math.abs(P.w) > 3) s += `<line x1="${(shC[0] + Math.sin(P.w * D) * 10).toFixed(1)}" y1="${(shY + 6).toFixed(1)}" x2="${pel[0]}" y2="${pel[1] - 4}" stroke="${C.top2}" stroke-width="3" stroke-linecap="round"/>`;
    s += seg(s, neck, hc, 9, C.skin);
    s += head(hc, 17, faceDx, P.eyes, P.s + P.n);
    if (P.band) s += `<line x1="${la[1][0].toFixed(1)}" y1="${la[1][1].toFixed(1)}" x2="${ra[1][0].toFixed(1)}" y2="${ra[1][1].toFixed(1)}" stroke="${C.band}" stroke-width="4" stroke-linecap="round"/>`;
    for (const [S, a] of [[lS, la], [rS, ra]]) {
      s += seg(s, S, a[0], 14, C.top) + seg(s, a[0], a[1], 11, C.skin);
      s += `<circle cx="${a[1][0].toFixed(1)}" cy="${a[1][1].toFixed(1)}" r="6" fill="${C.skin}"/>`;
    }
    return s;
  }

  function full(view, p) { return Object.assign({}, view === 'side' ? SIDE0 : FRONT0, p || {}); }
  function lerp(view, A, B, u) {
    const o = {};
    for (const k in A) {
      const a = A[k], b = B[k];
      if (a === null && b === null) { o[k] = null; continue; }
      const va = a === null ? A[k.slice(0, -1)] : a, vb = b === null ? B[k.slice(0, -1)] : b;
      o[k] = va + (vb - va) * u;
    }
    return o;
  }
  const ease = u => u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
  function scale(view, p, amp) {
    if (amp === 1) return p;
    const z = view === 'side' ? SIDE0 : FRONT0, o = Object.assign({}, p);
    for (const k in o) if (typeof o[k] === 'number' && typeof z[k] === 'number' && !['stand', 'band', 'eyes'].includes(k)) o[k] = z[k] + (o[k] - z[k]) * amp;
    return o;
  }
  function render(view, P, ghost) {
    const body = view === 'side' ? side(P) : front(P);
    let g = '';
    if (ghost) g = `<g opacity=".16" filter="grayscale(1)">${(view === 'side' ? side(ghost) : front(ghost)).replace(/<rect[^>]*>|<line x1="20"[^>]*>/g, '')}</g>`;
    return `<svg viewBox="0 0 300 280" xmlns="http://www.w3.org/2000/svg" class="figsvg">${g}${body}</svg>`;
  }
  // Animador: frames = [{p, d (seg), c (texto)}], cicla.
  function animator(el, ex, amp, slow, onCue) {
    const used = new Set(); ex.f.forEach(x => Object.keys(x.p).forEach(k => /2$/.test(k) && used.add(k)));
    const fill = p => { const o = Object.assign({}, p); used.forEach(k => { if (o[k] === undefined) o[k] = SIDE0[k.slice(0, -1)]; }); return o; };
    const fr = ex.f.map(x => ({ p: scale(ex.v, full(ex.v, fill(x.p)), amp), d: (x.d || 2.4) * slow, c: x.c }));
    const peak = fr.reduce((m, x) => x.d && Object.keys(x.p).length ? x : m, fr[0]);
    const total = fr.reduce((s, x) => s + x.d, 0);
    let t0 = performance.now(), raf, last = -1, paused = false, pt = 0;
    const tick = now => {
      if (paused) { raf = requestAnimationFrame(tick); return; }
      let t = ((now - t0) / 1000) % total, i = 0;
      while (t > fr[i].d) { t -= fr[i].d; i++; }
      const A = fr[(i + fr.length - 1) % fr.length], B = fr[i];
      const u = ease(Math.min(1, t / (A.d * 0.85)));
      if (i !== last) { last = i; onCue && A.c && onCue(A.c, i); }
      el.innerHTML = render(ex.v, lerp(ex.v, A.p, B.p, u), fr[ex.g ?? 1]?.p);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return { stop() { cancelAnimationFrame(raf); }, pause(v) { if (v) { paused = true; pt = performance.now(); } else { paused = false; t0 += performance.now() - pt; } } };
  }
  function still(ex, i) { const p = Object.assign({}, ex.f[i ?? 1].p); for (const k of ['a2','e2','k2','x2','f2']) if (ex.f.some(x => k in x.p) && !(k in p)) p[k] = SIDE0[k.slice(0, -1)]; return render(ex.v, full(ex.v, p)); }
  return { render, animator, still, full };
})();
