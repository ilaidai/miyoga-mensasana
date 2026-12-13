// App Yoga en silla · Mensasana
const $ = s => document.querySelector(s);
const ST = JSON.parse(localStorage.getItem('ys') || '{}');
ST.nivel ??= 'suave'; ST.version ??= 'normal'; ST.hechos ??= {}; ST.diario ??= {}; ST.voz ??= true; ST.unlock ??= {};
const save = () => localStorage.setItem('ys', JSON.stringify(ST));
const EXTRAS = {
  espalda: { n: 'Espalda y cuello sin tensión', s: '14 mini-rutinas de 5 min', ic: '🌿' },
  oficina: { n: 'Pausas activas de oficina', s: '20 rutinas de 3 min', ic: '💼' },
  menu: { n: 'Menú antiinflamatorio de 7 días', s: 'Con lista de la compra', ic: '🥗' },
  rodillas: { n: 'Rodillas y caderas', s: '14 rutinas suaves de 6 min', ic: '🦵' },
  fase2: { n: 'Fase 2: 8 semanas más', s: 'Días 29 a 84', ic: '🚀' },
  'fase2-4s': { n: 'Fase 2: 4 semanas más', s: 'Días 29 a 56', ic: '🚀' },
  banda: { n: 'Fuerza sentada con banda', s: '28 días', ic: '💪' },
  'banda-lite': { n: 'Fuerza sentada con banda', s: '14 días', ic: '💪' },
  caminar: { n: 'Caminar en casa', s: '21 paseos de 10 min', ic: '👟' },
  'caminar-lite': { n: 'Caminar en casa', s: '10 paseos de 10 min', ic: '👟' }
};
// Desbloqueo por enlace de entrega (?x=clave o ruta /clave/)
(() => { const q = new URLSearchParams(location.search).get('x'); if (q && EXTRAS[q]) { ST.unlock[q] = 1; save(); history.replaceState(null, '', location.pathname.replace(/[^/]*$/, '') + '#' + q); } })();
const hoy = () => { for (let d = 1; d <= 28; d++) if (!ST.hechos[d]) return d; return 28; };
const nHechos = () => Object.keys(ST.hechos).filter(k => +k <= 28).length;
let anim = null; const stopAnim = () => { anim && anim.stop(); anim = null; speechSynthesis?.cancel?.(); };

function hablar(t) { if (!ST.voz || !t || !window.speechSynthesis) return; speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'es-ES'; u.rate = .95; const v = speechSynthesis.getVoices().find(v => v.lang === 'es-ES'); if (v) u.voice = v; speechSynthesis.speak(u); }
let AC; function bip(f = 880, d = .12) { try { AC ??= new AudioContext(); const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = f; g.gain.value = .08; o.connect(g); g.connect(AC.destination); o.start(); o.stop(AC.currentTime + d); } catch (e) { } }

function nav(h) { location.hash = h; }
function shell(title, body, back = '#inicio') {
  stopAnim();
  $('#app').innerHTML = `<header class="top">${back ? `<a class="back" href="${back}">‹</a>` : '<span class="logo">Mensasana</span>'}<h1>${title}</h1><a class="gear" href="#ajustes" aria-label="Ajustes">⚙</a></header><main>${body}</main>${tabs()}`;
  window.scrollTo(0, 0);
}
function tabs() {
  const h = location.hash || '#inicio';
  const t = [['#inicio', '🏠', 'Hoy'], ['#programa', '📅', 'Programa'], ['#ejercicios', '🧘', 'Ejercicios'], ['#respira', '🌬️', 'Respira'], ['#diario', '📓', 'Diario']];
  return `<nav class="tabs">${t.map(([k, i, n]) => `<a href="${k}" class="${h.startsWith(k) ? 'on' : ''}"><span>${i}</span>${n}</a>`).join('')}</nav>`;
}
function chips() {
  return `<div class="chips">${Object.entries(NIVELES).map(([k, v]) => `<button class="chip ${ST.nivel === k ? 'on' : ''}" onclick="ST.nivel='${k}';save();render()">${v.n}</button>`).join('')}</div>
  <select class="sel" onchange="ST.version=this.value;save();render()">${Object.entries(VERSIONES).map(([k, v]) => `<option value="${k}" ${ST.version === k ? 'selected' : ''}>${v.n}</option>`).join('')}</select>
  <p class="mini">${NIVELES[ST.nivel].txt} ${VERSIONES[ST.version].txt}</p>`;
}
function exCard(it, i) { const e = EX[it.id]; return `<li class="exrow"><div class="thumb">${FIG.still(e)}</div><div><b>${i + 1}. ${e.n}</b><small>${e.zona} · ${it.seg} s</small></div></li>`; }

