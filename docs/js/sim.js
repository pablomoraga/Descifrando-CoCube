// Simulador didáctico de CoCube. Ejecuta los mismos programas que se cargan en MicroBlocks.
// Es aproximado: la velocidad real del robot depende de la batería y de la superficie.
(function (G) {
  // imágenes de la biblioteca Pantalla LED: 25 bits, de izquierda a derecha y de arriba abajo
  var LED = {heart:4685802,yes:2269696,no:18157905,happy:15237440,sad:18284864,confused:22348096,angry:23036241,asleep:459616,surprised:4526090,silly:25984017,fabulous:15008639,meh:2236443};
  var KV = 1.0, TR = 36, MARK = {}, R2 = 180 / Math.PI;
  function norm(a) { return ((a % 360) + 360) % 360; }
  function dif(a) { a = norm(a); return a > 180 ? a - 360 : a; }
  function Sim(prog, o) { o = o || {}; this.prog = prog; this.o = o; this.sens = o.sens || {}; this.reset(); }
  var P = Sim.prototype;
  P.reset = function () {
    var o = this.o; this.t = 0; this.vars = {}; this.tasks = []; this.run0 = {}; this.l = this.r = 0; this.msg = ''; this.t0 = 0; this.freq = 0;
    this.x = o.x == null ? 150 : o.x; this.y = o.y == null ? 100 : o.y; this.a = o.a || 0; this.mat = !!o.mat; this.alto = false; this.stopId = 0;
    this.scr = []; this.say = ''; this.neo = null; this.grip = 0; this.log = []; this.btn = {}; this.asr = 0; this.gest = ''; this.req = ''; this.piezas = (o.piezas || []).map(function (p) { return p.slice(); }); this.error = null;
  };
  P.onMat = function () { return this.mat && !this.alto && this.x >= 0 && this.x <= 300 && this.y >= 0 && this.y <= 200; };
  P.note = function (k, v) { this.log.push([Math.round(this.t), k, v]); if (this.log.length > 4000) this.log.shift(); };
  P.start = function () { this.fire('whenStarted'); };
  P.press = function (b) { this.fire('whenButtonPressed', b); };
  P.fire = function (hat, v) {
    var S = this;
    this.prog.forEach(function (sc, i) {
      var h = sc[0]; if (h[0] !== hat) return;
      if (hat === 'whenButtonPressed' && h[1].s !== v) return;
      if (hat === 'whenBroadcastReceived' && h[1].s !== '' && h[1].s !== v) return;
      if (S.run0[i]) return;                                        // un guion en marcha no se vuelve a lanzar
      S.run0[i] = true; S.tasks.push({i: i, g: S.body(sc.slice(1), {}), w: S.t});
    });
  };
  P.stopOthers = function (me) { var S = this; this.tasks = this.tasks.filter(function (t) { if (t === me) return true; S.run0[t.i] = false; return false; }); };
  P.step = function (ms) {                                          // avanza el tiempo en pasos de 5 ms
    for (var end = this.t + ms; this.t < end;) {
      this.t += 5; this.phys(.005);
      for (var T of this.tasks.slice()) {
        var n = 0; this.cur = T;
        while (T.w <= this.t && this.tasks.indexOf(T) >= 0 && n++ < 400) {
          var q; try { q = T.g.next(); } catch (e) { if (e !== MARK) this.error = this.error || String(e); q = {done: true}; }
          if (q.done) { this.run0[T.i] = false; this.tasks = this.tasks.filter(function (z) { return z !== T; }); break; }
          if (q.value) T.w = this.t + q.value; else break;
        }
      }
    }
  };
  P.phys = function (dt) {
    if (!this.l && !this.r) return;
    var v = (this.l + this.r) / 2 * KV * dt, w = (this.r - this.l) * KV / TR * dt; this.a = norm(this.a + w * R2);
    this.x += v * Math.sin(this.a / R2); this.y += v * Math.cos(this.a / R2); this.empuja();
  };
  P.empuja = function () {                                           // piezas dentro de la horquilla del arrastrador (28 unidades delante del robot)
    var s = Math.sin(this.a / R2), c = Math.cos(this.a / R2), S = this;
    this.piezas.forEach(function (p) {
      var dx = p[0] - S.x, dy = p[1] - S.y, f = dx * s + dy * c, w = dx * c - dy * s;
      if (f < 8 || f > 34 || Math.abs(w) > 11) return;
      f = Math.max(28, f); w = Math.max(-.4, Math.min(.4, w)); p[0] = S.x + f * s + w * c; p[1] = S.y + f * c - w * s;
    });
  };
  P.col = function (c) { return '#' + ('000000' + ((c || 0) & 0xffffff).toString(16)).slice(-6); };
  P.rnd = function () { return (this.o.rnd || Math.random)(); };
  P.ev = function (n, L) {
    var S = this, e = function (i) { return S.ev(n[i], L); };
    if (typeof n === 'number' || typeof n === 'boolean') return n;
    if (n.v !== undefined) return n.v in L ? L[n.v] : (n.v in S.vars ? S.vars[n.v] : 0);
    if (n.s !== undefined) return n.s;
    var I = function (i) { var x = Number(e(i)); if (isNaN(x)) throw 'número esperado en ' + n[0]; return x; };
    switch (n[0]) {
      case '+': return I(1) + I(2); case '-': return I(1) - I(2); case '*': return I(1) * I(2);
      case '/': var d = I(2); if (!d) throw 'división por cero'; return Math.trunc(I(1) / d);
      case '%': var m = I(2); return ((I(1) % m) + m) % m;
      case '<': return I(1) < I(2); case '>': return I(1) > I(2); case '<=': return I(1) <= I(2); case '>=': return I(1) >= I(2);
      case '==': return String(e(1)) === String(e(2)); case '!=': return String(e(1)) !== String(e(2));
      case 'and': return !!(e(1) && e(2)); case 'or': return !!(e(1) || e(2)); case 'not': return !e(1);
      case 'random': var a = I(1), b = I(2); return a + Math.floor(S.rnd() * (b - a + 1));
      case 'absoluteValue': return Math.abs(I(1)); case 'minimum': return Math.min(I(1), I(2)); case 'maximum': return Math.max(I(1), I(2));
      case '[misc:atan2]': return Math.trunc(Math.atan2(I(2), I(1)) * R2 * 100);
      case '[misc:sqrt]': return Math.floor(Math.sqrt(I(1)));
      case '[misc:rescale]': return Math.trunc(I(4) + (I(1) - I(2)) * (I(5) - I(4)) / (I(3) - I(2)));
      case 'ifExpression': return e(1) ? e(2) : e(3);
      case 'timer': return Math.round(S.t - S.t0); case 'millisOp': return Math.round(S.t); case 'getLastBroadcast': return S.msg;
      case 'buttonA': return !!S.btn.A; case 'buttonB': return !!S.btn.B;
      case 'colorSwatch': case 'makeColor': return (I(1) << 16) | (I(2) << 8) | I(3);
      case 'randomColor': return Math.floor(S.rnd() * 0xffffff);
      case '[misc:hsvColor]': var H = norm(I(1)) / 60, s = I(2) / 100, V = I(3) / 100, f = function (k) { k = (k + H) % 6; return Math.round(255 * (V - V * s * Math.max(0, Math.min(k, 4 - k, 1)))); }; return (f(5) << 16) | (f(3) << 8) | f(1);
      // wifi y servidor web: la petición la pone el mando de la página
      case '[net:httpServerGetRequest]': var rq = S.req; S.req = ''; return rq;
      case 'path of request': return String(e(1)); case 'getIPAddress': return '192.168.4.1';
      case '[data:makeList]': return n.slice(1).map(function (z) { return S.ev(z, L); });
      case 'at': var i = e(1), l = e(2); i = i === 'last' ? l.length : i === 'random' ? 1 + Math.floor(S.rnd() * l.length) : i; if (i < 1 || i > l.length) throw 'elemento ' + i + ' fuera de la lista'; return l[i - 1];
      case 'size': return e(1).length;
      case '[data:split]': return String(e(1)).split(String(e(2)));
      case '[data:convertType]': var cv = e(1); return e(2) === 'number' ? parseInt(cv, 10) || 0 : e(2) === 'string' ? String(cv) : cv;
      case '[data:join]': return n.slice(1).map(function (z) { return String(S.ev(z, L)); }).join('');
      case 'CoCube position_X': return Math.round(S.x); case 'CoCube position_Y': return Math.round(S.y); case 'CoCube direction': return Math.round(S.a) % 360;
      case 'CoCube on the mat': return S.onMat(); case 'CoCube battery percentage': return S.sens.bat == null ? 80 : S.sens.bat;
      case 'ccmodule_ToF connected': case 'paj7620 connected': return true;
      case 'ccmodule_ToF distance': return S.sens.tof == null ? 300 : S.sens.tof; case 'ccmodule_DLight level': return S.sens.luz == null ? 300 : S.sens.luz;
      case 'ccmodule_ASR get command': var c = S.asr; S.asr = 0; return c;
      case 'paj7620 read': var g = S.gest || '?'; S.gest = ''; return g;
      case 'ccmodule_tracker on black': var tr = S.linea ? S.linea() : [0,0,1,0,0], w = e(1); return w === 'all' ? tr.every(Number) : !!tr[w - 1];
    }
    throw 'SIN_SIMULAR ' + n[0];
  };
  P.body = function* (list, L) { for (var i = 0; i < list.length; i++) yield* this.st(list[i], L); };
  P.lim = function (v) { return Math.max(-50, Math.min(50, v)); };
  P.turn = function* (ang, v) {
    v = Math.abs(v); var id = ++this.stopId, t0 = this.t; if (!this.onMat()) { this.l = this.r = 0; this.say = 'Pon CoCube en el tapete'; return false; }
    while (true) {
      var e = dif(ang - this.a); if (this.t - t0 > 30000 || !this.onMat() || id !== this.stopId) { if (id === this.stopId) this.l = this.r = 0; return false; }
      if (Math.abs(e) <= 1.2) { this.l = this.r = 0; yield 100; return id === this.stopId; }
      var s = Math.min(v, Math.abs(e) * 2 + 2); this.l = e > 0 ? -s : s; this.r = -this.l; yield 5;
    }
  };
  P.tone = function* (f, ms) { this.note('nota', Math.round(f)); this.freq = f; yield Math.max(5, ms); this.freq = 0; };
  P.draw = function (d) { this.scr.push(d); if (this.scr.length > 400) this.scr.shift(); };
  P.st = function* (n, L) {
    var S = this, e = function (i) { return S.ev(n[i], L); }, op = n[0], i, k, t0, id, x0, y0;
    switch (op) {
      case 'comment': case 'ccmodule_power on module': case 'ccmodule_gripper stop': return;
      case '=': if (n[1].v in L) L[n[1].v] = e(2); else S.vars[n[1].v] = e(2); return;
      case '+=': if (n[1].v in L) L[n[1].v] += e(2); else S.vars[n[1].v] = (S.vars[n[1].v] || 0) + e(2); return;
      case 'local': L[n[1].v] = e(2); return;
      case 'if': for (i = 1; i < n.length; i += 2) if (n[i].v === 'else' || S.ev(n[i], L)) { yield* S.body(n[i + 1].b, L); return; } return;
      case 'repeat': for (i = 0, k = e(1); i < k; i++) { yield* S.body(n[2].b, L); yield 0; } return;
      case 'forever': while (true) { yield* S.body(n[1].b, L); yield 0; }
      case 'repeatUntil': while (!e(1)) { yield* S.body(n[2].b, L); yield 0; } return;
      case 'for': k = e(2); for (i = 0; i < (Array.isArray(k) ? k.length : k); i++) { L[n[1].v] = Array.isArray(k) ? k[i] : i + 1; yield* S.body(n[3].b, L); yield 0; } return;
      case 'waitMillis': yield Math.max(5, e(1)); return;
      case 'waitUntil': while (!e(1)) yield 5; return;
      case 'sendBroadcast': S.msg = String(e(1)); S.note('msg', S.msg); if (S.o.emite) S.o.emite(S.msg); S.fire('whenBroadcastReceived', S.msg); yield 5; return;
      case 'stopAll': S.stopOthers(S.cur); return;
      case 'stopTask': case 'return': throw MARK;
      case 'resetTimer': S.t0 = S.t; return;
      case 'sayIt': S.say = n.slice(1).map(function (z) { return S.ev(z, L); }).join(' '); S.note('di', S.say); return;
      case '[data:addLast]': S.ev(n[2], L).push(e(1)); return;
      case 'atPut': S.ev(n[2], L)[e(1) - 1] = e(3); return;
      case '[data:delete]': k = S.ev(n[2], L); i = e(1); if (i === 'all') k.length = 0; else k.splice(i === 'last' ? k.length - 1 : i - 1, 1); return;
      // sonido
      case 'playMIDIKey': yield* S.tone(440 * Math.pow(2, (e(1) - 69) / 12), e(2)); return;
      case 'play frequency': yield* S.tone(e(1), e(2)); return;
      case 'startTone': S.freq = e(1); return;
      case 'stopTone': S.freq = 0; return;
      // pantalla
      case '[tft:clear]': case '[display:mbDisplayOff]': S.scr = []; return;
      case '[tft:rect]': k = {k: 'r', x: e(1), y: e(2), w: e(3), h: e(4), c: S.col(e(5)), f: e(6)}; if (k.w >= 240 && k.h >= 240 && k.f) S.scr = []; S.draw(k); S.note('rect', k.c); return;
      case '[tft:circle]': S.draw({k: 'c', x: e(1), y: e(2), r: e(3), c: S.col(e(4)), f: e(5)}); return;
      case '[tft:triangle]': S.draw({k: 't', p: [e(1), e(2), e(3), e(4), e(5), e(6)], c: S.col(e(7)), f: e(8)}); return;
      case '[tft:line]': S.draw({k: 'l', p: [e(1), e(2), e(3), e(4)], c: S.col(e(5))}); return;
      case '[tft:text]': S.draw({k: 'x', t: String(e(1)), x: e(2), y: e(3), c: S.col(e(4)), s: n[5] == null ? 2 : e(5)}); S.note('texto', String(e(1))); return;
      case 'led_displayImage': k = e(1); if (!LED[k]) throw 'imagen ' + k; S.scr = S.scr.filter(function (d) { return d.k !== 'led'; }); S.draw({k: 'led', b: LED[k]}); S.note('cara', k); yield 5; return;
      case 'scroll_text': k = String(e(1)); S.note('texto', k); for (i = 0; i < k.length; i++) { S.scr = [{k: 'big', t: k[i]}]; yield 350; } S.scr = []; return;
      case 'displayCharacter': S.scr = [{k: 'big', t: String(e(1)).slice(0, 1)}]; S.note('texto', String(e(1))); return;
      // ruedas
      case 'CoCube set wheel': S.l = S.lim(e(1)); S.r = S.lim(e(2)); return;
      case 'CoCube move': k = S.lim(e(2)); S.l = S.r = e(1) === 'cocube;forward' ? k : -k; return;
      case 'CoCube rotate': k = S.lim(e(2)); S.r = e(1) === 'cocube;left' ? k : -k; S.l = -S.r; return;
      case 'CoCube wheels stop': S.stopId++; S.l = S.r = 0; return;
      case 'CoCube wheels break': S.stopId++; S.l = S.r = 0; yield 100; return;
      case 'CoCube move for msecs': k = S.lim(e(2)); S.l = S.r = e(1) === 'cocube;forward' ? k : -k; yield e(3); S.l = S.r = 0; yield 100; return;
      case 'CoCube rotate for msecs': k = S.lim(e(2)); S.r = e(1) === 'cocube;left' ? k : -k; S.l = -S.r; yield e(3); S.l = S.r = 0; yield 100; return;
      case 'CoCube move by step':
        if (!S.onMat()) { S.say = 'Pon CoCube en el tapete'; return; }
        id = ++S.stopId; x0 = S.x; y0 = S.y; var pasos = e(3); t0 = S.t; k = S.lim(e(2)); S.l = S.r = e(1) === 'cocube;forward' ? k : -k;
        while (S.onMat() && S.t - t0 < 30000 && id === S.stopId && pasos - Math.hypot(S.x - x0, S.y - y0) >= 2) yield 5;
        if (id === S.stopId) S.l = S.r = 0; yield 100; return;
      case 'CoCube rotate by degree': yield* S.turn(Math.round(S.a) + (e(1) === 'cocube;left' ? 1 : -1) * e(3), S.lim(e(2))); return;
      case 'CoCube rotate to angle': yield* S.turn(e(1), S.lim(e(2))); return;
      case 'CoCube point towards': yield* S.turn(Math.round(Math.atan2(e(1) - S.x, e(2) - S.y) * R2), S.lim(e(3))); return;
      case 'CoCube move to':
        var tx = e(1), ty = e(2), sp = S.lim(e(3)); if (!S.onMat()) { S.say = 'Pon CoCube en el tapete'; return; }
        if (Math.hypot(tx - S.x, ty - S.y) > 3) {
          var ok = yield* S.turn(Math.round(Math.atan2(tx - S.x, ty - S.y) * R2), sp); if (!ok) return;
          id = ++S.stopId; t0 = S.t;
          while (Math.hypot(tx - S.x, ty - S.y) >= 3 && S.onMat() && S.t - t0 < 30000 && id === S.stopId) {
            var er = dif(Math.atan2(tx - S.x, ty - S.y) * R2 - S.a); S.l = S.lim(sp - sp * er / 20); S.r = S.lim(sp + sp * er / 20); yield 5;
          }
          if (id !== S.stopId) return;
        }
        S.l = S.r = 0; yield 100; S.note('llega', Math.round(S.x) + ',' + Math.round(S.y)); return;
      // módulos
      case 'ccmodule_gripper open': S.grip = 70; S.note('pinza', 'abre'); yield 5; return;
      case 'ccmodule_gripper close': S.grip = 0; S.note('pinza', 'cierra'); yield 5; return;
      case 'ccmodule_gripper degree': S.grip = e(1); return;
      case 'ccmodule_attach NeoPixels': S.neo = Array(48).fill('#111'); return;
      case 'ccmodule_set all NeoPixels color': k = S.col(e(1)); S.neo = Array(48).fill(k); return;
      case 'ccmodule_clear NeoPixels': S.neo = Array(48).fill('#111'); return;
      case 'setNeoPixelColor': k = e(1); if (k < 1 || k > 48) throw 'NeoPíxel ' + k; S.neo[k - 1] = S.col(e(2)); return;
      case 'wifiCreateHotspot': S.note('wifi', e(1)); yield 500; return;
      case '[net:respondToHttpRequest]': S.note('web', 'responde'); yield 5; return;
      case 'ccmodule_ASR play command': S.note('voz', e(1)); return;
    }
    throw 'SIN_SIMULAR ' + op;
  };
  Sim.pinta = function (c, scr) {                                    // pantalla de 240 x 240
    c.fillStyle = '#05070a'; c.fillRect(0, 0, 240, 240); c.lineWidth = 2;
    scr.forEach(function (d) {
      c.fillStyle = c.strokeStyle = d.c || '#fff'; c.beginPath();
      if (d.k === 'r') { d.f ? c.fillRect(d.x, d.y, d.w, d.h) : c.strokeRect(d.x, d.y, d.w, d.h); }
      else if (d.k === 'c') { c.arc(d.x, d.y, Math.max(0, d.r), 0, 7); d.f ? c.fill() : c.stroke(); }
      else if (d.k === 't') { c.moveTo(d.p[0], d.p[1]); c.lineTo(d.p[2], d.p[3]); c.lineTo(d.p[4], d.p[5]); c.closePath(); d.f ? c.fill() : c.stroke(); }
      else if (d.k === 'l') { c.moveTo(d.p[0], d.p[1]); c.lineTo(d.p[2], d.p[3]); c.stroke(); }
      else if (d.k === 'x') { c.font = '700 ' + 9.4 * d.s + 'px Consolas,Menlo,monospace'; c.textBaseline = 'top'; for (var i = 0; i < d.t.length; i++) c.fillText(d.t[i], d.x + i * 6 * d.s, d.y); }
      else if (d.k === 'led') for (var q = 0; q < 25; q++) { c.fillStyle = d.b >> q & 1 ? '#00ff00' : '#000'; c.fillRect(3 + q % 5 * 47, 3 + Math.floor(q / 5) * 47, 44, 44); }
      else if (d.k === 'big') { c.fillStyle = '#4fe07c'; c.font = '800 190px Consolas,Menlo,monospace'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(d.t, 120, 128); c.textAlign = 'left'; }
    });
  };
  G.CoSim = Sim;

  // ------------------------------------------------------------------ interfaz
  if (typeof document === 'undefined') return;
  var AC = null;
  function monta(box) {
    var d = JSON.parse(box.querySelector('script').textContent), S = new Sim(d.prog, {x: d.x, y: d.y, a: d.a, mat: !!d.img, piezas: d.piezas}), raf = 0, last = 0, son = false, osc = null, gan = null, on = false;
    var mods = {tof: '<label>Distancia <input type="range" data-s="tof" min="10" max="600" value="300"><output>300</output> mm</label>', luz: '<label>Luz <input type="range" data-s="luz" min="0" max="800" value="300"><output>300</output></label>',
      gestos: [['up','arriba'],['down','abajo'],['left','izquierda'],['right','derecha'],['clockwise','círculo']].map(function (g) { return '<button data-g="' + g[0] + '">Mano: ' + g[1] + '</button>'; }).join(''),
      voz: (d.voz || []).map(function (v) { return '<button data-v="' + v[0] + '">«' + v[1] + '»</button>'; }).join('')};
    var mandos = {teclas: [['w', 'W ↑'], ['a', 'A ←'], ['s', 'S ↓'], ['d', 'D →']].map(function (g) { return '<button data-k="' + g[0] + '">' + g[1] + '</button>'; }).join(''),
      senal: [['30037', 'Ir a A1'], ['150103', 'Ir a C2'], ['30169', 'Ir a A3'], ['recoge', 'Recoge'], ['pista', 'Pista'], ['barrera', 'Barrera'], ['falla', 'Falla'], ['gana', 'Gana']].map(function (g) { return '<button data-m="' + g[0] + '">' + g[1] + '</button>'; }).join(''),
      web: ['adelante', 'izquierda', 'derecha', 'atras'].map(function (g) { return '<button data-w="/' + g + '">' + g.toUpperCase() + '</button>'; }).join('')};
    box.insertAdjacentHTML('beforeend', '<div class="sm-g"><div class="sm-mat' + (d.img ? '' : ' sm-mesa') + '">' + (d.img ? '<img src="' + d.img + '" alt="Tapete" draggable="false">' : '<span>Mesa</span>') +
      '<canvas class="sm-ras" width="900" height="600"></canvas><div class="sm-rob" title="Arrástrame"><i></i><i></i><b></b><canvas width="120" height="120"></canvas></div></div>' +
      '<div class="sm-p"><canvas class="sm-scr" width="240" height="240"></canvas><div class="sm-neo" hidden></div><div class="sm-di" hidden></div></div></div>' +
      '<div class="sm-c"><button class="sm-on" data-c="on">Encender</button>' + (mandos[d.mando] || '<button data-b="A">Botón A</button><button data-b="B">Botón B</button><button data-b="A+B">A+B</button>') +
      '<button data-c="iz" title="Girar a mano">↺</button><button data-c="de" title="Girar a mano">↻</button><button data-c="son">Sonido: no</button>' + (d.mod && mods[d.mod] || '') + '</div><p class="sm-e"></p>');
    var mat = box.querySelector('.sm-mat'), rob = box.querySelector('.sm-rob'), big = box.querySelector('.sm-scr').getContext('2d'), peq = rob.querySelector('canvas').getContext('2d'), ras = box.querySelector('.sm-ras').getContext('2d'), est = box.querySelector('.sm-e');
    var pz = (d.piezas || []).map(function (p) { var i = document.createElement('i'); i.className = 'sm-pz'; i.style.backgroundImage = 'url(' + d.img.replace(/[^/]*$/, (p[2].indexOf('_') < 0 ? 'organo_' : '') + p[2] + '.svg') + ')'; mat.insertBefore(i, rob); return i; }); if (pz.length) rob.classList.add('arrastra');
    S.onMat = function () { return this.mat && (!this.alto || d.desliza) && this.x >= 0 && this.x <= 300 && this.y >= 0 && this.y <= 200; };
    function vista() {
      pz.forEach(function (i, k) { i.style.left = S.piezas[k][0] / 3 + '%'; i.style.top = S.piezas[k][1] / 2 + '%'; });
      rob.style.left = S.x / 3 + '%'; rob.style.top = S.y / 2 + '%'; rob.style.transform = 'translate(-50%,-50%) rotate(' + (180 - S.a) + 'deg)' + (S.alto ? ' scale(1.15)' : '');
      Sim.pinta(big, S.scr); peq.save(); peq.scale(.5, .5); Sim.pinta(peq, S.scr); peq.restore(); rob.classList.toggle('abierta', S.grip > 20); rob.classList.toggle('pinza', d.mod === 'pinza');
      var n = box.querySelector('.sm-neo'); n.hidden = !S.neo; if (S.neo) { if (n.children.length !== 48) n.innerHTML = Array(49).join('<i></i>'); S.neo.forEach(function (c, i) { n.children[i].style.background = c; }); }
      var q = box.querySelector('.sm-di'); q.hidden = !S.say; q.textContent = S.say;
      est.textContent = (d.img ? 'X ' + Math.round(S.x) + '   Y ' + Math.round(S.y) + '   ' + Math.round(S.a) % 360 + '°' : 'Sin tapete') + (S.error ? '   Error: ' + S.error : '');
      if (son && AC) { if (!osc) { osc = AC.createOscillator(); gan = AC.createGain(); osc.type = 'square'; osc.connect(gan); gan.connect(AC.destination); gan.gain.value = 0; osc.start(); } if (S.freq) osc.frequency.value = Math.min(8000, S.freq); gan.gain.value = S.freq ? .04 : 0; }
      else if (gan) gan.gain.value = 0;
    }
    function bucle(t) {
      if (!box.isConnected || (box.closest('details') && !box.closest('details').open)) { apaga(); return; }
      var dt = Math.min(60, Math.max(1, t - last)); last = t; var x = S.x, y = S.y; S.step(dt);
      if ((x !== S.x || y !== S.y) && !S.alto) { ras.strokeStyle = 'rgba(240,86,58,.75)'; ras.lineWidth = 5; ras.lineCap = 'round'; ras.beginPath(); ras.moveTo(x * 3, y * 3); ras.lineTo(S.x * 3, S.y * 3); ras.stroke(); }
      if (!d.img) { S.x = Math.max(14, Math.min(286, S.x)); S.y = Math.max(14, Math.min(186, S.y)); }
      vista(); raf = requestAnimationFrame(bucle);
    }
    function apaga() { cancelAnimationFrame(raf); on = false; if (gan) gan.gain.value = 0; box.querySelector('.sm-on').textContent = 'Encender'; }
    function enciende() {
      var x = S.x, y = S.y, g = S.a; if (on) { x = d.x; y = d.y; g = d.a; }
      S.reset(); S.x = x; S.y = y; S.a = g; ras.clearRect(0, 0, 900, 600); on = true; S.start();
      box.querySelector('.sm-on').textContent = 'Reiniciar'; last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(bucle);
    }
    var bot = box.querySelector('.sm-c');
    bot.addEventListener('pointerdown', function (ev) { var b = ev.target.closest('[data-b]'); if (!b) return; if (!on) enciende(); if (b.dataset.b.length === 1) S.btn[b.dataset.b] = true; S.press(b.dataset.b); });
    document.addEventListener('pointerup', function () { S.btn = {}; });
    if (d.mando === 'teclas') {                                       // cada tecla envía su letra, y al soltarla la letra con «-up»
      var bajas = {}, baja = function (k) { if (bajas[k]) return; bajas[k] = true; if (!on) enciende(); S.fire('whenBroadcastReceived', k); }, sube = function (k) { if (!bajas[k]) return; delete bajas[k]; S.fire('whenBroadcastReceived', k + '-up'); };
      var todas = function () { Object.keys(bajas).forEach(sube); }, vale = function (ev) { return !ev.ctrlKey && !ev.metaKey && !ev.altKey && 'wasd'.indexOf(ev.key) >= 0 && ev.key.length === 1 && !/INPUT|SELECT|TEXTAREA/.test(ev.target.tagName) && !(box.closest('details') && !box.closest('details').open); };
      bot.addEventListener('pointerdown', function (ev) { var b = ev.target.closest('[data-k]'); if (b) baja(b.dataset.k); });
      document.addEventListener('pointerup', todas); document.addEventListener('pointercancel', todas); G.addEventListener('blur', todas);
      document.addEventListener('keydown', function (ev) { if (vale(ev)) baja(ev.key); }); document.addEventListener('keyup', function (ev) { if (ev.key) sube(ev.key); });
    }
    bot.addEventListener('click', function (ev) { var b = ev.target.closest('[data-m]'); if (!b) return; if (!on) enciende(); S.msg = b.dataset.m; S.fire('whenBroadcastReceived', S.msg); });
    bot.addEventListener('click', function (ev) { var b = ev.target.closest('[data-w]'); if (!b) return; if (!on) enciende(); S.req = b.dataset.w; });
    bot.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return; var c = b.dataset.c;
      if (c === 'on') enciende(); if (c === 'iz') S.a = norm(S.a + 30); if (c === 'de') S.a = norm(S.a - 30);
      if (c === 'son') { son = !son; if (son && !AC) AC = new (G.AudioContext || G.webkitAudioContext)(); b.textContent = 'Sonido: ' + (son ? 'sí' : 'no'); }
      if (b.dataset.g) S.gest = b.dataset.g; if (b.dataset.v) S.asr = +b.dataset.v; if (!on) vista();
    });
    box.querySelectorAll('[data-s]').forEach(function (r) { r.oninput = function () { S.sens[r.dataset.s] = +r.value; r.parentNode.querySelector('output').textContent = r.value; }; });
    rob.addEventListener('pointerdown', function (ev) { ev.preventDefault(); rob.setPointerCapture(ev.pointerId); S.alto = true; if (!on) vista(); });
    rob.addEventListener('pointermove', function (ev) { if (!S.alto) return; var q = mat.getBoundingClientRect(); S.x = Math.max(0, Math.min(300, (ev.clientX - q.left) / q.width * 300)); S.y = Math.max(0, Math.min(200, (ev.clientY - q.top) / q.height * 200)); if (!on) vista(); });
    rob.addEventListener('pointerup', function () { S.alto = false; if (!on) vista(); });
    vista(); box._sim = S;
  }
  document.querySelectorAll('.simu').forEach(function (b) {
    var det = b.closest('details'); if (!det || det.open) { monta(b); return; }
    det.addEventListener('toggle', function () { if (det.open && !b._sim) monta(b); });
  });
})(typeof window !== 'undefined' ? window : globalThis);
