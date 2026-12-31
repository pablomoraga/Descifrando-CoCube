/* Centro de control: mueve CoCube en la pantalla sobre cualquier tapete y el robot real lo repite. Sin robot, el simulador ejecuta el mismo programa. */
(function (G) {
  'use strict';
  var app = document.getElementById('control'); if (!app) return;
  var LANG = document.documentElement.lang, T = {
    es: {sinRobot: 'Robot simulado', conecta: 'Conectar CoCube', suelta: 'Desconectar', buscando: 'Buscando…', robot: 'CoCube conectado', full: 'Pantalla completa', elige: 'Elige el tapete', antes: 'Tapete anterior', despues: 'Tapete siguiente', punto: 'Ir a un punto', conduce: 'Conducir', ruta: 'Trazar una ruta',
      rejilla: 'Cuadrícula', lugares: 'Lugares', rastro: 'Rastro', borra: 'Borrar rastro', para: 'PARAR', vel: 'Velocidad', ir: 'Ir', lugar: 'Lugar', otro: 'Elige un lugar…', mira: 'Mirar hacia', arriba: 'arriba', abajo: 'abajo', izq: 'izquierda', der: 'derecha',
      aPunto: 'Pulsa en el tapete o arrastra el robot hasta su destino. También puedes escribir las coordenadas.', aConduce: 'Mantén pulsadas las flechas de la pantalla o las del teclado. Al soltarlas, el robot se para.', aRuta: 'Pulsa en el tapete para marcar las paradas, en orden.',
      empieza: 'Empezar', quita: 'Quitar la última', vacia: 'Vaciar', repite: 'Repetir sin parar', copia: 'Copiar en Python', copiado: 'Copiado', paradas: 'paradas', total: 'en total', datos: 'Datos en directo', x: 'X', y: 'Y', ang: 'Ángulo', v: 'Velocidad', d: 'Recorrido', bat: 'Batería', tap: 'En el tapete', ret: 'Respuesta',
      si: 'Sí', no: 'No', caras: 'Expresión', feliz: 'Feliz', corazon: 'Corazón', sorpresa: 'Sorpresa', enfado: 'Enfado', pita: 'Pitar', grafica: 'Posición en los últimos 30 segundos', ahora: 'ahora', registro: 'Registro', csv: 'Descargar CSV', cero: 'Poner a cero', hora: 'Tiempo (s)', cur: 'Puntero', destino: 'Destino',
      mSim: 'Estás manejando un robot simulado. Conecta tu CoCube para que lo repita en el tapete real.', mCon: 'CoCube conectado. Lo que ves en la pantalla es la posición que envía el robot.', mSin: 'Hay conexión, pero no llegan datos. Carga en el robot el programa de esta página.', mCorte: 'Se ha perdido la conexión. Vuelve el robot simulado.', mCancela: 'No se ha conectado ningún robot.', mNo: 'Para conectar el robot hace falta Chrome o Edge con Bluetooth, en ordenador o Android.',
      mFuera: 'El robot no está sobre el tapete. Ponlo dentro para poder moverlo.', mCallado: 'El robot no contesta. Acércalo o vuelve a conectarlo.', mVa: 'Va hacia', mLlega: 'Ha llegado a', mDesv: 'Se ha desviado', mNoLlega: 'No ha llegado. Mira si algo lo bloquea.', mPara: 'Robot parado.', mBorde: 'Freno en el borde del tapete.', mFin: 'Ruta terminada.', mParada: 'Parada', mPon: 'Marca al menos una parada.', mTapete: 'Pon este tapete debajo del robot real:'},
    ca: {sinRobot: 'Robot simulat', conecta: 'Connecta CoCube', suelta: 'Desconnecta', buscando: 'Buscant…', robot: 'CoCube connectat', full: 'Pantalla completa', elige: 'Tria el tapet', antes: 'Tapet anterior', despues: 'Tapet següent', punto: 'Anar a un punt', conduce: 'Conduir', ruta: 'Traçar una ruta',
      rejilla: 'Quadrícula', lugares: 'Llocs', rastro: 'Rastre', borra: 'Esborra el rastre', para: 'ATURA', vel: 'Velocitat', ir: 'Ves-hi', lugar: 'Lloc', otro: 'Tria un lloc…', mira: 'Mirar cap', arriba: 'amunt', abajo: 'avall', izq: "a l'esquerra", der: 'a la dreta',
      aPunto: 'Prem al tapet o arrossega el robot fins a la seva destinació. També pots escriure les coordenades.', aConduce: 'Mantén premudes les fletxes de la pantalla o les del teclat. Quan les deixes anar, el robot es para.', aRuta: 'Prem al tapet per marcar les parades, en ordre.',
      empieza: 'Comença', quita: "Treu l'última", vacia: 'Buida', repite: 'Repeteix sense parar', copia: 'Copia en Python', copiado: 'Copiat', paradas: 'parades', total: 'en total', datos: 'Dades en directe', x: 'X', y: 'Y', ang: 'Angle', v: 'Velocitat', d: 'Recorregut', bat: 'Bateria', tap: 'Al tapet', ret: 'Resposta',
      si: 'Sí', no: 'No', caras: 'Expressió', feliz: 'Feliç', corazon: 'Cor', sorpresa: 'Sorpresa', enfado: 'Enfadat', pita: 'Xiula', grafica: 'Posició en els últims 30 segons', ahora: 'ara', registro: 'Registre', csv: 'Baixa el CSV', cero: 'Posa a zero', hora: 'Temps (s)', cur: 'Punter', destino: 'Destinació',
      mSim: 'Estàs manejant un robot simulat. Connecta el teu CoCube perquè ho repeteixi al tapet real.', mCon: 'CoCube connectat. El que veus a la pantalla és la posició que envia el robot.', mSin: "Hi ha connexió, però no arriben dades. Carrega al robot el programa d'aquesta pàgina.", mCorte: "S'ha perdut la connexió. Torna el robot simulat.", mCancela: "No s'ha connectat cap robot.", mNo: 'Per connectar el robot cal Chrome o Edge amb Bluetooth, en ordinador o Android.',
      mFuera: "El robot no és sobre el tapet. Posa'l a dins per poder moure'l.", mCallado: "El robot no contesta. Acosta'l o torna'l a connectar.", mVa: 'Va cap a', mLlega: 'Ha arribat a', mDesv: "S'ha desviat", mNoLlega: 'No ha arribat. Mira si alguna cosa el bloqueja.', mPara: 'Robot aturat.', mBorde: 'Fre a la vora del tapet.', mFin: 'Ruta acabada.', mParada: 'Parada', mPon: 'Marca almenys una parada.', mTapete: 'Posa aquest tapet sota el robot real:'},
    en: {sinRobot: 'Simulated robot', conecta: 'Connect CoCube', suelta: 'Disconnect', buscando: 'Searching…', robot: 'CoCube connected', full: 'Full screen', elige: 'Choose the mat', antes: 'Previous mat', despues: 'Next mat', punto: 'Go to a point', conduce: 'Drive', ruta: 'Plan a route',
      rejilla: 'Grid', lugares: 'Places', rastro: 'Trail', borra: 'Clear trail', para: 'STOP', vel: 'Speed', ir: 'Go', lugar: 'Place', otro: 'Choose a place…', mira: 'Face', arriba: 'up', abajo: 'down', izq: 'left', der: 'right',
      aPunto: 'Click on the mat or drag the robot to its destination. You can also type the coordinates.', aConduce: 'Hold down the arrows on the screen or on the keyboard. When you let go, the robot stops.', aRuta: 'Click on the mat to mark the stops, in order.',
      empieza: 'Start', quita: 'Remove the last one', vacia: 'Clear', repite: 'Repeat non-stop', copia: 'Copy as Python', copiado: 'Copied', paradas: 'stops', total: 'in total', datos: 'Live data', x: 'X', y: 'Y', ang: 'Angle', v: 'Speed', d: 'Distance', bat: 'Battery', tap: 'On the mat', ret: 'Response',
      si: 'Yes', no: 'No', caras: 'Expression', feliz: 'Happy', corazon: 'Heart', sorpresa: 'Surprised', enfado: 'Angry', pita: 'Beep', grafica: 'Position over the last 30 seconds', ahora: 'now', registro: 'Log', csv: 'Download CSV', cero: 'Reset', hora: 'Time (s)', cur: 'Pointer', destino: 'Target',
      mSim: 'You are driving a simulated robot. Connect your CoCube so it repeats the moves on the real mat.', mCon: 'CoCube connected. What you see on the screen is the position sent by the robot.', mSin: "There is a connection, but no data is arriving. Load this page's program onto the robot.", mCorte: 'The connection was lost. The simulated robot is back.', mCancela: 'No robot was connected.', mNo: 'To connect the robot you need Chrome or Edge with Bluetooth, on a computer or Android.',
      mFuera: 'The robot is not on the mat. Put it inside so you can move it.', mCallado: 'The robot is not answering. Bring it closer or connect it again.', mVa: 'Going to', mLlega: 'It has reached', mDesv: 'It is off by', mNoLlega: "It didn't arrive. Check whether something is blocking it.", mPara: 'Robot stopped.', mBorde: 'Brake at the edge of the mat.', mFin: 'Route finished.', mParada: 'Stop', mPon: 'Mark at least one stop.', mTapete: 'Put this mat under the real robot:'}
  }[LANG] || {};
  var PYT = {es: ['Robot', 've_a'], ca: ['Robot', 'ves_a'], en: ['Robot', 'go_to']}[LANG];
  var MM = 406 / 300, LED = {happy: 15237440, heart: 4685802, surprised: 4526090, angry: 23036241}, R2 = 180 / Math.PI;     // 300 unidades del tapete miden 406 mm
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); }
  function lim(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function norm(a) { return ((a % 360) + 360) % 360; }
  function num(v, d) { return v.toLocaleString(LANG, {minimumFractionDigits: d, maximumFractionDigits: d}); }

  // ------------------------------------------------------------------ tapetes y lugares: vienen en una tabla de la página, ya traducida
  var MATS = [].map.call(app.querySelectorAll('.ct-datos tr'), function (tr) {
    return {k: tr.dataset.k, img: tr.querySelector('img').getAttribute('src'), n: tr.querySelector('th').textContent, l: [].map.call(tr.querySelectorAll('td[data-x]'), function (d) { return {n: d.textContent, x: +d.dataset.x, y: +d.dataset.y}; })};
  });
  var PROG = JSON.parse(app.querySelector('.ct-prog').textContent), pide = /[?&]tapete=(\w+)/.exec(location.search);
  var mat = MATS.filter(function (m) { return pide && m.k === pide[1]; })[0] || MATS[0];

  // ------------------------------------------------------------------ enlace con el robot. Simulado o real, los dos hablan igual: «número orden datos» y «dato X Y ángulo tapete batería número»
  function Simulado(x, y, a) {
    var L = this; this.S = new G.CoSim(PROG, {x: x, y: y, a: a, mat: true, emite: function (t) { if (L.oye && /^dato /.test(t)) L.oye(t); }}); this.S.start(); this.t = performance.now();
    this.reloj = setInterval(function () { var n = performance.now(); L.S.step(Math.min(500, n - L.t)); L.t = n; if (L.S.error) console.error(L.S.error); }, 25);
  }
  Simulado.prototype.di = function (t) { this.S.msg = t; this.S.fire('whenBroadcastReceived', t); };
  Simulado.prototype.suelta = function () { clearInterval(this.reloj); this.oye = null; };

  var SERV = 'bb37a001-b922-4018-8e74-e14824b3a638', RX = 'bb37a002-b922-4018-8e74-e14824b3a638', TX = 'bb37a003-b922-4018-8e74-e14824b3a638';
  function Real() { this.buf = []; this.cola = Promise.resolve(); this.espera = 0; this.ok = false; }
  Real.prototype.conecta = async function () {
    var R = this; this.dev = await navigator.bluetooth.requestDevice({filters: [{services: [SERV]}]});
    this.dev.addEventListener('gattserverdisconnected', function () { var v = R.ok; R.ok = false; if (v && R.corte) R.corte(); });
    var s = await (await this.dev.gatt.connect()).getPrimaryService(SERV), tx = await s.getCharacteristic(TX); this.rx = await s.getCharacteristic(RX);
    await tx.startNotifications(); tx.addEventListener('characteristicvaluechanged', function (ev) { var v = ev.target.value; R.lee(new Uint8Array(v.buffer, v.byteOffset, v.byteLength)); });
    this.ok = true;
  };
  Real.prototype.lee = function (u) {                                // mensajes de MicroBlocks. Largo: FB, orden, 0, longitud (2 bytes), texto. Corto: FA y 2 bytes
    var b = this.buf; for (var i = 0; i < u.length; i++) b.push(u[i]);
    while (b.length) {
      if (b[0] === 0xFA) { if (b.length < 3) return; b.splice(0, 3); }
      else if (b[0] === 0xFB) {
        if (b.length < 5) return; var n = b[3] | b[4] << 8; if (n > 1200) { b.shift(); continue; } if (b.length < 5 + n) return;
        var m = b.splice(0, 5 + n); if (m[1] === 0x1B && this.oye) this.oye(new TextDecoder().decode(new Uint8Array(m.slice(5))).replace(/\xfe|\ufffd/g, ''));
      } else b.shift();
    }
  };
  Real.prototype.di = function (t, prescindible) {
    var R = this; if (!this.ok || prescindible && this.espera > 1) return;          // conduciendo, mejor saltarse un aviso que acumular retraso
    var d = new TextEncoder().encode(t), n = d.length + 1, u = new Uint8Array(5 + n); u.set([0xFB, 0x1B, 0, n & 255, n >> 8]); u.set(d, 5); u[4 + n] = 0xFE; this.espera++;
    this.cola = this.cola.then(function () { return R.ok ? R.rx.writeValue(u) : 0; }).catch(function () {}).then(function () { R.espera--; });
  };
  Real.prototype.suelta = function () { this.ok = false; this.oye = null; if (this.dev && this.dev.gatt.connected) this.dev.gatt.disconnect(); };

  // ------------------------------------------------------------------ estado
  var st = {x: 150, y: 100, a: 180, tap: 1, bat: null, v: 0, d: 0, ret: null, cara: 'happy', modo: 'punto', vel: 30, meta: null, fan: null, ruta: [], paso: -1, t0: performance.now(), ult: 0};
  var enl = null, real = false, seq = Date.now() % 90000 + 1, pend = null, hist = [], ancla = null, teclas = {}, girando = 0;
  function orden(txt, segura) {                                      // las órdenes seguras se repiten hasta que el robot devuelve su número
    seq++; var t = seq + ' ' + txt; if (segura !== false) pend = {n: seq, t: t, ini: performance.now(), ult: performance.now(), v: 1}; enl.di(t, segura === false);
  }
  function recibe(t) {
    var m = /^dato (-?\d+) (-?\d+) (-?\d+) (\d) (-?\d+) (\d+)/.exec(t); if (!m) return;
    var n = performance.now(), x = +m[1], y = +m[2], salto = Math.hypot(x - st.x, y - st.y) > 45, ahora = (n - st.t0) / 1000;
    if (real && !st.ult) di(T.mCon + ' ' + T.mTapete + ' ' + mat.n + '.', 'bien');
    var antes = st.tap; st.ult = n; st.tap = +m[4]; st.bat = lim(+m[5], 0, 100); st.a = norm(+m[3]);
    if (st.tap) { st.x = lim(x, 0, 300); st.y = lim(y, 0, 200); }
    if (pend && +m[6] === pend.n) { st.ret = Math.round(n - pend.ini); pend = null; }
    if (!real && !st.tap) { var s = enl.S; s.l = s.r = 0; s.x = lim(s.x, 14, 286); s.y = lim(s.y, 14, 186); }      // el robot simulado vuelve al borde
    if (antes && !st.tap) { di(T.mFuera, 'mal'); alto(true); }
    if (!st.tap || salto || !ancla) ancla = st.tap ? [st.x, st.y] : null;
    else { var q = Math.hypot(st.x - ancla[0], st.y - ancla[1]); if (q >= 3) { st.d += q; rastro(ancla, [st.x, st.y]); ancla = [st.x, st.y]; } }
    hist.push([ahora, st.x, st.y, st.a, 0, st.d, st.bat, st.tap]); if (hist.length > 40000) hist.shift();
    for (var i = hist.length - 1; i > 0 && ahora - hist[i][0] < .6;) i--;
    var h = hist[i], dt = ahora - h[0]; st.v = dt > .2 && !salto && st.tap && h[7] ? Math.hypot(st.x - h[1], st.y - h[2]) / dt * MM / 10 : 0; if (st.v < .5) st.v = 0;
    hist[hist.length - 1][4] = st.v; llega(); pinta();
  }
  function usa(e) {
    if (enl) enl.suelta(); enl = e; if (hist.length) hist.push([(performance.now() - st.t0) / 1000, st.x, st.y, st.a, 0, st.d, st.bat, 0]); pend = null; ancla = null; st.ult = 0; st.ret = null; enl.oye = recibe; real = e instanceof Real; app.classList.toggle('ct-real', real);
    var b = $('[data-a=conecta]'); b.textContent = real ? T.suelta : T.conecta; $('.ct-con b').textContent = real ? T.robot : T.sinRobot;
  }
  function simula() { usa(new Simulado(st.tap ? st.x : 150, st.tap ? st.y : 100, st.a)); }

  // ------------------------------------------------------------------ movimientos
  function va(x, y) { x = Math.round(lim(x, 12, 288)); y = Math.round(lim(y, 12, 188)); if (!st.tap) { di(T.mFuera, 'mal'); return false; } st.meta = {x: x, y: y, t: performance.now(), quieto: 0, v: 0}; orden('ve ' + x + ' ' + y + ' ' + st.vel); di(T.mVa + ' X ' + x + ', Y ' + y + '.'); return true; }
  function llega() {
    var m = st.meta, n = performance.now(); if (!m || pend) return; var q = Math.hypot(st.x - m.x, st.y - m.y);
    if (st.v > 0) { m.quieto = 0; return; } if (!m.quieto) { m.quieto = n; return; } if (n - m.quieto < (q <= 9 ? 350 : 4500)) return;
    if (q > 9 && m.v++ < 2) { m.quieto = 0; orden('ve ' + m.x + ' ' + m.y + ' ' + st.vel); return; }
    st.meta = null; if (q > 9) { di(T.mNoLlega, 'mal'); if (st.paso >= 0) { st.paso = -1; ficha(); } return; }
    di(T.mLlega + ' X ' + st.x + ', Y ' + st.y + '. ' + T.mDesv + ' ' + Math.round(q * MM) + ' mm.', 'bien'); if (st.paso >= 0) sigue();
  }
  function sigue() {
    st.paso++; if (st.paso >= st.ruta.length) { if ($('[data-o=repite]').checked && st.ruta.length > 1) st.paso = 0; else { st.paso = -1; ficha(); di(T.mFin, 'bien'); return; } }
    var p = st.ruta[st.paso]; if (va(p[0], p[1])) di(T.mParada + ' ' + (st.paso + 1) + '/' + st.ruta.length + ' · X ' + p[0] + ', Y ' + p[1]); else st.paso = -1; ficha();
  }
  function alto(callado) { teclas = {}; girando = 0; st.meta = null; if (st.paso >= 0) { st.paso = -1; ficha(); } orden('para'); if (!callado) di(T.mPara); capas(); }
  function conduce() {
    var f = (teclas.w ? 1 : 0) - (teclas.s ? 1 : 0), g = (teclas.a ? 1 : 0) - (teclas.d ? 1 : 0);
    if (!f && !g) { if (girando) { girando = 0; orden('para'); } return; }
    if (!st.tap) { teclas = {}; marca(); di(T.mFuera, 'mal'); return; }
    if (performance.now() - st.ult > 1200) { teclas = {}; marca(); girando = 0; orden('para'); di(st.ult ? T.mCallado : T.mSin, 'mal'); return; }      // sin datos recientes no se conduce a ciegas
    var k = st.a / R2, m = 12 + st.vel * .5, nx = st.x + f * m * Math.sin(k), ny = st.y + f * m * Math.cos(k), fuera = nx < 8 && st.x - nx > 2 || nx > 292 && nx - st.x > 2 || ny < 8 && st.y - ny > 2 || ny > 192 && ny - st.y > 2;
    if (f && fuera) { f = 0; di(T.mBorde); if (!g) { if (girando) { girando = 0; orden('para'); } return; } }
    var v = f * st.vel, w = g * Math.max(10, Math.round(st.vel * (f ? .35 : .6))); st.meta = null; girando = 1; orden('ruedas ' + lim(v - w, -50, 50) + ' ' + lim(v + w, -50, 50), false);
  }

  // ------------------------------------------------------------------ pantalla
  var I = {w: 'M12 5l7 9H5z', s: 'M12 19l7-9H5z', a: 'M5 12l9-7v14z', d: 'M19 12l-9-7v14z'};
  var IM = {punto: 'M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12zM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5', conduce: 'M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3', ruta: 'M6 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 19h7a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h7'};
  function ic(d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; }
  function fl(k, t) { return '<button type="button" class="ct-fl ct-' + k + '" data-k="' + k + '" aria-label="' + t + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="' + I[k] + '"/></svg></button>'; }
  function dato(k, t, u) { return '<div><dt>' + t + '</dt><dd><b data-d="' + k + '">–</b>' + (u ? ' <span>' + u + '</span>' : '') + '</dd></div>'; }
  var caja = document.createElement('div'); caja.className = 'ct'; caja.innerHTML =
    '<div class="ct-cab"><span class="ct-mini"><i></i></span><div class="ct-con"><b></b><p class="ct-di" role="status"></p></div><button type="button" class="ct-p" data-a="conecta"></button><button type="button" data-a="full">' + ic('M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5') + T.full + '</button></div><div class="ct-cu">' +
    '<div class="ct-sel"><p>' + T.elige + '</p><button type="button" data-a="antes" aria-label="' + T.antes + '">‹</button><div class="ct-mats" role="group" aria-label="' + T.elige + '">' + MATS.map(function (m) { return '<button type="button" data-m="' + m.k + '"><img src="' + m.img + '" alt="" loading="lazy" width="1250" height="846"><span>' + esc(m.n) + '</span></button>'; }).join('') + '</div><button type="button" data-a="despues" aria-label="' + T.despues + '">›</button></div>' +
    '<div class="ct-g"><div class="ct-iz"><div class="sm-mat ct-mat"><img alt="" draggable="false"><canvas class="sm-ras" width="900" height="600"></canvas><svg class="ct-cap" viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true"></svg><div class="sm-rob ct-rob"><b></b><canvas width="140" height="140"></canvas></div></div>' +
    '<div class="ct-pie"><label><input type="checkbox" data-o="rejilla"> ' + T.rejilla + '</label><label><input type="checkbox" data-o="lugares" checked> ' + T.lugares + '</label><label><input type="checkbox" data-o="rastro" checked> ' + T.rastro + '</label><button type="button" data-a="borra">' + T.borra + '</button><span class="ct-cur"></span></div></div>' +
    '<div class="ct-de"><div class="ct-modos" role="group">' + ['punto', 'conduce', 'ruta'].map(function (m) { return '<button type="button" data-modo="' + m + '">' + ic(IM[m]) + T[m] + '</button>'; }).join('') + '</div>' +
    '<div class="ct-panel" data-p="punto"><p>' + T.aPunto + '</p><form class="ct-xy"><label>X <input type="number" name="x" min="12" max="288" value="150" inputmode="numeric"></label><label>Y <input type="number" name="y" min="12" max="188" value="100" inputmode="numeric"></label><button class="ct-p">' + T.ir + '</button></form>' +
      '<label class="ct-lg">' + T.lugar + ' <select></select></label><p class="ct-mira"><span>' + T.mira + '</span> ' + [[180, 'arriba', '↑'], [90, 'der', '→'], [0, 'abajo', '↓'], [270, 'izq', '←']].map(function (g) { return '<button type="button" data-g="' + g[0] + '" aria-label="' + T.mira + ' ' + T[g[1]] + '">' + g[2] + ' ' + g[0] + '°</button>'; }).join('') + '</p></div>' +
    '<div class="ct-panel" data-p="conduce"><p>' + T.aConduce + '</p><div class="ct-cruz">' + fl('w', T.arriba) + fl('a', T.izq) + fl('d', T.der) + fl('s', T.abajo) + '</div></div>' +
    '<div class="ct-panel" data-p="ruta"><p>' + T.aRuta + '</p><p class="ct-res"></p><p class="ct-bot"><button type="button" class="ct-p" data-a="empieza">' + T.empieza + '</button><button type="button" data-a="quita">' + T.quita + '</button><button type="button" data-a="vacia">' + T.vacia + '</button><button type="button" data-a="copia">' + T.copia + '</button></p><label><input type="checkbox" data-o="repite"> ' + T.repite + '</label></div>' +
    '<label class="ct-vel">' + T.vel + ' <input type="range" min="15" max="50" step="5" value="30"><output>30</output></label><button type="button" class="ct-para" data-a="para">' + T.para + '</button>' +
    '<p class="ct-caras" role="group" aria-label="' + T.caras + '">' + [['happy', 'feliz'], ['heart', 'corazon'], ['surprised', 'sorpresa'], ['angry', 'enfado']].map(function (c) { return '<button type="button" data-c="' + c[0] + '" aria-label="' + T[c[1]] + '" title="' + T[c[1]] + '"><canvas width="60" height="60"></canvas></button>'; }).join('') + '<button type="button" data-a="pita">♪ ' + T.pita + '</button></p></div></div>' +
    '<div class="ct-tel"><section><h3>' + T.datos + '</h3><div class="ct-inst"><svg class="ct-bru" viewBox="-10 0 140 120" aria-hidden="true"><circle class="o" cx="60" cy="60" r="42"/><path class="q" d="M60 18v5M60 97v5M18 60h5M97 60h5"/><text x="60" y="12">180°</text><text x="113" y="64">90°</text><text x="60" y="117">0°</text><text x="8" y="64">270°</text><g class="g"><path d="M60 21l7 10H53z" fill="#e5533a"/><rect x="42" y="42" width="36" height="36" rx="6" fill="#2f8fdd"/><rect x="45" y="45" width="30" height="30" rx="3" fill="#f2f0ec"/><rect x="48" y="47" width="24" height="24" rx="1.5" fill="#0b0d0f"/><path d="M53 53h4v4h-4zM63 53h4v4h-4zM51 61h4v3h10v-3h4v6H51z" fill="#22e03a"/></g></svg><dl>' + dato('x', T.x) + dato('y', T.y) + dato('a', T.ang, '°') + dato('v', T.v, 'cm/s') + dato('d', T.d, 'cm') + dato('b', T.bat, '%') + dato('t', T.tap) + dato('r', T.ret, 'ms') + '</dl></div></section>' +
    '<section><h3>' + T.grafica + '</h3><p class="ct-ley"><span><i class="x"></i>X</span><span><i class="y"></i>Y</span><output></output></p><svg class="ct-gra" viewBox="0 0 560 190" role="img" aria-label="' + T.grafica + '"></svg></section></div>' +
    '<details class="ct-reg"><summary>' + T.registro + '</summary><p><button type="button" data-a="csv">' + T.csv + '</button><button type="button" data-a="cero">' + T.cero + '</button></p><div class="tabla-wrap"><table class="tabla"><thead><tr>' + [T.hora, 'X', 'Y', T.ang + ' (°)', T.v + ' (cm/s)', T.d + ' (cm)', T.bat + ' (%)'].map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody></tbody></table></div></details></div>';
  app.appendChild(caja);
  function $(q) { return caja.querySelector(q); }
  function $$(q) { return [].slice.call(caja.querySelectorAll(q)); }
  var lienzo = $('.ct-mat'), rob = $('.ct-rob'), ras = $('.sm-ras').getContext('2d'), cap = $('.ct-cap'), gra = $('.ct-gra');
  function op(k) { return $('[data-o=' + k + ']').checked; }
  function di(t, c) { var p = $('.ct-di'); p.textContent = t; p.className = 'ct-di' + (c ? ' ct-' + c : ''); }
  function cara(c, k) { var x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, c.width, c.height); for (var q = 0, z = c.width, o = z * .07, u = (z - 2 * o) / 5; q < 25; q++) if (LED[k] >> q & 1) { x.fillStyle = '#19e436'; x.fillRect(o + q % 5 * u + u * .04, o + Math.floor(q / 5) * u + u * .04, u * .92, u * .92); } }
  function rastro(a, b) { ras.strokeStyle = 'rgba(196,58,36,.8)'; ras.lineWidth = 5; ras.lineCap = 'round'; ras.beginPath(); ras.moveTo(a[0] * 3, a[1] * 3); ras.lineTo(b[0] * 3, b[1] * 3); ras.stroke(); }
  function capas() {                                                 // cuadrícula, lugares, ruta y destino, encima del dibujo
    var h = '';
    if (op('rejilla')) { for (var i = 50; i < 300; i += 50) h += '<path class="r" d="M' + i + ' 0V200"/><text class="n" x="' + (i + 2) + '" y="7">' + i + '</text>'; for (i = 50; i < 200; i += 50) h += '<path class="r" d="M0 ' + i + 'H300"/><text class="n" x="2" y="' + (i - 2) + '">' + i + '</text>'; }
    if (op('lugares')) mat.l.forEach(function (l) { h += '<circle class="l" cx="' + l.x + '" cy="' + l.y + '" r="4.5"/>'; });
    if (st.ruta.length && st.modo === 'ruta') { h += '<path class="u" d="M' + st.ruta.map(function (p) { return p[0] + ' ' + p[1]; }).join('L') + '"/>'; st.ruta.forEach(function (p, i) { h += '<g class="p' + (i === st.paso ? ' on' : '') + '"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="7"/><text x="' + p[0] + '" y="' + (p[1] + 2.9) + '">' + (i + 1) + '</text></g>'; }); }
    var m = st.fan || st.meta; if (m) h += '<path class="m" d="M' + st.x + ' ' + st.y + 'L' + m.x + ' ' + m.y + '"/><circle class="m" cx="' + m.x + '" cy="' + m.y + '" r="9"/><path class="k" d="M' + (m.x - 5) + ' ' + m.y + 'h10M' + m.x + ' ' + (m.y - 5) + 'v10"/>';
    cap.innerHTML = h;
  }
  var ve = {x: 150, y: 100, a: 180}, cuadro = 0, tCuadro = 0;                  // lo que se ve: persigue a la última posición recibida
  function mueve(n) {
    cuadro = 0; var dt = Math.min(80, n - tCuadro || 16), da = ((st.a - ve.a + 540) % 360) - 180, f = document.hidden || Math.hypot(st.x - ve.x, st.y - ve.y) > 60 ? 1 : 1 - Math.exp(-dt / 75); tCuadro = n;
    ve.x += (st.x - ve.x) * f; ve.y += (st.y - ve.y) * f; ve.a = norm(ve.a + da * f); var falta = Math.abs(st.x - ve.x) + Math.abs(st.y - ve.y) + Math.abs(da) * (1 - f) > .15;
    rob.style.left = ve.x / 3 + '%'; rob.style.top = ve.y / 2 + '%'; rob.style.transform = 'translate(-50%,-50%) rotate(' + (180 - ve.a) + 'deg)'; $('.ct-bru .g').setAttribute('transform', 'rotate(' + (180 - ve.a) + ' 60 60)');
    if (falta && !document.hidden) cuadro = requestAnimationFrame(mueve);
  }
  function pinta() {
    if (document.hidden) mueve(performance.now()); else if (!cuadro) { tCuadro = performance.now() - 16; cuadro = requestAnimationFrame(mueve); } rob.classList.toggle('ct-aire', !st.tap);
    var v = {x: st.tap ? st.x : '–', y: st.tap ? st.y : '–', a: st.tap ? Math.round(st.a) : '–', v: num(st.v, 1), d: num(st.d * MM / 10, 0), b: st.bat == null ? '–' : st.bat, t: st.tap ? T.si : T.no, r: st.ret == null ? '–' : st.ret};
    for (var k in v) $('[data-d=' + k + ']').textContent = v[k]; 
    if (st.meta || cap.querySelector('.m')) capas();
  }
  function ficha() {
    $$('[data-modo]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.modo === st.modo); }); $$('.ct-panel').forEach(function (p) { p.hidden = p.dataset.p !== st.modo; });
    for (var i = 1, d = 0; i < st.ruta.length; i++) d += Math.hypot(st.ruta[i][0] - st.ruta[i - 1][0], st.ruta[i][1] - st.ruta[i - 1][1]);
    $('.ct-res').textContent = st.ruta.length + ' ' + T.paradas + ' · ' + num(d * MM / 10, 1) + ' cm ' + T.total; ['quita', 'vacia', 'copia', 'empieza'].forEach(function (a) { $('[data-a=' + a + ']').disabled = !st.ruta.length || a !== 'copia' && st.paso >= 0; }); lienzo.dataset.modo = st.modo; capas();
  }
  function tapete(k) {
    mat = MATS.filter(function (m) { return m.k === k; })[0]; $('.ct-mat img').src = mat.img; $('.ct-mat img').alt = mat.n; $$('[data-m]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.m === k); });
    var tira = $('.ct-mats'), mini = $('[data-m=' + k + ']'); tira.scrollLeft = mini.offsetLeft - tira.offsetLeft - (tira.clientWidth - mini.offsetWidth) / 2;
    $('.ct-lg').hidden = !mat.l.length; $('.ct-lg select').innerHTML = '<option value="">' + T.otro + '</option>' + mat.l.map(function (l, i) { return '<option value="' + i + '">' + esc(l.n) + ' (' + l.x + ', ' + l.y + ')</option>'; }).join('');
    st.ruta = []; limpia(); if (st.meta || st.paso >= 0) alto(true); ficha(); try { history.replaceState(null, '', '?tapete=' + k); } catch (e) {}
    if (real) di(T.mTapete + ' ' + mat.n + '.');
  }
  function limpia() { ras.clearRect(0, 0, 900, 600); }

  // gráfica: X e Y comparten escala, de 0 a 300
  var mirado = null, X0 = 34, X1 = 540, Y0 = 12, Y1 = 164;
  function grafica() {
    var t = (performance.now() - st.t0) / 1000, px = function (s) { return X1 - (t - s) / 30 * (X1 - X0); }, py = function (v) { return Y1 - v / 300 * (Y1 - Y0); }, h = '', v = [];
    for (var i = hist.length - 1; i >= 0 && t - hist[i][0] < 30; i--) v.unshift(hist[i]);
    [0, 100, 200, 300].forEach(function (n) { h += '<path class="g" d="M' + X0 + ' ' + py(n) + 'H' + X1 + '"/><text x="' + (X0 - 6) + '" y="' + (py(n) + 4) + '" text-anchor="end">' + n + '</text>'; });
    [30, 20, 10].forEach(function (s) { h += '<text x="' + (s === 30 ? X0 : px(t - s)) + '" y="184" text-anchor="' + (s === 30 ? 'start' : 'middle') + '">−' + s + ' s</text>'; }); h += '<text x="' + X1 + '" y="184" text-anchor="end">' + T.ahora + '</text>';
    if (v.length > 1) [[1, 'x', 'X'], [2, 'y', 'Y']].forEach(function (c) {
      var d = '', sube = false; v.forEach(function (p) { if (!p[7]) { sube = false; return; } d += (sube ? 'L' : 'M') + px(p[0]).toFixed(1) + ' ' + py(p[c[0]]).toFixed(1); sube = true; });
      h += '<path class="' + c[1] + '" d="' + d + '"/>'; var u = v[v.length - 1], o = Math.abs(u[1] - u[2]) < 28 ? (u[c[0]] >= u[3 - c[0]] && (u[1] !== u[2] || c[0] === 1) ? -7 : 14) : 4; h += '<text class="e" x="' + (X1 + 5) + '" y="' + (py(u[c[0]]) + o) + '">' + c[2] + '</text>';
    });
    var s = $('.ct-ley output'); s.textContent = '';
    if (mirado != null && v.length) { var m = t - (X1 - lim(mirado, X0, X1)) / (X1 - X0) * 30, z = v.reduce(function (a, b) { return Math.abs(b[0] - m) < Math.abs(a[0] - m) ? b : a; }); h += '<path class="z" d="M' + px(z[0]) + ' ' + Y0 + 'V' + Y1 + '"/><circle class="x" r="4.5" cx="' + px(z[0]) + '" cy="' + py(z[1]) + '"/><circle class="y" r="4.5" cx="' + px(z[0]) + '" cy="' + py(z[2]) + '"/>'; s.textContent = '−' + num(Math.max(0, t - z[0]), 1) + ' s · X ' + z[1] + ' · Y ' + z[2]; }
    gra.innerHTML = h;
    if ($('.ct-reg').open) { var f = []; for (i = hist.length - 1; i >= 0 && f.length < 12; i--) if (!f.length || f[f.length - 1][0] - hist[i][0] >= 1) f.push(hist[i]); $('.ct-reg tbody').innerHTML = f.map(function (r) { return '<tr>' + [num(r[0], 1), r[7] ? r[1] : '–', r[7] ? r[2] : '–', r[7] ? Math.round(r[3]) : '–', num(r[4], 1), num(r[5] * MM / 10, 1), r[6]].map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join(''); }
  }
  gra.addEventListener('pointermove', function (ev) { var q = gra.getBoundingClientRect(); mirado = (ev.clientX - q.left) / q.width * 560; }); gra.addEventListener('pointerleave', function () { mirado = null; });

  // ------------------------------------------------------------------ ratón, dedos y teclado
  function sitio(ev) {
    var q = lienzo.getBoundingClientRect(), p = {x: Math.round(lim((ev.clientX - q.left) / q.width * 300, 12, 288)), y: Math.round(lim((ev.clientY - q.top) / q.height * 200, 12, 188))};
    if (op('lugares')) mat.l.forEach(function (l) { if (Math.hypot(l.x - p.x, l.y - p.y) < 7) { p.x = Math.round(lim(l.x, 12, 288)); p.y = Math.round(lim(l.y, 12, 188)); p.n = l.n; } }); return p;
  }
  function puntero(p) { $('.ct-cur').textContent = p ? (st.fan ? T.destino : T.cur) + ': X ' + p.x + ', Y ' + p.y + (p.n ? ' · ' + p.n : '') : ''; }
  lienzo.addEventListener('pointerdown', function (ev) { if (st.modo === 'conduce' || ev.button) return; ev.preventDefault(); lienzo.setPointerCapture(ev.pointerId); if (st.modo === 'punto') { st.fan = sitio(ev); capas(); puntero(st.fan); } });
  lienzo.addEventListener('pointermove', function (ev) { var p = sitio(ev); if (st.fan) { st.fan = p; capas(); } puntero(p); });
  lienzo.addEventListener('pointerup', function (ev) {
    if (st.modo === 'punto' && st.fan) { var p = sitio(ev); st.fan = null; va(p.x, p.y); capas(); }
    else if (st.modo === 'ruta' && st.paso < 0 && !ev.button) { var r = sitio(ev); if (st.ruta.length < 30) st.ruta.push([r.x, r.y]); ficha(); }
  });
  lienzo.addEventListener('pointercancel', function () { st.fan = null; capas(); }); lienzo.addEventListener('pointerleave', function () { if (!st.fan) puntero(null); });
  var TEC = {ArrowUp: 'w', ArrowDown: 's', ArrowLeft: 'a', ArrowRight: 'd', w: 'w', a: 'a', s: 's', d: 'd', W: 'w', A: 'a', S: 's', D: 'd'};
  function marca() { $$('[data-k]').forEach(function (b) { b.classList.toggle('on', !!teclas[b.dataset.k]); }); }
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') { alto(); return; } var k = TEC[ev.key]; if (st.modo !== 'conduce' || !k || ev.ctrlKey || ev.metaKey || ev.altKey || /INPUT|SELECT|TEXTAREA/.test(ev.target.tagName)) return;
    ev.preventDefault(); if (!teclas[k]) { teclas[k] = true; marca(); conduce(); }
  });
  document.addEventListener('keyup', function (ev) { var k = TEC[ev.key]; if (k && teclas[k]) { delete teclas[k]; marca(); conduce(); } });
  function sueltaTodo() { if (Object.keys(teclas).length) { teclas = {}; marca(); conduce(); } }
  G.addEventListener('blur', sueltaTodo); document.addEventListener('visibilitychange', function () { if (document.hidden) sueltaTodo(); });
  $$('[data-k]').forEach(function (b) {
    b.addEventListener('pointerdown', function (ev) { ev.preventDefault(); b.setPointerCapture(ev.pointerId); teclas[b.dataset.k] = true; marca(); conduce(); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (e) { b.addEventListener(e, function () { if (teclas[b.dataset.k]) { delete teclas[b.dataset.k]; marca(); conduce(); } }); }); b.addEventListener('contextmenu', function (ev) { ev.preventDefault(); });
  });
  $('.ct-xy').addEventListener('submit', function (ev) { ev.preventDefault(); va(+this.x.value || 0, +this.y.value || 0); });
  $('.ct-lg select').addEventListener('change', function () { var l = mat.l[this.value]; if (this.value === '' || !l) return; $('.ct-xy').x.value = l.x; $('.ct-xy').y.value = l.y; va(l.x, l.y); });
  $('.ct-vel input').addEventListener('input', function () { st.vel = +this.value; $('.ct-vel output').textContent = this.value; });
  caja.addEventListener('change', function (ev) { var o = ev.target.dataset.o; if (!o) return; if (o === 'rastro') $('.sm-ras').hidden = !ev.target.checked; capas(); });
  caja.addEventListener('click', async function (ev) {
    var b = ev.target.closest('button'); if (!b) return; var d = b.dataset;
    if (d.m) tapete(d.m); if (d.modo) { if (d.modo !== st.modo) { sueltaTodo(); st.modo = d.modo; ficha(); } } if (d.g) { st.meta = null; if (st.tap) orden('mira ' + d.g + ' ' + st.vel); else di(T.mFuera, 'mal'); } if (d.c) { st.cara = d.c; cara(rob.querySelector('canvas'), d.c); orden('cara ' + d.c); }
    switch (d.a) {
      case 'antes': case 'despues': var im = MATS.indexOf(mat) + (d.a === 'antes' ? -1 : 1); tapete(MATS[(im + MATS.length) % MATS.length].k); break;
      case 'para': alto(); break; case 'pita': orden('nota 84'); break; case 'borra': limpia(); break;
      case 'full': if (document.fullscreenElement) document.exitFullscreen(); else if (caja.requestFullscreen) caja.requestFullscreen().catch(function () {}); break;
      case 'empieza': if (!st.ruta.length) { di(T.mPon); break; } st.paso = -1; sigue(); break; case 'quita': st.ruta.pop(); ficha(); break; case 'vacia': st.ruta = []; ficha(); break;
      case 'copia': var py = 'from cocube_taller import *\n\nrobot = ' + PYT[0] + '("QCQ")\n\n' + st.ruta.map(function (p) { return 'robot.' + PYT[1] + '(' + p[0] + ', ' + p[1] + ')'; }).join('\n') + '\n'; try { await navigator.clipboard.writeText(py); di(T.copiado + '.', 'bien'); } catch (e) { G.prompt('Python', py); } break;
      case 'cero': hist = []; st.d = 0; st.t0 = performance.now(); limpia(); break;
      case 'csv': var s = LANG === 'en' ? ',' : ';', f = function (v) { return typeof v === 'number' ? (s === ';' ? String(Math.round(v * 100) / 100).replace('.', ',') : String(Math.round(v * 100) / 100)) : v; }, a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob(['\ufeff' + [[T.hora, 'X', 'Y', T.ang + ' (°)', T.v + ' (cm/s)', T.d + ' (cm)', T.bat + ' (%)', T.tap]].concat(hist.map(function (r) { return [r[0], r[1], r[2], r[3], r[4], r[5] * MM / 10, r[6], r[7]]; })).map(function (r) { return r.map(f).join(s); }).join('\r\n')], {type: 'text/csv'})); a.download = 'cocube-' + mat.k + '.csv'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000); break;
      case 'conecta':
        if (real) { alto(true); setTimeout(function () { simula(); di(T.mSim); }, 250); break; }
        b.disabled = true; b.textContent = T.buscando; var R = new Real(); R.corte = function () { if (enl === R) { teclas = {}; st.meta = null; st.paso = -1; simula(); ficha(); di(T.mCorte, 'mal'); } };
        try { await R.conecta(); alto(true); usa(R); st.conTime = performance.now(); } catch (e) { R.suelta(); b.textContent = T.conecta; di(T.mCancela); } b.disabled = false;
    }
  });
  setInterval(conduce, 160);
  setInterval(function () {                                          // repite lo que no ha llegado y avisa si el robot calla
    var n = performance.now(); if (pend && n - pend.ult > 350) { if (pend.v++ < 10) { pend.ult = n; enl.di(pend.t); } else { pend = null; st.meta = null; if (st.paso >= 0) { st.paso = -1; ficha(); } if (!real || st.ult) di(T.mCallado, 'mal'); } }
    if (real && !st.ult && n - st.conTime > 3500) { st.conTime = n + 1e9; di(T.mSin, 'mal'); }
  }, 100);
  setInterval(function () { if (!document.hidden) grafica(); }, 250);
  $$('[data-c]').forEach(function (b) { cara(b.querySelector('canvas'), b.dataset.c); }); cara(rob.querySelector('canvas'), 'happy');
  var bt = !!navigator.bluetooth; simula(); tapete(mat.k); pinta(); $('[data-a=conecta]').disabled = !bt; di(bt ? T.mSim : T.mNo);
  G.Control = {st: st, enlace: function () { return enl; }, usa: usa, Real: Real};
})(window);
