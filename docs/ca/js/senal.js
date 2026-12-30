/* «Señal perdida»: juego de mesa para dos equipos. La página lleva las reglas y, si se quiere, mueve dos CoCube por Bluetooth. */
(function (G) {
  'use strict'; var TR = {azul: 'blau', rojo: 'vermell', verde: 'verd', amarillo: 'groc', pila: 'pila', cable: 'cable', chapa: 'xapa', canal: 'canal', color: 'color', 'símbolo': 'símbol', estrella: 'estrella', luna: 'lluna', copo: 'floc de neu', rayo: 'llamp'}; function tr(x) { return TR[x] || x; }
  // ------------------------------------------------------------------ reglas (sin pantalla: también se usan para probar el juego)
  var COL = 'ABCDE', X = [30, 90, 150, 210, 270], Y = [37, 103, 169];
  var CASILLAS = []; for (var f = 1; f <= 3; f++) for (var c = 0; c < 5; c++) CASILLAS.push(COL[c] + f);
  var RECURSO = {A1: 'cable', E3: 'cable', A2: 'pila', E2: 'pila', C1: 'chapa', C3: 'chapa'}, LAB = {B1: 0, C2: 1, D3: 2}, BASE = ['A3', 'E1'];
  var DATOS = [['1', '2', '3', '4'], ['rojo', 'azul', 'verde', 'amarillo'], ['estrella', 'luna', 'copo', 'rayo']], NOMBRE = ['canal', 'color', 'símbolo'];
  function xy(c) { return [X[COL.indexOf(c[0])], Y[c[1] - 1]]; }
  function lado(a, b) { return a < b ? a + '-' + b : b + '-' + a; }
  function vecinas(c) {
    var i = COL.indexOf(c[0]), j = +c[1], r = [];
    if (i > 0) r.push(COL[i - 1] + j); if (i < 4) r.push(COL[i + 1] + j); if (j > 1) r.push(c[0] + (j - 1)); if (j < 3) r.push(c[0] + (j + 1));
    return r;
  }
  function Partida(azar) {
    azar = azar || Math.random; var d = function () { return Math.floor(azar() * 4); };
    this.codigo = [d(), d(), d()]; this.turno = 0; this.energia = 2; this.ronda = 1; this.ganador = null; this.muros = {}; this.usadas = {};
    this.eq = [0, 1].map(function (k) { return {pos: BASE[k], rec: {pila: 0, cable: 0, chapa: 0}, pistas: [], tacha: [{}, {}, {}], fallos: 0}; });
  }
  var P = Partida.prototype; Partida.ENERGIA = 4; Partida.MUROS = 6; Partida.CARGA = 4;
  P.yo = function () { return this.eq[this.turno]; };
  P.carga = function () { var r = this.yo().rec; return r.pila + r.cable + r.chapa; };
  P.conecta = function (muros) {                                    // ¿se puede llegar a todas las casillas?
    var v = {A1: 1}, q = ['A1'];
    while (q.length) { var c = q.pop(); vecinas(c).forEach(function (n) { if (!v[n] && !muros[lado(c, n)]) { v[n] = 1; q.push(n); } }); }
    return Object.keys(v).length === 15;
  };
  P.puedeIr = function (n) { var y = this.yo(); return this.energia >= 1 && vecinas(y.pos).indexOf(n) >= 0 && !this.muros[lado(y.pos, n)] && this.eq[1 - this.turno].pos !== n && n !== BASE[1 - this.turno]; };
  P.ve = function (n) { if (!this.puedeIr(n)) return false; this.yo().pos = n; this.energia--; return true; };
  P.puedeCoger = function () { var y = this.yo(); return this.energia >= 1 && !!RECURSO[y.pos] && !this.usadas[y.pos] && this.carga() < Partida.CARGA; };
  P.coge = function () { if (!this.puedeCoger()) return false; var y = this.yo(), r = RECURSO[y.pos]; y.rec[r]++; this.usadas[y.pos] = 1; this.energia--; return r; };
  P.puedePreguntar = function () { var y = this.yo(); return this.energia >= 1 && y.pos in LAB && y.rec.pila >= 1; };
  P.pregunta = function (ops) {
    if (!this.puedePreguntar() || !ops.length || ops.length > 2) return null;
    var y = this.yo(), k = LAB[y.pos], si = ops.indexOf(this.codigo[k]) >= 0; y.rec.pila--; this.energia--;
    var p = {k: k, ops: ops.slice().sort(), si: si, ronda: this.ronda}; y.pistas.push(p); return p;
  };
  P.puedeMuro = function (a, b) { var l = lado(a, b), m; if (this.energia < 1 || this.yo().rec.chapa < 1 || this.muros[l] || Object.keys(this.muros).length >= Partida.MUROS) return false; m = Object.assign({}, this.muros); m[l] = 1; return this.conecta(m); };
  P.pon = function (a, b) { if (!this.puedeMuro(a, b)) return false; this.muros[lado(a, b)] = this.turno + 1; this.yo().rec.chapa--; this.energia--; return true; };
  P.puedeQuitar = function (a, b) { var p = this.yo().pos; return this.energia >= 2 && !!this.muros[lado(a, b)] && (p === a || p === b); };
  P.quita = function (a, b) { if (!this.puedeQuitar(a, b)) return false; delete this.muros[lado(a, b)]; this.energia -= 2; return true; };
  P.puedeEmitir = function () { var y = this.yo(); return this.energia >= 1 && y.pos === BASE[this.turno] && y.rec.pila >= 1 && y.rec.cable >= 1; };
  P.emite = function (cod) {
    if (!this.puedeEmitir()) return null; var y = this.yo(), ok = cod.every(function (v, i) { return v === this.codigo[i]; }, this); y.rec.pila--; y.rec.cable--; this.energia = 0;
    if (ok) this.ganador = this.turno; else y.fallos++; return ok;
  };
  P.pasa = function () { this.turno = 1 - this.turno; if (!this.turno) this.ronda++; this.energia = Partida.ENERGIA; this.usadas = {}; };
  G.Senal = {Partida: Partida, CASILLAS: CASILLAS, RECURSO: RECURSO, LAB: LAB, BASE: BASE, DATOS: DATOS, NOMBRE: NOMBRE, vecinas: vecinas, lado: lado, xy: xy};
  if (typeof document === 'undefined' || !document.getElementById('senal')) return;

  // ------------------------------------------------------------------ robots: mensajes de MicroBlocks por Bluetooth
  var SERV = 'bb37a001-b922-4018-8e74-e14824b3a638', RX = 'bb37a002-b922-4018-8e74-e14824b3a638', TX = 'bb37a003-b922-4018-8e74-e14824b3a638';
  function Robot() { this.ok = false; this.cola = Promise.resolve(); this.buf = []; this.oye = null; }
  Robot.prototype.conecta = async function () {
    var R = this; this.dev = await navigator.bluetooth.requestDevice({filters: [{services: [SERV]}]});
    this.dev.addEventListener('gattserverdisconnected', function () { R.ok = false; pinta(); });
    var s = await (await this.dev.gatt.connect()).getPrimaryService(SERV), tx = await s.getCharacteristic(TX); this.rx = await s.getCharacteristic(RX);
    await tx.startNotifications(); tx.addEventListener('characteristicvaluechanged', function (ev) { R.lee(new Uint8Array(ev.target.value.buffer, ev.target.value.byteOffset, ev.target.value.byteLength)); });
    this.ok = true;
  };
  Robot.prototype.lee = function (u) {                               // mensaje largo: FB, orden, 0, longitud (2 bytes), texto. Corto: FA y 2 bytes
    var b = this.buf; for (var i = 0; i < u.length; i++) b.push(u[i]);
    while (b.length) {
      if (b[0] === 0xFA) { if (b.length < 3) return; b.splice(0, 3); }
      else if (b[0] === 0xFB) { if (b.length < 5) return; var n = b[3] | b[4] << 8; if (n > 1200) { b.shift(); continue; } if (b.length < 5 + n) return; var m = b.splice(0, 5 + n); if (m[1] === 0x1B && this.oye) this.oye(new TextDecoder().decode(new Uint8Array(m.slice(5))).replace(/\xfe|�/g, '')); }
      else b.shift();
    }
  };
  Robot.prototype.di = function (t) {
    var R = this, d = new TextEncoder().encode(t), n = d.length + 1, u = new Uint8Array(5 + n); u.set([0xFB, 0x1B, 0, n & 255, n >> 8]); u.set(d, 5); u[4 + n] = 0xFE;
    this.cola = this.cola.then(function () { return R.ok ? R.rx.writeValue(u) : 0; }).catch(function () {}); return this.cola;
  };
  Robot.prototype.ve = function (c) {                                // envía X e Y en un solo número y espera a que el robot conteste «en X Y»
    var R = this, p = xy(c); return new Promise(function (fin) {
      var t = setTimeout(function () { R.oye = null; fin(false); }, 15000);
      R.oye = function (m) { var q = /^a (-?\d+) (-?\d+)/.exec(m); if (q) { clearTimeout(t); R.oye = null; fin(Math.hypot(q[1] - p[0], q[2] - p[1]) < 14); } };
      R.di(String(p[0] * 1000 + p[1]));
    });
  };
  Robot.prototype.suelta = function () { if (this.dev && this.dev.gatt.connected) this.dev.gatt.disconnect(); this.ok = false; };

  // ------------------------------------------------------------------ pantalla
  var caja = document.getElementById('senal'), ROOT = caja.dataset.root, EQ = ['azul', 'rojo'], rob = [new Robot(), new Robot()], J = null, modo = '', ocupado = false, aviso = '', sel = [];
  var $ = function (q) { return caja.querySelector(q); }, may = function (t) { return t[0].toUpperCase() + t.slice(1); };
  var ICO = {pila: '<svg viewBox="0 0 24 24"><rect x="2" y="6" width="17" height="12" rx="2.5" fill="#e9eef2" stroke="#16303f" stroke-width="1.6"/><path d="M3 7h8v10H3z" fill="#45c53a"/><path d="M19.500 10h2.500v4h-2.500z" fill="#16303f"/><path d="M8 7.500 4.500 12.500h2.300L6 16.500l3.800-5.200H7.500z" fill="#ffd23f"/></svg>',
    cable: '<svg viewBox="0 0 24 24"><path d="M2 17c4 2 6-1 5-5s-5-3-4 0 6 4 9 0" fill="none" stroke="#f07a1c" stroke-width="2.600" stroke-linecap="round"/><path d="M12 7h5l2 2v6l-2 2h-5z" fill="#7d8f9b" stroke="#16303f" stroke-width="1.400"/><path d="M19 10h4M19 14h4" stroke="#16303f" stroke-width="1.800"/></svg>',
    chapa: '<svg viewBox="0 0 24 24"><rect x="2.500" y="5" width="19" height="14" rx="2" fill="#cddde6" stroke="#16303f" stroke-width="1.600"/><g fill="#16303f"><circle cx="5.500" cy="8" r="1.200"/><circle cx="18.500" cy="8" r="1.200"/><circle cx="5.500" cy="16" r="1.200"/><circle cx="18.500" cy="16" r="1.200"/></g><path d="m9 15 5-6m-1.500 6 3-3.600" stroke="#fff" stroke-width="1.700"/></svg>'};
  var TONO = ['#e1392f', '#2f7fe0', '#36a832', '#f5b914'];
  function ficha(k, v) {
    var r = {0: '<text x="12" y="17.500" text-anchor="middle" font-family="inherit" font-weight="800" font-size="16" fill="#ffd23f">' + DATOS[0][v] + '</text>', 2: ['<path fill="#ffd23f" d="m12 4 2.300 5.200 5.700.6-4.300 3.800 1.200 5.600L12 16.300l-4.900 2.900 1.200-5.600L4 9.800l5.700-.6z"/>', '<path fill="#ffd23f" d="M15.500 18.600A7.500 7.500 0 1 1 15.500 5.400a6 6 0 1 0 0 13.200z"/>', '<path stroke="#ffd23f" stroke-width="2" stroke-linecap="round" d="M12 4v16M5.100 8l13.800 8M5.100 16l13.800-8"/>', '<path fill="#ffd23f" d="M14 3 6 13.500h5L9.500 21 18 10.500h-5z"/>'][v]}[k];
    return k === 1 ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="' + TONO[v] + '" stroke="#16303f" stroke-width="1.600"/></svg>' : '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="5" fill="#16303f"/>' + r + '</svg>';
  }
  function inicio() {
    var bt = !!navigator.bluetooth;
    caja.innerHTML = '<div class="sp-ini"><img src="' + ROOT + '../img/tapetes/senal.jpg" alt="Tauler de l’estació polar" width="1250" height="846"><div><h2>Com jugareu?</h2>' +
      '<button class="sp-g" data-a="robots"' + (bt ? '' : ' disabled') + '><b>Amb dos CoCube</b><span>' + (bt ? 'La pàgina mou els robots per Bluetooth.' : 'Cal Chrome o Edge amb Bluetooth, en ordinador o Android.') + '</span></button>' +
      '<button class="sp-g" data-a="mesa"><b>Només a la pantalla</b><span>Per aprendre les regles o assajar abans.</span></button></div></div>';
  }
  function conexion() {
    caja.innerHTML = '<div class="sp-con"><h2>Connecta els dos robots</h2><ol><li>Carrega el programa de l’activitat a tots dos i <b>desconnecta’ls de MicroBlocks</b>.</li><li>Posa cadascun a la seva base, dins del quadre blanc.</li><li>Connecta’ls aquí, d’un en un. Busca’ls per les seves <b>tres lletres</b>.</li></ol><div class="sp-par">' +
      [0, 1].map(function (k) { return '<div class="sp-r ' + EQ[k] + '"><b>Equip ' + tr(EQ[k]) + '</b><span>' + (rob[k].ok ? 'Connectat: ' + esc(rob[k].dev.name || 'CoCube') : 'Base ' + BASE[k]) + '</span><button data-a="con" data-k="' + k + '"' + (rob[k].ok ? ' disabled' : '') + '>' + (rob[k].ok ? 'A punt' : 'Connecta') + '</button></div>'; }).join('') +
      '</div><p class="sp-av" role="status">' + esc(aviso) + '</p><p><button class="sp-p" data-a="empieza"' + (rob[0].ok && rob[1].ok ? '' : ' disabled') + '>Comença la partida</button> <button data-a="inicio">Torna</button></p></div>';
  }
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); }
  function empieza() {
    J = new Partida(); aviso = ''; caja.innerHTML = '<div class="sp-m"><div class="sp-cab"></div><div class="sp-tab"><img src="' + ROOT + '../img/tapetes/senal.jpg" alt="" width="1250" height="846" draggable="false"><div class="sp-capa"></div>' +
      [0, 1].map(function (k) { return '<div class="sp-rob ' + EQ[k] + '" aria-hidden="true"><i></i></div>'; }).join('') + '</div><div class="sp-lado"></div></div><div class="sp-tapa" hidden></div>';
    pinta();
  }
  function pinta() {
    if (caja.querySelector('.sp-con')) return conexion(); if (!J || !$('.sp-capa')) return;
    var foco = document.activeElement && caja.contains(document.activeElement) && document.activeElement.dataset.a;
    var y = J.yo(), t = J.turno, h = '', q, fin = J.ganador !== null, mudo = ocupado || fin;
    $('.sp-cab').innerHTML = '<span class="sp-tu ' + EQ[t] + '">Torn de l’equip ' + tr(EQ[t]) + '</span><span class="sp-en" aria-label="Energia: ' + J.energia + '">Energia ' + [1, 2, 3, 4].map(function (i) { return '<i class="' + (i <= J.energia ? 'si' : '') + '"></i>'; }).join('') + '</span><span>Ronda ' + J.ronda + '</span><button class="sp-pc" data-a="pc">' + (document.fullscreenElement ? 'Surt' : 'Pantalla completa') + '</button>';
    CASILLAS.forEach(function (c) { q = xy(c); if (!mudo && J.puedeIr(c)) h += '<button class="sp-ir" data-ir="' + c + '" style="left:' + q[0] / 3 + '%;top:' + (q[1] - 3) / 2 + '%" aria-label="Ves a ' + c + '"></button>'; });
    CASILLAS.forEach(function (c) {
      vecinas(c).forEach(function (n) {
        if (n < c) return; var a = xy(c), b = xy(n), m = J.muros[lado(c, n)], v = a[1] === b[1], est = 'left:' + (a[0] + b[0]) / 6 + '%;top:' + ((a[1] + b[1]) / 2 - 3) / 2 + '%', cl = 'sp-mu ' + (v ? 'v' : 'h');
        if (m) h += !mudo && J.puedeQuitar(c, n) ? '<button class="' + cl + ' puesto quita" data-quita="' + c + ' ' + n + '" style="' + est + '" aria-label="Treu la barrera entre ' + c + ' i ' + n + '"></button>' : '<span class="' + cl + ' puesto" style="' + est + '"></span>';
        else if (modo === 'muro' && !mudo && J.puedeMuro(c, n)) h += '<button class="' + cl + ' hueco" data-pon="' + c + ' ' + n + '" style="' + est + '" aria-label="Posa una barrera entre ' + c + ' i ' + n + '"></button>';
      });
    });
    $('.sp-capa').innerHTML = h; if (foco) setTimeout(function () { var z = $('.sp-lado [data-a=' + foco + ']'); if (z && $('.sp-tapa').hidden) z.focus({preventScroll: true}); }, 0);
    caja.querySelectorAll('.sp-rob').forEach(function (r, k) { q = xy(J.eq[k].pos); r.style.left = q[0] / 3 + '%'; r.style.top = q[1] / 2 + '%'; r.classList.toggle('va', k === t && !fin); });
    var B = function (a, tx, sub, on, cl) { return '<button data-a="' + a + '" class="' + (cl || '') + '"' + (on && !mudo ? '' : ' disabled') + '><b>' + tx + '</b><span>' + sub + '</span></button>'; }, r = RECURSO[y.pos], lab = y.pos in LAB ? NOMBRE[LAB[y.pos]] : '';
    $('.sp-lado').innerHTML = '<div class="sp-mo">' + [0, 1].map(function (k) { var z = J.eq[k]; return '<div class="sp-r ' + EQ[k] + (k === t ? ' es' : '') + '"><b>' + may(tr(EQ[k])) + '</b>' + ['pila', 'cable', 'chapa'].map(function (n) { return '<span title="' + tr(n) + '">' + ICO[n] + z.rec[n] + '</span>'; }).join('') + '</div>'; }).join('') + '</div>' +
      '<div class="sp-ac">' + B('coge', r ? 'Recull ' + (r === 'cable' ? 'un ' : 'una ') + tr(r) : 'Recull', r && J.usadas[y.pos] ? 'Ja has recollit aquí en aquest torn' : r && J.carga() >= 4 ? 'Només hi caben 4 objectes' : '1 d’energia', J.puedeCoger()) +
      B('lab', lab ? 'Pregunta el ' + tr(lab) : 'Pregunta', lab && !y.rec.pila ? 'Et falta una pila' : '1 d’energia i 1 pila', J.puedePreguntar()) +
      B('muro', modo === 'muro' ? 'Tria un forat…' : 'Posa una barrera', modo === 'muro' ? 'Toca una altra vegada per cancel·lar' : y.rec.chapa ? '1 d’energia i 1 xapa' : 'Et falta una xapa', J.energia >= 1 && y.rec.chapa >= 1 && Object.keys(J.muros).length < 6, modo === 'muro' ? 'on' : '') +
      B('emite', 'Envia el senyal', y.pos !== BASE[t] ? 'Només des de la teva base' : !y.rec.pila || !y.rec.cable ? 'Necessites 1 pila i 1 cable' : 'Gasta 1 pila i 1 cable', J.puedeEmitir()) +
      B('cuaderno', 'Quadern secret', 'Que no miri l’altre equip', true) + B('pasa', 'Acaba el torn', J.energia ? 'Et queden ' + J.energia + ' d’energia' : 'No queda energia', true, J.energia ? '' : 'sp-p') + '</div>' +
      '<p class="sp-av" role="status">' + (aviso ? esc(aviso) : 'Toca una casella il·luminada per moure’t.') + '</p>';
  }
  function tapa(h) { var t = $('.sp-tapa'); t.innerHTML = '<div role="dialog" aria-modal="true">' + h + '</div>'; t.hidden = false; var b = t.querySelector('button'); if (b) b.focus(); }
  function cierra() { $('.sp-tapa').hidden = true; $('.sp-tapa').innerHTML = ''; pinta(); }
  function dicho(p) { var n = p.ops.map(function (o) { return tr(DATOS[p.k][o]); }); return may(tr(NOMBRE[p.k])) + ': ' + n.join(' o ') + '? <b>' + (p.si ? 'Sí' : 'No') + '</b>'; }
  function cuaderno(extra) {
    var y = J.yo();
    tapa('<h2>Quadern de l’equip ' + tr(EQ[J.turno]) + '</h2>' + (extra || '') + '<p>Ratlla el que ja no pot ser.</p>' + [0, 1, 2].map(function (k) { return '<div class="sp-f"><b>' + may(tr(NOMBRE[k])) + '</b>' + [0, 1, 2, 3].map(function (v) { return '<button data-tacha="' + k + v + '" aria-pressed="' + !!y.tacha[k][v] + '" aria-label="' + tr(DATOS[k][v]) + '">' + ficha(k, v) + '</button>'; }).join('') + '</div>'; }).join('') +
      (y.pistas.length ? '<ul>' + y.pistas.map(function (p) { return '<li>' + dicho(p) + '</li>'; }).join('') + '</ul>' : '<p>Encara no hi ha pistes.</p>') + '<p><button class="sp-p" data-a="cierra">Amaga i continua</button></p>');
  }
  function secreto(luego) { tapa('<h2>Només per a l’equip ' + tr(EQ[J.turno]) + '</h2><p>L’altre equip, que miri cap a un altre costat.</p><p><button class="sp-p" data-a="ver">Ja podem mirar</button></p>'); tapa.ver = luego; }
  async function mueve(c) {
    var k = J.turno, de = J.yo().pos; modo = ''; aviso = ''; if (!J.ve(c)) return; ocupado = true; aviso = rob[k].ok ? 'El robot ' + tr(EQ[k]) + ' va a ' + c + '…' : ''; pinta();
    if (rob[k].dev) {
      var ok = rob[k].ok && await rob[k].ve(c);
      if (!ok) { ocupado = false; pinta(); tapa('<h2>El robot ' + tr(EQ[k]) + ' no ha arribat a ' + c + '</h2><ul><li>Comprova que és sobre el tauler i que cap barrera el frena.</li><li>El pots col·locar a mà a ' + c + ' i continuar.</li></ul><p><button class="sp-p" data-a="otra" data-c="' + c + '">Torna-ho a provar</button> <button data-a="cierra">Ja és al seu lloc</button></p>'); return; }
      aviso = '';
    } else await new Promise(function (r) { setTimeout(r, 450); });
    ocupado = false; pinta();
  }
  async function otra(c) { var k = J.turno; $('.sp-tapa').hidden = true; ocupado = true; aviso = 'Un altre intent…'; pinta(); if (!rob[k].ok) try { await rob[k].dev.gatt.connect(); } catch (e) {} var ok = rob[k].ok && await rob[k].ve(c); ocupado = false; aviso = ok ? '' : 'Col·loca’l a mà a ' + c + ' i continua jugant.'; pinta(); }
  function gesto(m) { if (rob[J.turno].ok) rob[J.turno].di(m); }
  caja.addEventListener('click', async function (ev) {
    var b = ev.target.closest('button'); if (!b || b.disabled) return; var a = b.dataset.a, d = b.dataset, r, p;
    if (d.ir) return mueve(d.ir);
    if (d.pon) { p = d.pon.split(' '); if (J.pon(p[0], p[1])) { modo = ''; aviso = 'Col·loca una barrera entre ' + p[0] + ' i ' + p[1] + '.'; gesto('barrera'); } return pinta(); }
    if (d.quita) { p = d.quita.split(' '); if (J.quita(p[0], p[1])) aviso = 'Retira la barrera que hi ha entre ' + p[0] + ' i ' + p[1] + '.'; return pinta(); }
    if (d.tacha) { r = J.yo().tacha[d.tacha[0]]; r[d.tacha[1]] = !r[d.tacha[1]]; b.setAttribute('aria-pressed', !!r[d.tacha[1]]); return; }
    if (d.op) { var i = sel.indexOf(d.op); if (i >= 0) sel.splice(i, 1); else if (sel.length < 2) sel.push(d.op); b.parentNode.querySelectorAll('[data-op]').forEach(function (z) { z.setAttribute('aria-pressed', sel.indexOf(z.dataset.op) >= 0); }); $('[data-a=pregunta]').disabled = !sel.length; return; }
    if (d.cod) { b.parentNode.querySelectorAll('button').forEach(function (z) { z.setAttribute('aria-pressed', z === b); }); sel[d.cod[0]] = +d.cod[1]; $('[data-a=envia]').disabled = [0, 1, 2].some(function (k) { return sel[k] == null; }); return; }
    if (a === 'robots') { aviso = ''; caja.innerHTML = '<div class="sp-con"></div>'; return conexion(); }
    if (a === 'mesa') { rob.forEach(function (z) { z.suelta(); z.dev = null; }); return empieza(); }
    if (a === 'pc') { if (document.fullscreenElement) document.exitFullscreen(); else if (caja.requestFullscreen) caja.requestFullscreen().catch(function () {}); return; }
    if (a === 'inicio') { rob.forEach(function (z) { z.suelta(); z.dev = null; }); J = null; return inicio(); }
    if (a === 'empieza') return empieza();
    if (a === 'con') { aviso = 'Tria el robot a la finestra del navegador…'; $('.sp-av').textContent = aviso; try { await rob[d.k].conecta(); aviso = ''; } catch (e) { rob[d.k].dev = null; aviso = 'No s’ha connectat. Comprova que està engegat i desconnectat de MicroBlocks.'; } return conexion(); }
    if (a === 'coge') { r = J.coge(); if (r) { aviso = 'Deses ' + (r === 'cable' ? 'un cable.' : 'una ' + tr(r) + '.'); gesto('recull'); } return pinta(); }
    if (a === 'muro') { modo = modo === 'muro' ? '' : 'muro'; aviso = modo ? 'Toca el forat on vols la barrera. No es pot tancar cap casella.' : ''; return pinta(); }
    if (a === 'lab') { sel = []; p = LAB[J.yo().pos]; return tapa('<h2>Laboratori: ' + tr(NOMBRE[p]) + '</h2><p>Tria <b>una o dues</b> opcions. El laboratori dirà si la correcta és entre elles.</p><div class="sp-f gr">' + [0, 1, 2, 3].map(function (v) { return '<button data-op="' + v + '" aria-pressed="false">' + ficha(p, v) + '<span>' + DATOS[p][v] + '</span></button>'; }).join('') + '</div><p><button class="sp-p" data-a="pregunta" disabled>Pregunta</button> <button data-a="cierra">Cancel·la</button></p>'); }
    if (a === 'pregunta') { r = J.pregunta(sel.map(Number)); gesto('pista'); return secreto(function () { cuaderno('<p class="sp-res">' + dicho(r) + '</p>'); }); }
    if (a === 'cuaderno') return secreto(function () { cuaderno(); });
    if (a === 'ver') return tapa.ver();
    if (a === 'emite') { sel = []; return tapa('<h2>Quin és el senyal?</h2><p>Si falleu, perdeu la pila, el cable i el que queda de torn.</p>' + [0, 1, 2].map(function (k) { return '<div class="sp-f"><b>' + may(tr(NOMBRE[k])) + '</b>' + [0, 1, 2, 3].map(function (v) { return '<button data-cod="' + k + v + '" aria-pressed="false" aria-label="' + tr(DATOS[k][v]) + '">' + ficha(k, v) + '</button>'; }).join('') + '</div>'; }).join('') + '<p><button class="sp-p" data-a="envia" disabled>Envia</button> <button data-a="cierra">Encara no</button></p>'); }
    if (a === 'envia') {
      r = J.emite(sel.slice(0, 3));
      if (r) { gesto('guanya'); pinta(); return tapa('<h2>Senyal recuperat!</h2><p>Guanya l’equip <b>' + tr(EQ[J.turno]) + '</b> a la ronda ' + J.ronda + '.</p><div class="sp-f gr">' + J.codigo.map(function (v, k) { return '<span>' + ficha(k, v) + '</span>'; }).join('') + '</div><p><button class="sp-p" data-a="revancha">Una altra partida</button> <button data-a="cierra">Veure el tauler</button></p>'); }
      gesto('falla'); aviso = 'Només se sent soroll: aquest no era el senyal. S’acaba el torn.'; return cierra();
    }
    if (a === 'revancha') { var con = rob[0].dev || rob[1].dev; if (con) { aviso = 'Torna a posar cada robot a la seva base.'; caja.innerHTML = '<div class="sp-con"></div>'; return conexion(); } return empieza(); }
    if (a === 'pasa') { J.pasa(); modo = ''; aviso = ''; return pinta(); }
    if (a === 'otra') return otra(d.c);
    if (a === 'cierra') return cierra();
  });
  addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && $('.sp-tapa') && !$('.sp-tapa').hidden && $('[data-a=cierra]')) cierra(); });
  document.addEventListener('fullscreenchange', pinta);
  addEventListener('beforeunload', function (ev) { if (J && J.ganador === null && J.ronda > 1) { ev.preventDefault(); ev.returnValue = ''; } });
  inicio(); G.Senal.caja = caja; G.Senal.rob = rob; G.Senal.Robot = Robot; G.Senal.partida = function () { return J; };
})(typeof window !== 'undefined' ? window : globalThis);