const V = {};
V.inicio = () => {
  const d = hoy(), s = sesion(d, ST.nivel, ST.version), w = Math.floor((d - 1) / 7), pct = Math.round(nHechos() / 28 * 100);
  const ex = Object.keys(ST.unlock).filter(k => EXTRAS[k]);
  shell('Yoga en silla', `
  <section class="hero"><div class="ring" style="--p:${pct}"><span>${nHechos()}<small>/28</small></span></div>
   <div><p class="kicker">${SEM[w].n}</p><h2>Día ${d} · ${minutos(s)} min</h2><p class="mini">Sin levantarte de la silla. ${s.length} ejercicios guiados.</p></div></section>
  <button class="cta" onclick="nav('#sesion/${d}')">▶ Empezar el día ${d}</button>
  <h3>Tu nivel y tu versión</h3>${chips()}
  <h3>Hoy harás</h3><ul class="exlist">${s.map(exCard).join('')}</ul>
  <h3>Tus bonos</h3><div class="grid">
   <a class="tile" href="#calendario"><span>🗓️</span>Calendario de 28 días</a>
   <a class="tile" href="#respira"><span>🌬️</span>Respiración guiada</a>
   <a class="tile" href="#diario"><span>📓</span>Diario de progreso</a></div>
  ${ex.length ? `<h3>Tus extras</h3><div class="grid">${ex.map(k => `<a class="tile" href="#${k}"><span>${EXTRAS[k].ic}</span>${EXTRAS[k].n}<small>${EXTRAS[k].s}</small></a>`).join('')}</div>` : ''}
  <p class="aviso">Escucha a tu cuerpo: muévete sin dolor. Si tienes una lesión o una condición médica, consulta antes con tu médico.</p>`, null);
};
V.programa = () => {
  let h = '';
  SEM.forEach((w, i) => {
    h += `<h3>${w.n}</h3><div class="days">`;
    for (let d = i * 7 + 1; d <= i * 7 + 7; d++) h += `<a href="#dia/${d}" class="day ${ST.hechos[d] ? 'ok' : ''} ${d === hoy() ? 'now' : ''}">${ST.hechos[d] ? '✓' : d}</a>`;
    h += '</div>';
  });
  shell('Programa de 28 días', `${chips()}${h}<p class="mini">Todos los días están abiertos. Si un día no puedes, sigue con el siguiente: lo importante es la constancia.</p>`);
};
V.dia = (d, modo = 'main') => {
  d = +d; const s = lista(modo, d);
  shell(titulo(modo, d), `<p class="mini">${minutos(s)} min · ${s.length} ejercicios${modo === 'main' ? ' · ' + NIVELES[ST.nivel].n + ' · ' + VERSIONES[ST.version].n : ''}</p>
  <button class="cta" onclick="nav('#sesion/${d}/${modo}')">▶ Empezar</button><ul class="exlist">${s.map(exCard).join('')}</ul>`, modo === 'main' ? '#programa' : '#' + modo);
};
function lista(modo, d) {
  if (modo === 'main') return sesion(d, ST.nivel, ST.version);
  if (modo === 'fase2' || modo === 'fase2-4s') return sesion(d, ST.nivel === 'suave' ? 'activo' : ST.nivel, ST.version, 1);
  if (modo === 'banda' || modo === 'banda-lite') return sesionBanda(d);
  if (modo === 'caminar' || modo === 'caminar-lite') return paseo(d);
  if (modo === 'espalda') return B1[d - 1].ej;
  if (modo === 'oficina') return B2[d - 1].ej;
  if (modo === 'rodillas') return B3[d - 1].ej;
}
function titulo(modo, d) {
  if (modo === 'espalda') return B1[d - 1].n; if (modo === 'oficina') return B2[d - 1].n; if (modo === 'rodillas') return B3[d - 1].n;
  if (modo.startsWith('caminar')) return 'Paseo ' + d; if (modo.startsWith('banda')) return 'Banda · día ' + d; return 'Día ' + d;
}
V.sesion = (d, modo = 'main') => {
  d = +d; const s = lista(modo, d); let i = 0, left = 0, timer = null, paused = false, inPrep = true;
  const amp = (modo === 'main' || modo.startsWith('fase2') ? VERSIONES[ST.version].amp : 1) * NIVELES[ST.nivel].amp;
  const slow = NIVELES[ST.nivel].slow;
  stopAnim();
  $('#app').innerHTML = `<div class="player"><header class="ptop"><a class="back" href="#inicio" onclick="stopAnim()">✕</a><div class="bar"><i id="pbar"></i></div><span id="pcount"></span></header>
   <div class="stage" id="stage"></div><div class="cue" id="cue"></div>
   <div class="pinfo"><h2 id="pname"></h2><p id="ptip" class="mini"></p></div>
   <div class="clock"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" class="trk"/><circle cx="50" cy="50" r="44" class="arc" id="arc"/></svg><b id="ptime"></b></div>
   <div class="pbtns"><button onclick="window._prev()">⏮</button><button class="big" id="ppause" onclick="window._pause()">⏸</button><button onclick="window._next()">⏭</button></div>
   <p class="mini center" id="pnext"></p></div>`;
  const show = () => {
    const it = s[i], e = EX[it.id];
    $('#pname').textContent = e.n; $('#ptip').textContent = '💡 ' + e.tip + (e.adapt ? ' · Más suave: ' + e.adapt : '');
    $('#pcount').textContent = `${i + 1}/${s.length}`; $('#pbar').style.width = (i / s.length * 100) + '%';
    $('#pnext').textContent = s[i + 1] ? 'Después: ' + EX[s[i + 1].id].n : 'Último ejercicio';
    stopAnimOnly(); anim = FIG.animator($('#stage'), e, amp, slow, c => { $('#cue').textContent = c; if (!inPrep) hablar(c); });
    inPrep = true; left = 5; $('#cue').textContent = 'Prepárate: ' + e.n; hablar('Prepárate. ' + e.n);
  };
  const stopAnimOnly = () => { anim && anim.stop(); };
  const tick = () => {
    if (paused) return; left--;
    if (inPrep && left <= 0) { inPrep = false; left = s[i].seg; bip(660); }
    else if (!inPrep && left <= 3 && left > 0) bip(520, .08);
    if (!inPrep && left <= 0) { bip(990, .25); return next(); }
    const tot = inPrep ? 5 : s[i].seg; $('#ptime').textContent = inPrep ? 'Ya' : left;
    $('#arc').style.strokeDashoffset = 276.5 * (1 - left / tot);
  };
  const next = () => { if (i < s.length - 1) { i++; show(); } else fin(); };
  const fin = () => {
    clearInterval(timer); stopAnim();
    if (modo === 'main') { ST.hechos[d] = new Date().toISOString().slice(0, 10); } else { ST['h_' + modo] ??= {}; ST['h_' + modo][d] = 1; }
    save(); hablar('¡Sesión completada! Muy bien.');
    $('#app').innerHTML = `<div class="done"><div class="big-ok">✓</div><h2>¡${titulo(modo, d)} completado!</h2><p>${modo === 'main' ? `Llevas ${nHechos()} de 28 días.` : 'Muy bien hecho.'}</p>
     <h3>¿Cómo notas el cuerpo ahora?</h3><div class="chips">${['😣', '😐', '🙂', '😊', '🤩'].map((m, k) => `<button class="chip" onclick="ST.diario['${new Date().toISOString().slice(0, 10)}']={...(ST.diario['${new Date().toISOString().slice(0, 10)}']||{}),animo:${k + 1},dia:${d}};save();nav('#diario')">${m}</button>`).join('')}</div>
     <a class="cta" href="#inicio">Volver al inicio</a></div>`;
  };
  window._next = () => next(); window._prev = () => { if (i > 0) { i--; show(); } };
  window._pause = () => { paused = !paused; anim && anim.pause(paused); $('#ppause').textContent = paused ? '▶' : '⏸'; };
  show(); timer = setInterval(tick, 1000); tick();
  const off = () => { clearInterval(timer); window.removeEventListener('hashchange', off); }; window.addEventListener('hashchange', off);
};
V.ejercicios = () => {
  const ids = Object.keys(EX).filter(k => !k.startsWith('b_') && !k.startsWith('c_'));
  shell('Ejercicios', `<p class="mini">Toca un ejercicio para ver cómo se hace.</p><div class="lib">${ids.map(k => `<a class="libc" href="#ej/${k}"><div class="thumb">${FIG.still(EX[k])}</div><b>${EX[k].n}</b><small>${EX[k].zona}</small></a>`).join('')}</div>`);
};
V.ej = k => {
  const e = EX[k];
  shell(e.n, `<div class="stage" id="stage"></div><div class="cue" id="cue"></div><ol class="pasos">${e.f.filter(x => x.c).map(x => `<li>${x.c}</li>`).join('')}</ol>
  <p><b>Clave:</b> ${e.tip}</p>${e.adapt ? `<p><b>Más suave:</b> ${e.adapt}</p>` : ''}`, '#ejercicios');
  anim = FIG.animator($('#stage'), e, 1, 1, c => $('#cue').textContent = c);
};
V.respira = (n) => {
  if (n === undefined) return shell('Respiración guiada', `<p class="mini">4 técnicas con guía animada. Úsalas antes o después de tu sesión, o cuando lo necesites.</p>
   ${RESP.map((r, i) => `<a class="card" href="#respira/${i}"><b>${r.n}</b><small>${r.txt}</small></a>`).join('')}`);
  const r = RESP[n]; let k = 0, t0 = 0, rounds = 0, raf;
  shell(r.n, `<p class="mini">${r.txt}</p><div class="breath"><div class="orb" id="orb"></div><b id="blabel"></b><span id="bcount"></span></div><p class="center mini" id="brounds"></p>`, '#respira');
  const step = now => {
    if (!$('#orb')) return;
    const f = r.fases[k]; t0 ||= now; const el = (now - t0) / 1000;
    const prev = r.fases[(k + r.fases.length - 1) % r.fases.length][2]; const u = Math.min(1, el / f[1]);
    const sc = .45 + .55 * (prev + (f[2] - prev) * (u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2));
    $('#orb').style.transform = `scale(${sc})`; $('#blabel').textContent = f[0]; $('#bcount').textContent = Math.ceil(f[1] - el);
    if (el >= f[1]) { k = (k + 1) % r.fases.length; t0 = now; if (!k) { rounds++; $('#brounds').textContent = rounds + ' rondas'; } hablar(r.fases[k][0]); }
    raf = requestAnimationFrame(step);
  };
  hablar(r.fases[0][0]); raf = requestAnimationFrame(step);
};
V.diario = () => {
  const f = new Date().toISOString().slice(0, 10), e = ST.diario[f] || {};
  const dias = Object.keys(ST.diario).sort().slice(-14);
  shell('Diario de progreso', `<div class="card"><b>Hoy, ${new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}</b>
   <label>Rigidez del cuerpo: <output id="o1">${e.rigidez ?? 3}</output>/5</label><input type="range" min="1" max="5" value="${e.rigidez ?? 3}" oninput="o1.value=this.value" id="rg">
   <label>Energía: <output id="o2">${e.energia ?? 3}</output>/5</label><input type="range" min="1" max="5" value="${e.energia ?? 3}" oninput="o2.value=this.value" id="en">
   <label>Notas</label><textarea id="nt" rows="3" placeholder="¿Qué has notado hoy?">${e.nota ?? ''}</textarea>
   <button class="cta" onclick="ST.diario['${f}']={...(ST.diario['${f}']||{}),rigidez:+rg.value,energia:+en.value,nota:nt.value};save();render()">Guardar</button></div>
   <h3>Tu evolución</h3>${dias.length ? `<div class="chart">${dias.map(k => `<div><i style="height:${(ST.diario[k].rigidez || 0) * 18}px" title="rigidez"></i><i class="e" style="height:${(ST.diario[k].energia || 0) * 18}px"></i><small>${k.slice(8)}/${k.slice(5, 7)}</small></div>`).join('')}</div><p class="mini"><span class="lg r"></span>Rigidez <span class="lg e"></span>Energía</p>` : '<p class="mini">Aquí verás tus anotaciones de los últimos 14 días.</p>'}
   <p class="mini">Días completados: ${nHechos()} de 28.</p>`);
};
V.calendario = () => {
  let h = '<div class="cal">'; for (let d = 1; d <= 28; d++) h += `<div class="cd ${ST.hechos[d] ? 'ok' : ''}"><b>${d}</b><small>${ST.hechos[d] ? '✓' : '○'}</small></div>`; h += '</div>';
  shell('Calendario de 28 días', `<p class="mini noprint">Imprímelo y pégalo en la nevera: marca cada día que hagas tus 10 minutos.</p><div class="print"><h2 class="ponly">Yoga en silla · Mis 28 días</h2>${h}<p class="ponly">10 minutos al día, sin levantarme de la silla.</p></div><button class="cta noprint" onclick="print()">🖨️ Imprimir calendario</button>`);
};
V.ajustes = () => shell('Ajustes', `${chips()}<label class="row"><input type="checkbox" ${ST.voz ? 'checked' : ''} onchange="ST.voz=this.checked;save()"> Voz guía en las sesiones</label>
  <button class="ghost" onclick="if(confirm('¿Borrar tu progreso?')){ST.hechos={};save();nav('#inicio')}">Reiniciar progreso</button><p class="mini">Tus datos se guardan solo en este dispositivo.</p>`);
// Extras
function extraLista(k, n, sub) {
  if (!ST.unlock[k]) return shell(EXTRAS[k].n, `<p>Este contenido se activa con el enlace que recibiste por correo al comprarlo.</p>`);
  const h = ST['h_' + k] || {};
  let items = '';
  for (let d = 1; d <= n; d++) items += `<a class="card row2" href="#x/${k}/${d}"><b>${sub(d)}</b><span>${h[k.startsWith('fase2') ? d + 28 : d] ? '✓' : '›'}</span></a>`;
  shell(EXTRAS[k].n, `<p class="mini">${EXTRAS[k].s}</p>${items}`);
}
V.espalda = () => extraLista('espalda', 14, d => `${d}. ${B1[d - 1].n} · 5 min`);
V.oficina = () => extraLista('oficina', 20, d => `${d}. ${B2[d - 1].n} · 3 min`);
V.rodillas = () => extraLista('rodillas', 14, d => `${d}. ${B3[d - 1].n} · 6 min`);
V.fase2 = () => extraLista('fase2', 56, d => `Día ${d + 28}`);
V['fase2-4s'] = () => extraLista('fase2-4s', 28, d => `Día ${d + 28}`);
V.banda = () => extraLista('banda', 28, d => `Día ${d} · ${minutos(sesionBanda(d))} min`);
V['banda-lite'] = () => extraLista('banda-lite', 14, d => `Día ${d} · ${minutos(sesionBanda(d))} min`);
V.caminar = () => extraLista('caminar', 21, d => `Paseo ${d} · ${minutos(paseo(d))} min`);
V['caminar-lite'] = () => extraLista('caminar-lite', 10, d => `Paseo ${d} · ${minutos(paseo(d))} min`);
V.x = (k, d) => { const dd = k.startsWith('fase2') ? +d + 28 : +d; V.dia(dd, k); };
V.menu = () => {
  if (!ST.unlock.menu) return shell(EXTRAS.menu.n, `<p>Este contenido se activa con el enlace que recibiste por correo al comprarlo.</p>`);
  const DS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'], M = ['Desayuno', 'Comida', 'Merienda', 'Cena'];
  shell('Menú de 7 días', `<p class="mini">${MENU.intro}</p>${MENU.dias.map((d, i) => `<div class="card"><b>${DS[i]}</b>${d.map((x, j) => `<p><small>${M[j]}</small> ${x}</p>`).join('')}</div>`).join('')}
  <h3>Lista de la compra</h3><div class="print">${Object.entries(MENU.compra).map(([g, l]) => `<div class="card"><b>${g}</b>${l.map(x => `<label class="row"><input type="checkbox"> ${x}</label>`).join('')}</div>`).join('')}</div>
  <button class="cta noprint" onclick="print()">🖨️ Imprimir</button>`);
};
function render() {
  const [r, ...a] = (location.hash.slice(1) || 'inicio').split('/');
  if (r === 'sesion' && a[1] && a[1] !== 'main' && !a[1].startsWith('fase2')) return V.sesion(a[0], a[1]);
  if (r === 'sesion' && a[1] && a[1].startsWith('fase2')) return V.sesion(a[0], a[1]);
  (V[r] || V.inicio)(...a);
}
window.addEventListener('hashchange', render);
speechSynthesis?.addEventListener?.('voiceschanged', () => { });
render();
