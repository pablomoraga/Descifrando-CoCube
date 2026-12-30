/* «Mar de coordenadas»: hundir la flota con dos CoCube. Cada equipo programa su robot con bloques o con órdenes de Python. */
(function (G) {
  'use strict'; var VER = ['aigua', 'tocat', 'enfonsat'], CARA = {turno: 'torn', agua: 'aigua', tocado: 'tocat', hundido: 'enfonsat', gana: 'guanya', pierde: 'perd', flota: 'flota'};
  // ------------------------------------------------------------------ el mar (igual que el tapete: 6 columnas y 5 filas de 36 de lado)
  var COL = 'ABCDEF', NC = 6, NF = 5, X0 = 84, Y0 = 16, L = 36, PUERTO = [44, 106];
  var ENERGIA = 4, ALCANCE = 2, COSTE = {avanza: 1, dispara: 2, sonar: 1, empuja: 2};
  var TIPOS = [['crucero', 3], ['fragata', 2], ['fragata', 2], ['lancha', 1], ['lancha', 1]];
  var DIR = {90: [1, 0], 0: [0, 1], 270: [-1, 0], 180: [0, -1]};     // ángulo de CoCube: 0 hacia abajo, 90 a la derecha
  function cx(i) { return i < 0 ? PUERTO[0] : X0 + L / 2 + L * i; }
  function cy(j) { return Y0 + L / 2 + L * j; }
  function nom(i, j) { return i < 0 ? 'el port' : COL[i] + (j + 1); }
  function lee(s) { var m = /^\s*([a-f])\s*([1-5])\s*$/i.exec(String(s)); return m ? [COL.indexOf(m[1].toUpperCase()), +m[2] - 1] : null; }
  function dentro(i, j) { return i >= 0 && i < NC && j >= 0 && j < NF; }
  function Fallo(m, l) { this.message = m; this.linea = l; }

  function Mar(barcos) { this.barcos = barcos || []; this.barcos.forEach(function (b) { if (!b.tocado) b.tocado = []; for (var k = 0; k < b.t; k++) b.tocado[k] = !!b.tocado[k]; }); }
  var M = Mar.prototype;
  M.casillas = function (b) { var r = []; for (var k = 0; k < b.t; k++) r.push(b.h ? [b.i + k, b.j] : [b.i, b.j + k]); return r; };
  M.en = function (i, j) {
    for (var n = 0; n < this.barcos.length; n++) { var c = this.casillas(this.barcos[n]); for (var k = 0; k < c.length; k++) if (c[k][0] === i && c[k][1] === j) return {b: this.barcos[n], n: n, k: k}; }
    return null;
  };
  M.error = function () {                                              // '' si la flota está bien colocada
    var occ = {}, libres = NC * NF;
    for (var n = 0; n < this.barcos.length; n++) {
      var b = this.barcos[n], c = this.casillas(b);
      for (var k = 0; k < c.length; k++) {
        var i = c[k][0], j = c[k][1];
        if (!dentro(i, j)) return 'Un vaixell surt del mar.';
        if (i === 0 && j === 2) return 'Deixa lliure A3: és la sortida del port.';
        for (var a = -1; a <= 1; a++) for (var d = -1; d <= 1; d++) if (occ[(i + a) + ',' + (j + d)] !== undefined) return 'Hi ha dos vaixells tocant-se a ' + nom(i, j) + '. Hi ha d’haver aigua entre ells, també en diagonal.';
      }
      c.forEach(function (q) { occ[q[0] + ',' + q[1]] = n; libres--; });
    }
    var v = {'0,2': 1}, cola = [[0, 2]], vistas = 1;                    // el robot tiene que poder llegar a toda el agua desde A3
    while (cola.length) {
      var q = cola.pop();
      [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var a = q[0] + d[0], b = q[1] + d[1], k = a + ',' + b; if (dentro(a, b) && !v[k] && occ[k] === undefined) { v[k] = 1; vistas++; cola.push([a, b]); } });
    }
    return vistas === libres ? '' : 'Hi ha aigua tancada entre els vaixells: el robot no hi podria arribar.';
  };
  M.recibe = function (i, j) {
    var e = this.en(i, j); if (!e) return {r: 0};
    e.b.tocado[e.k] = true; var h = e.b.tocado.every(Boolean);
    return {r: h ? 2 : 1, t: e.b.t, fin: h && this.barcos.every(function (b) { return b.tocado.every(Boolean); })};
  };
  M.eco = function (i, j) { var c = 0; for (var a = i - 1; a <= i + 1; a++) for (var b = j - 1; b <= j + 1; b++) if (dentro(a, b) && this.en(a, b)) c++; return c; };
  M.copia = function () { return new Mar(JSON.parse(JSON.stringify(this.barcos))); };
  Mar.azar = function (azar) {
    azar = azar || Math.random;
    for (;;) {
      var m = new Mar(TIPOS.map(function (t) { var h = azar() < .5; return {n: t[0], t: t[1], h: h, i: Math.floor(azar() * (h ? NC - t[1] + 1 : NC)), j: Math.floor(azar() * (h ? NF : NF - t[1] + 1))}; }));
      if (!m.error()) return m;
    }
  };
  function codifica(r) { return r.r + 10 * (r.t || 0) + (r.fin ? 100 : 0); }
  function decodifica(v) { return {r: v % 10, t: Math.floor(v / 10) % 10, fin: v >= 100}; }
  var PALABRA = ['agua', 'tocado', 'hundido'];

  // ------------------------------------------------------------------ partida de un equipo
  // rival: {tiro(i, j), sonar(i, j), turno()} con promesas. robot: {ve, mira, empuja, cara} o null.
  function Partida(mar, rival, robot) {
    this.mar = mar; this.rival = rival; this.robot = robot; this.rob = {i: -1, j: 2, a: 90}; this.energia = 0; this.miTurno = false;
    this.tiros = {}; this.recibidos = {}; this.sonares = []; this.hundidos = 0; this.fin = ''; this.turnos = 0; this.oye = function () {}; this.dibuja = function () {};
  }
  var P = Partida.prototype;
  P.gasta = function (acc) {
    if (!this.miTurno) throw new Fallo('Espereu que sigui el vostre torn.');
    if (this.fin) throw new Fallo('La partida s’ha acabat.');
    if (this.energia < COSTE[acc]) throw new Fallo('No queda energia per ' + {avanza: 'avançar', dispara: 'disparar', sonar: 'fer servir el sonar', empuja: 'empènyer'}[acc] + ' (costa ' + COSTE[acc] + '). El programa s’atura aquí.', null);
    this.energia -= COSTE[acc];
  };
  P.alMar = function (que) { if (this.rob.i < 0) throw new Fallo('Des del port no es pot ' + que + ': sortiu abans al mar amb avanca(1).'); };
  P.mueve = async function () { this.dibuja(); if (this.robot) await this.robot.ve(cx(this.rob.i), cy(this.rob.j)); else await espera(450); };
  P.avanza = async function (n) {
    n = n === undefined ? 1 : n;
    if (typeof n !== 'number' || n < 1 || n % 1) throw new Fallo('avanca necessita un nombre enter de caselles, per exemple avanca(2).');
    for (var k = 0; k < n; k++) {
      var r = this.rob, d = DIR[r.a], i = r.i + d[0], j = r.j + d[1];
      if (r.i < 0) { if (r.a !== 90) throw new Fallo('Des del port només se surt cap a la dreta, a A3. Gira fins a mirar al mar.'); i = 0; j = 2; }
      else if (i < 0 && j === 2) i = -1;
      else if (!dentro(i, j)) throw new Fallo('Sortiries del mar des de ' + nom(r.i, r.j) + '.');
      if (i >= 0 && this.mar.en(i, j)) throw new Fallo('Xoc! A ' + nom(i, j) + ' hi ha un vaixell vostre.');
      this.gasta('avanza'); r.i = i; r.j = j; await this.mueve();
    }
  };
  P.gira = async function (izq) { this.rob.a = (this.rob.a + (izq ? 90 : 270)) % 360; this.dibuja(); if (this.robot) await this.robot.mira(this.rob.a); else await espera(300); };
  P.dispara = async function (c) {
    var p = lee(c), r = this.rob;
    if (!p) throw new Fallo('Escriu la casella entre cometes, per exemple dispara("C4").');
    this.alMar('disparar');
    if (Math.max(Math.abs(p[0] - r.i), Math.abs(p[1] - r.j)) > ALCANCE) throw new Fallo(nom(p[0], p[1]) + ' és fora d’abast: des de ' + nom(r.i, r.j) + ' el canó arriba a 2 caselles.');
    if (this.tiros[p]) throw new Fallo('Ja havíeu disparat a ' + nom(p[0], p[1]) + '.');
    this.gasta('dispara'); this.oye('Tret a ' + nom(p[0], p[1]) + '…', 'tiro');
    var res = await this.rival.tiro(p[0], p[1]); this.tiros[p] = res;
    if (res.r === 2) { this.hunde(p); this.hundidos++; }
    this.oye(nom(p[0], p[1]) + ': ' + VER[res.r] + '!' + (res.r === 2 && res.t ? ' Era un vaixell de ' + res.t + (res.t > 1 ? ' caselles.' : ' casella.') : ''), PALABRA[res.r]);
    if (res.fin) { this.fin = 'gana'; if (this.robot) this.robot.cara('gana'); }
    this.dibuja(); return PALABRA[res.r];
  };
  P.hunde = function (p) {                                             // marca como hundidas las casillas tocadas que están unidas a p
    var T = this.tiros, cola = [p], v = {};
    while (cola.length) { var q = cola.pop(); if (v[q]) continue; v[q] = 1; T[q].r = 2; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var n = [q[0] + d[0], q[1] + d[1]]; if (T[n] && T[n].r === 1) cola.push(n); }); }
  };
  P.sonar = async function () {
    this.alMar('fer servir el sonar'); this.gasta('sonar');
    var r = this.rob, n = await this.rival.sonar(r.i, r.j); this.sonares.push({i: r.i, j: r.j, n: n});
    this.oye('Sonar a ' + nom(r.i, r.j) + ': ' + n + (n === 1 ? ' casella' : ' caselles') + ' amb vaixell al voltant.', 'sonar'); this.dibuja(); return n;
  };
  P.delante = function () { var d = DIR[this.rob.a]; return [this.rob.i + d[0], this.rob.j + d[1]]; };
  P.empuja = async function () {
    this.alMar('empènyer'); var d = DIR[this.rob.a], f = this.delante(), e = dentro(f[0], f[1]) && this.mar.en(f[0], f[1]), z = [f[0] + d[0], f[1] + d[1]];
    if (!e || e.b.t !== 1) throw new Fallo('Davant del robot no hi ha cap llanxa.');
    if (e.b.tocado[0]) throw new Fallo('Aquesta llanxa està enfonsada.');
    if (!dentro(z[0], z[1]) || (z[0] === 0 && z[1] === 2)) throw new Fallo('La llanxa no pot anar a ' + (dentro(z[0], z[1]) ? 'A3' : 'fora del mar') + '.');
    var b = e.b, antes = [b.i, b.j]; b.i = z[0]; b.j = z[1];
    var err = this.mar.error(); if (err) { b.i = antes[0]; b.j = antes[1]; throw new Fallo('La llanxa no pot anar a ' + nom(z[0], z[1]) + '. ' + err); }
    b.i = antes[0]; b.j = antes[1]; this.gasta('empuja'); b.i = z[0]; b.j = z[1]; this.rob.i = f[0]; this.rob.j = f[1];
    this.oye('Llanxa empesa a ' + nom(z[0], z[1]) + '. Comproveu al tapet que ha quedat a la seva casella.', 'emp'); this.dibuja();
    if (this.robot) await this.robot.empuja(); else await espera(600);
  };
  P.empieza = function () { this.miTurno = true; this.energia = ENERGIA; this.turnos++; if (this.robot) this.robot.cara('turno'); this.dibuja(); };
  P.pasa = async function () { if (!this.miTurno) return; this.miTurno = false; this.energia = 0; this.dibuja(); if (!this.fin) await this.rival.turno(); };
  P.recibeTiro = function (i, j) {
    var r = this.mar.recibe(i, j); this.recibidos[[i, j]] = r.r;
    if (r.fin) this.fin = 'pierde';
    if (this.robot) this.robot.cara(r.fin ? 'pierde' : PALABRA[r.r]);
    this.oye('L’altre equip dispara a ' + nom(i, j) + ': ' + VER[r.r] + '.', 'rival'); this.dibuja(); return r;
  };
  P.recibeSonar = function (i, j) { this.oye('L’altre equip fa servir el sonar a ' + nom(i, j) + '.', 'rival'); return this.mar.eco(i, j); };
  function espera(ms) { return new Promise(function (ok) { setTimeout(ok, ms); }); }

  // ------------------------------------------------------------------ Python (una parte pequeña)
  var CLAVES = ['if', 'elif', 'else', 'for', 'in', 'while', 'and', 'or', 'not', 'True', 'False', 'pass', 'break', 'def', 'return', 'import'];
  function fichas(src) {
    var out = [], pila = [0], re = /\s*(?:(\d+(?:\.\d+)?)|"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'|([A-Za-z_À-ſ][\wÀ-ſ]*)|(==|!=|<=|>=|\/\/|[-+*\/%<>=(),:])|(#.*))/y;
    src.replace(/\t/g, '    ').split('\n').forEach(function (s, n) {
      s = s.replace(/\r$/, ''); if (!s.trim() || /^\s*#/.test(s)) return;
      var l = n + 1, ind = /^ */.exec(s)[0].length;
      if (ind > pila[pila.length - 1]) { pila.push(ind); out.push({t: 'IND', l: l}); }
      while (ind < pila[pila.length - 1]) { pila.pop(); out.push({t: 'DED', l: l}); if (ind > pila[pila.length - 1]) throw new Fallo('El sagnat no quadra amb les línies de dalt.', l); }
      re.lastIndex = ind;
      while (re.lastIndex < s.length) {
        if (/^\s*$/.test(s.slice(re.lastIndex))) break;
        var p = re.lastIndex, m = re.exec(s);
        if (!m || m.index !== p) throw new Fallo('No entenc «' + s.slice(p).trim().slice(0, 12) + '».', l);
        if (m[1]) out.push({t: 'num', v: +m[1], l: l}); else if (m[2] !== undefined || m[3] !== undefined) out.push({t: 'str', v: (m[2] !== undefined ? m[2] : m[3]).replace(/\\(.)/g, '$1'), l: l});
        else if (m[4]) out.push({t: CLAVES.indexOf(m[4]) >= 0 ? m[4] : 'id', v: m[4], l: l}); else if (m[5]) out.push({t: m[5], l: l});
      }
      out.push({t: 'NL', l: l});
    });
    while (pila.length > 1) { pila.pop(); out.push({t: 'DED'}); }
    out.push({t: 'EOF'}); return out;
  }
  function analiza(src) {
    var T = fichas(src), k = 0;
    function mira(t) { return T[k].t === t; }
    function toma(t, que) { if (T[k].t !== t) throw new Fallo('Falta ' + (que || '«' + t + '»') + '.', T[k].l || (T[k - 1] && T[k - 1].l)); return T[k++]; }
    function bloque() { toma('NL'); toma('IND', 'sagnat (quatre espais) a la línia de sota'); var r = []; while (!mira('DED') && !mira('EOF')) r.push(sent()); toma('DED'); return r; }
    function sent() {
      var t = T[k], l = t.l;
      if (t.t === 'if') { k++; var c = expr(); toma(':'); var b = bloque(), e = []; if (mira('elif')) { T[k].t = 'if'; e = [sent()]; } else if (mira('else')) { k++; toma(':'); e = bloque(); } return {k: 'if', c: c, b: b, e: e, l: l}; }
      if (t.t === 'for') { k++; var v = toma('id', 'un nom després de for').v; toma('in'); var it = expr(); toma(':'); return {k: 'for', v: v, it: it, b: bloque(), l: l}; }
      if (t.t === 'while') { k++; var w = expr(); toma(':'); return {k: 'while', c: w, b: bloque(), l: l}; }
      if (t.t === 'def' || t.t === 'return' || t.t === 'import') throw new Fallo('«' + t.v + '» no es fa servir en aquest joc.', l);
      var s;
      if (t.t === 'pass') { k++; s = {k: 'pass', l: l}; } else if (t.t === 'break') { k++; s = {k: 'break', l: l}; }
      else if (t.t === 'id' && T[k + 1].t === '=') { k += 2; s = {k: 'set', v: t.v, e: expr(), l: l}; }
      else s = {k: 'expr', e: expr(), l: l};
      if (mira('EOF')) return s; toma('NL', 'el final de la línia'); return s;
    }
    var NIV = [['or'], ['and'], ['==', '!=', '<', '>', '<=', '>='], ['+', '-'], ['*', '/', '//', '%']];
    function expr(n) {
      n = n || 0; if (n === NIV.length) return una();
      var a = expr(n + 1);
      while (NIV[n].indexOf(T[k].t) >= 0) { var o = T[k++].t; a = {k: 'op', o: o, a: a, b: expr(n + 1)}; }
      return a;
    }
    function una() {
      var t = T[k++];
      if (t.t === 'not') return {k: 'not', a: expr(2)};
      if (t.t === '-') return {k: 'op', o: '-', a: {k: 'num', v: 0}, b: una()};
      if (t.t === 'num' || t.t === 'str') return {k: t.t, v: t.v};
      if (t.t === 'True' || t.t === 'False') return {k: 'num', v: t.t === 'True'};
      if (t.t === '(') { var e = expr(); toma(')'); return e; }
      if (t.t === 'id') {
        if (!mira('(')) return {k: 'var', v: t.v, l: t.l};
        k++; var a = []; while (!mira(')')) { a.push(expr()); if (!mira(')')) toma(',', 'una coma o «)»'); } k++;
        return {k: 'call', f: t.v, a: a, l: t.l};
      }
      throw new Fallo(t.t === 'NL' || t.t === 'EOF' ? 'La línia està sense acabar.' : 'No esperava «' + (t.v !== undefined ? t.v : t.t) + '».', t.l);
    }
    var r = []; while (!mira('EOF')) { if (mira('NL')) { k++; continue; } if (mira('IND')) throw new Fallo('Aquesta línia no hauria de portar sagnat.', T[k].l); r.push(sent()); }
    return r;
  }
  var CORTA = {};
  async function ejecuta(prog, J, escribe) {
    var vars = {}, n = 0;
    var F = {
      avanca: function (a) { return J.avanza(a); }, gira_esquerra: function () { return J.gira(true); }, gira_dreta: function () { return J.gira(false); },
      dispara: function (c) { return J.dispara(c); }, sonar: function () { return J.sonar(); }, empeny: function () { return J.empuja(); },
      casella: function () { return J.rob.i < 0 ? 'port' : nom(J.rob.i, J.rob.j); }, energia: function () { return J.energia; },
      print: function () { escribe([].slice.call(arguments).map(texto).join(' ')); }, range: function (a, b) { if (b === undefined) { b = a; a = 0; } var r = []; for (var i = a; i < b && r.length < 500; i++) r.push(i); return r; },
      str: texto, int: function (x) { var v = parseInt(x, 10); if (isNaN(v)) throw new Fallo('No puc convertir «' + x + '» en nombre.'); return v; }, abs: Math.abs, min: Math.min, max: Math.max, len: function (x) { return x.length; }
    };
    function texto(x) { return x === true ? 'True' : x === false ? 'False' : String(x); }
    async function val(e) {
      switch (e.k) {
        case 'num': case 'str': return e.v;
        case 'var': if (!(e.v in vars)) throw new Fallo(F[e.v] ? 'A «' + e.v + '» li falten els parèntesis: ' + e.v + '()' : 'No conec «' + e.v + '».', e.l); return vars[e.v];
        case 'not': return !(await val(e.a));
        case 'call':
          if (!F[e.f]) throw new Fallo('No conec l’ordre «' + e.f + '». Mira la llista d’ordres.', e.l);
          var a = []; for (var i = 0; i < e.a.length; i++) a.push(await val(e.a[i]));
          return await F[e.f].apply(null, a);
        case 'op':
          if (e.o === 'and') return (await val(e.a)) && (await val(e.b));
          if (e.o === 'or') return (await val(e.a)) || (await val(e.b));
          var x = await val(e.a), y = await val(e.b);
          switch (e.o) {
            case '+': if ((typeof x === 'string') !== (typeof y === 'string')) throw new Fallo('Per unir text i nombres fes servir str(): "C" + str(4).'); return x + y;
            case '-': return x - y; case '*': return x * y; case '/': return x / y; case '//': return Math.floor(x / y); case '%': return x % y;
            case '==': return x === y; case '!=': return x !== y; case '<': return x < y; case '>': return x > y; case '<=': return x <= y; case '>=': return x >= y;
          }
      }
    }
    async function corre(lista) {
      for (var i = 0; i < lista.length; i++) {
        var s = lista[i];
        if (++n > 2000) throw new Fallo('El programa fa massa voltes.', s.l);
        try {
          if (s.k === 'expr') await val(s.e); else if (s.k === 'set') vars[s.v] = await val(s.e);
          else if (s.k === 'break') return CORTA;
          else if (s.k === 'if') { if (await corre((await val(s.c)) ? s.b : s.e) === CORTA) return CORTA; }
          else if (s.k === 'for') {
            var it = await val(s.it); if (typeof it === 'number') throw new Fallo('Per repetir, fes servir range: for i in range(' + it + '):', s.l);
            for (var q = 0; q < it.length; q++) { vars[s.v] = it[q]; if (await corre(s.b) === CORTA) break; }
          } else if (s.k === 'while') { while (await val(s.c)) { if (++n > 2000) throw new Fallo('El programa fa massa voltes.', s.l); if (await corre(s.b) === CORTA) break; } }
        } catch (err) { if (err instanceof Fallo && err.linea === undefined) err.linea = s.l; throw err; }
      }
    }
    await corre(prog);
  }

  // ------------------------------------------------------------------ bloques: lista de órdenes que se traduce a Python y al revés
  function aPython(lista, ind) {
    ind = ind || ''; var r = [];
    lista.forEach(function (b) {
      if (b.k === 'avanza') r.push(ind + 'avanca(' + b.n + ')');
      else if (b.k === 'gira') r.push(ind + (b.d === 'izquierda' ? 'gira_esquerra' : 'gira_dreta') + '()');
      else if (b.k === 'dispara') r.push(ind + 'dispara("' + b.c + '")');
      else if (b.k === 'sonar') r.push(ind + 'print(sonar())');
      else if (b.k === 'empuja') r.push(ind + 'empeny()');
      else if (b.k === 'repite') { r.push(ind + 'for i in range(' + b.n + '):'); r.push(b.b.length ? aPython(b.b, ind + '    ') : ind + '    pass'); }
      else if (b.k === 'si') {
        r.push(ind + 'if sonar() ' + b.o + ' ' + b.n + ':'); r.push(b.b.length ? aPython(b.b, ind + '    ') : ind + '    pass');
        if (b.s.length) { r.push(ind + 'else:'); r.push(aPython(b.s, ind + '    ')); }
      }
    });
    return r.join('\n');
  }
  function aBloques(prog) {                                            // null si el programa usa algo que no tiene bloque
    var r = [];
    for (var x = 0; x < prog.length; x++) {
      var s = prog[x], e = s.e, c = s.k === 'expr' && e.k === 'call' ? e : null, a = c && c.a;
      if (s.k === 'pass') continue;
      if (c && c.f === 'avanca' && (a.length === 0 || (a.length === 1 && a[0].k === 'num'))) r.push({k: 'avanza', n: a.length ? a[0].v : 1});
      else if (c && (c.f === 'gira_esquerra' || c.f === 'gira_dreta') && !a.length) r.push({k: 'gira', d: c.f === 'gira_esquerra' ? 'izquierda' : 'derecha'});
      else if (c && c.f === 'dispara' && a.length === 1 && a[0].k === 'str' && lee(a[0].v)) r.push({k: 'dispara', c: a[0].v.toUpperCase().replace(/\s/g, '')});
      else if (c && c.f === 'empeny' && !a.length) r.push({k: 'empuja'});
      else if (c && ((c.f === 'sonar' && !a.length) || (c.f === 'print' && a.length === 1 && a[0].k === 'call' && a[0].f === 'sonar' && !a[0].a.length))) r.push({k: 'sonar'});
      else if (s.k === 'for' && s.it.k === 'call' && s.it.f === 'range' && s.it.a.length === 1 && s.it.a[0].k === 'num') { var b = aBloques(s.b); if (!b) return null; r.push({k: 'repite', n: s.it.a[0].v, b: b}); }
      else if (s.k === 'if' && s.c.k === 'op' && ['>', '<', '=='].indexOf(s.c.o) >= 0 && s.c.a.k === 'call' && s.c.a.f === 'sonar' && !s.c.a.a.length && s.c.b.k === 'num') {
        var si = aBloques(s.b), no = aBloques(s.e); if (!si || !no) return null; r.push({k: 'si', o: s.c.o, n: s.c.b.v, b: si, s: no});
      } else return null;
    }
    return r;
  }

  // ------------------------------------------------------------------ mensajes entre equipos: cada mensaje lleva un número de orden y espera confirmación
  function Enlace(crudo) { this.crudo = crudo; this.seq = 1 + Math.floor(Math.random() * 900); this.ult = -1; this.cola = Promise.resolve(); this.oye = null; this.conf = null; }
  Enlace.prototype.envia = function (t, v, sinFin) {
    var E = this, p = this.cola.then(function () {
      return new Promise(function (ok, mal) {
        var s = E.seq = E.seq % 999 + 1, veces = 0, id;
        E.conf = function (k) { if (k === s) { clearInterval(id); E.conf = null; ok(); } };
        function manda() { if (!sinFin && ++veces > 12) { clearInterval(id); E.conf = null; mal(new Error('sin respuesta')); return; } E.crudo(t, s * 1000 + v); }
        id = setInterval(manda, 1300); manda();
      });
    });
    this.cola = p.catch(function () {}); return p;
  };
  Enlace.prototype.llega = function (t, num) {
    if (t === 'k') { if (this.conf) this.conf(num); return; }
    var s = Math.floor(num / 1000), v = num % 1000; this.crudo('k', s);
    if (s === this.ult) return; this.ult = s; if (this.oye) this.oye(t, v);
  };
  function idx(i, j) { return i * 10 + j; }
  // Otro equipo, por radio o en otra pestaña. Mensajes: h hola, t disparo, r resultado, s sonar, e eco, u vuestro turno
  function Remoto(enlace) {
    var R = this; this.E = enlace; this.pide = null; this.J = null; this.yo = 1 + Math.floor(Math.random() * 998); this.suyo = 0; this.alEmpezar = null; this.alFallar = function () {};
    enlace.oye = function (t, v) {
      if (R.pide && R.pide.t === t) { var p = R.pide; R.pide = null; p.ok(v); return; }
      if (t === 'h') { R.suyo = v; R.decide(); return; }
      if (!R.J) return;
      if (t === 't') R.manda('r', codifica(R.J.recibeTiro(Math.floor(v / 10), v % 10)));
      else if (t === 's') R.manda('e', R.J.recibeSonar(Math.floor(v / 10), v % 10));
      else if (t === 'u') R.J.empieza();
    };
  }
  Remoto.prototype.manda = function (t, v, sinFin) { var R = this; return this.E.envia(t, v, sinFin).catch(function (e) { R.alFallar(); throw e; }); };
  Remoto.prototype.pregunta = function (t, v, resp) {
    var R = this; return new Promise(function (ok, mal) {
      var tm = setTimeout(function () { R.pide = null; R.alFallar(); mal(new Fallo('L’altre equip no contesta. Comproveu que el seu robot continua engegat i connectat.')); }, 45000);
      R.pide = {t: resp, ok: function (x) { clearTimeout(tm); ok(x); }};
      R.manda(t, v).catch(function () { clearTimeout(tm); R.pide = null; mal(new Fallo('El missatge no arriba a l’altre equip. Comproveu que els dos robots tenen el mateix grup de ràdio.')); });
    });
  };
  Remoto.prototype.hola = function () { this.manda('h', this.yo, true); this.decide(); };
  Remoto.prototype.decide = function () {
    if (!this.suyo || !this.alEmpezar) return;
    if (this.suyo === this.yo) { this.yo = this.yo % 998 + 1; this.suyo = 0; this.manda('h', this.yo, true); return; }
    var f = this.alEmpezar; this.alEmpezar = null; f(this.yo < this.suyo);
  };
  Remoto.prototype.tiro = function (i, j) { return this.pregunta('t', idx(i, j), 'r').then(decodifica); };
  Remoto.prototype.sonar = function (i, j) { return this.pregunta('s', idx(i, j), 'e'); };
  Remoto.prototype.turno = function () { return this.manda('u', 0); };

  // El ordenador: dispara una vez por turno; si toca un barco, sigue por sus vecinas.
  function Ordenador(azar) { this.azar = azar || Math.random; this.mar = Mar.azar(this.azar); this.J = null; this.hechos = {}; this.pend = []; this.pausa = 1200; }
  Ordenador.prototype.tiro = function (i, j) { var M = this.mar; return espera(500).then(function () { return M.recibe(i, j); }); };
  Ordenador.prototype.sonar = function (i, j) { var M = this.mar; return espera(400).then(function () { return M.eco(i, j); }); };
  Ordenador.prototype.elige = function () {
    var H = this.hechos, z = this.azar, libre = function (p) { return dentro(p[0], p[1]) && H[p] === undefined; };
    var toc = this.pend.filter(function (p) { return H[p] === 1; }), cand = [];
    if (toc.length) {
      var linea = toc.length > 1 ? (toc[0][0] === toc[1][0] ? 'v' : 'h') : '';
      toc.forEach(function (p) { [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { if (linea === 'h' && d[1]) return; if (linea === 'v' && d[0]) return; var q = [p[0] + d[0], p[1] + d[1]]; if (libre(q)) cand.push(q); }); });
    }
    if (!cand.length) for (var i = 0; i < NC; i++) for (var j = 0; j < NF; j++) if (H[[i, j]] === undefined && (i + j) % 2 === 0 && !this.cerca([i, j])) cand.push([i, j]);
    if (!cand.length) for (i = 0; i < NC; i++) for (j = 0; j < NF; j++) if (H[[i, j]] === undefined && !this.cerca([i, j])) cand.push([i, j]);
    if (!cand.length) for (i = 0; i < NC; i++) for (j = 0; j < NF; j++) if (H[[i, j]] === undefined) cand.push([i, j]);
    return cand[Math.floor(z() * cand.length)];
  };
  Ordenador.prototype.cerca = function (p) { for (var a = -1; a <= 1; a++) for (var b = -1; b <= 1; b++) if (this.hechos[[p[0] + a, p[1] + b]] === 2) return true; return false; };
  Ordenador.prototype.turno = function () {
    var O = this; return espera(this.pausa).then(function () {
      var p = O.elige(), r = O.J.recibeTiro(p[0], p[1]); O.hechos[p] = r.r;
      if (r.r === 1) O.pend.push(p);
      if (r.r === 2) { var v = O.pend.concat([p]); v.forEach(function (q) { O.hechos[q] = 2; }); O.pend = []; }
      if (!O.J.fin) return espera(O.pausa).then(function () { O.J.empieza(); });
    });
  };

  G.Flota = {Mar: Mar, Partida: Partida, Ordenador: Ordenador, Remoto: Remoto, Enlace: Enlace, analiza: analiza, ejecuta: ejecuta, aPython: aPython, aBloques: aBloques, Fallo: Fallo,
    nom: nom, lee: lee, cx: cx, cy: cy, codifica: codifica, decodifica: decodifica, TIPOS: TIPOS, ENERGIA: ENERGIA, COSTE: COSTE};
  if (typeof document === 'undefined' || !document.getElementById('flota')) return;

  // ------------------------------------------------------------------ robot por Bluetooth (mensajes de MicroBlocks)
  var SERV = 'bb37a001-b922-4018-8e74-e14824b3a638', RX = 'bb37a002-b922-4018-8e74-e14824b3a638', TX = 'bb37a003-b922-4018-8e74-e14824b3a638';
  function Robot() { this.ok = false; this.cola = Promise.resolve(); this.buf = []; this.esperaEn = null; this.radio = null; this.alCortar = function () {}; }
  Robot.prototype.conecta = async function () {
    var R = this; this.dev = await navigator.bluetooth.requestDevice({filters: [{services: [SERV]}]});
    this.dev.addEventListener('gattserverdisconnected', function () { R.ok = false; R.alCortar(); });
    var s = await (await this.dev.gatt.connect()).getPrimaryService(SERV), tx = await s.getCharacteristic(TX); this.rx = await s.getCharacteristic(RX);
    await tx.startNotifications(); tx.addEventListener('characteristicvaluechanged', function (ev) { R.lee(new Uint8Array(ev.target.value.buffer, ev.target.value.byteOffset, ev.target.value.byteLength)); });
    this.ok = true;
  };
  Robot.prototype.lee = function (u) {
    var b = this.buf; for (var i = 0; i < u.length; i++) b.push(u[i]);
    while (b.length) {
      if (b[0] === 0xFA) { if (b.length < 3) return; b.splice(0, 3); }
      else if (b[0] === 0xFB) {
        if (b.length < 5) return; var n = b[3] | b[4] << 8; if (n > 1200) { b.shift(); continue; } if (b.length < 5 + n) return;
        var m = b.splice(0, 5 + n); if (m[1] === 0x1B) this.mensaje(new TextDecoder().decode(new Uint8Array(m.slice(5))).replace(/\xfe|�/g, ''));
      } else b.shift();
    }
  };
  Robot.prototype.mensaje = function (t) {
    var q = t.split(' ');
    if (q[0] === 'a' && this.esperaEn) { var f = this.esperaEn; this.esperaEn = null; f([+q[1], +q[2]]); }
    else if (q[0] === 'arriba' && this.radio && q.length >= 3) this.radio(q[1], +q[2]);
  };
  Robot.prototype.di = function (t) {
    var R = this, d = new TextEncoder().encode(t), n = d.length + 1, u = new Uint8Array(5 + n); u.set([0xFB, 0x1B, 0, n & 255, n >> 8]); u.set(d, 5); u[4 + n] = 0xFE;
    this.cola = this.cola.then(function () { return R.ok ? R.rx.writeValue(u) : 0; }).catch(function () {}); return this.cola;
  };
  Robot.prototype.orden = function (n, x, y) {                        // espera a que el robot conteste «en X Y»
    var R = this; if (!this.ok) return espera(300);
    return new Promise(function (fin) {
      var t = setTimeout(function () { R.esperaEn = null; consola('El robot no contesta. Continua engegat?', 'mal'); fin(); }, 20000);
      R.esperaEn = function (p) { clearTimeout(t); if (x !== undefined && Math.hypot(p[0] - x, p[1] - y) > 12) consola('El robot ha quedat a X ' + p[0] + ', Y ' + p[1] + '. Poseu-lo a mà al centre de la seva casella.', 'mal'); fin(); };
      R.di(String(n));
    });
  };
  Robot.prototype.ve = function (x, y) { return this.orden(x * 1000 + y, x, y); };
  Robot.prototype.mira = function (a) { return this.orden(1000000 + a); };
  Robot.prototype.empuja = function () { return this.orden(2000000); };
  Robot.prototype.cara = function (c) { if (this.ok) this.di(CARA[c] || c); };
  Robot.prototype.suelta = function () { if (this.dev && this.dev.gatt.connected) this.dev.gatt.disconnect(); this.ok = false; };

  // ------------------------------------------------------------------ pantalla
  var caja = document.getElementById('flota'), ROOT = caja.dataset.root, prueba = /[?&]prueba\b/.test(location.search);
  var st = {modo: '', grupo: 1, robot: null, J: null, rival: null, mar: null, prog: 'avanca(1)\nprint(sonar())\n', vista: 'bloques', bloques: null, corre: false, canal: null};
  var $ = function (q) { return caja.querySelector(q); }, $$ = function (q) { return [].slice.call(caja.querySelectorAll(q)); };
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); }
  function consola(t, cl) {
    var c = $('.fl-con'); if (!c) return; var p = document.createElement('p'); p.textContent = t; if (cl) p.className = 'fl-' + cl; c.appendChild(p);
    while (c.children.length > 60) c.removeChild(c.firstChild); c.scrollTop = c.scrollHeight;
  }

  function inicio() {
    var bt = !!navigator.bluetooth;
    caja.innerHTML = '<div class="fl-ini"><img src="' + ROOT + '../img/tapetes/flota.jpg" alt="Tapet del mar amb la quadrícula, el port i la flota" width="1250" height="846"><div><h2>Contra qui jugueu?</h2>' +
      '<button class="fl-g" data-m="ordenador"><b>Contra l’ordinador</b><span>Per aprendre les ordres. Amb robot o només a la pantalla.</span></button>' +
      '<button class="fl-g" data-m="radio"' + (bt ? '' : ' disabled') + '><b>Contra un altre equip, per ràdio</b><span>' + (bt ? 'Cada equip amb el seu ordinador i el seu CoCube. Els robots es passen els trets.' : 'Cal Chrome o Edge amb Bluetooth, en ordinador o Android.') + '</span></button>' +
      '<button class="fl-g" data-m="voz"><b>Contra un altre equip, en veu alta</b><span>Sense ràdio: us dieu els trets i la pàgina porta el compte.</span></button>' +
      (prueba ? '<button class="fl-g" data-m="pestanas"><b>Dues pestanyes (prova)</b><span>Dos equips al mateix navegador, sense robots.</span></button>' : '') + '</div></div>';
  }
  function conexion() {
    var radio = st.modo === 'radio' || st.modo === 'pestanas', opts = ''; for (var g = 1; g <= 20; g++) opts += '<option' + (g === st.grupo ? ' selected' : '') + '>' + g + '</option>';
    caja.innerHTML = '<div class="fl-con-r"><h2>' + (st.modo === 'pestanas' ? 'Grup de la partida' : 'Connecteu el vostre robot') + '</h2>' +
      (st.modo === 'pestanas' ? '' : '<ol><li>Carrega al robot el programa <a href="' + ROOT + 'practicamos/mar-de-coordenadas.html">Mar de coordenades</a> i <b>desconnecta’l de MicroBlocks</b>.</li><li>Posa’l al <b>port</b> del tapet, mirant cap al mar.</li><li>Prem el botó i tria el vostre robot a la finestra del navegador.</li></ol>' +
        '<p><button class="fl-p" data-a="conecta">' + (st.robot && st.robot.ok ? 'Robot connectat ✓' : 'Connecta el robot') + '</button></p>') +
      (radio ? '<p><label>Grup de ràdio <select class="fl-grupo">' + opts + '</select></label><br><small>Els dos equips de la partida trien el mateix número. Cada parella d’equips, un de diferent.</small></p>' : '') +
      '<p class="fl-av" aria-live="polite"></p><p class="fl-bt"><button data-a="atras">Torna</button>' + (st.modo === 'radio' ? '' : '<button data-a="sin">' + (st.modo === 'pestanas' ? 'Continua' : 'Juga sense robot') + '</button>') + '<button class="fl-p" data-a="flota"' + (st.robot && st.robot.ok ? '' : ' disabled') + '>Continua amb el robot</button></p></div>';
    if (st.modo === 'pestanas') $('[data-a=flota]').remove();
  }

  // ------------------------------------------------------------------ dibujo de los mares (SVG con las medidas del tapete)
  function casco(b, cl) {
    var x = X0 + L * b.i + 5, y = Y0 + L * b.j + 5, w = (b.h ? b.t : 1) * L - 10, h = (b.h ? 1 : b.t) * L - 10, r = 9, d;
    if (b.h) d = 'M' + (x + r) + ' ' + y + 'H' + (x + w - 12) + 'Q' + (x + w) + ' ' + (y + h / 2) + ' ' + (x + w - 12) + ' ' + (y + h) + 'H' + (x + r) + 'Q' + x + ' ' + (y + h) + ' ' + x + ' ' + (y + h - r) + 'V' + (y + r) + 'Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + 'Z';
    else d = 'M' + x + ' ' + (y + 12) + 'Q' + (x + w / 2) + ' ' + y + ' ' + (x + w) + ' ' + (y + 12) + 'V' + (y + h - r) + 'Q' + (x + w) + ' ' + (y + h) + ' ' + (x + w - r) + ' ' + (y + h) + 'H' + (x + r) + 'Q' + x + ' ' + (y + h) + ' ' + x + ' ' + (y + h - r) + 'Z';
    var s = '<path class="fl-casco ' + b.n + (cl || '') + '" d="' + d + '"/>';
    Mar.prototype.casillas(b).forEach(function (q, k) { s += '<circle class="fl-hueco' + (b.tocado[k] ? ' tocado' : '') + '" cx="' + cx(q[0]) + '" cy="' + cy(q[1]) + '" r="5"/>'; });
    return s;
  }
  function rejilla(puerto) {
    var s = '<rect class="fl-agua" x="' + X0 + '" y="' + Y0 + '" width="' + NC * L + '" height="' + NF * L + '" rx="4"/>';
    for (var i = 0; i <= NC; i++) s += '<line class="fl-lin" x1="' + (X0 + L * i) + '" y1="' + Y0 + '" x2="' + (X0 + L * i) + '" y2="' + (Y0 + NF * L) + '"/>';
    for (var j = 0; j <= NF; j++) s += '<line class="fl-lin" x1="' + X0 + '" y1="' + (Y0 + L * j) + '" x2="' + (X0 + NC * L) + '" y2="' + (Y0 + L * j) + '"/>';
    for (i = 0; i < NC; i++) s += '<text class="fl-et" x="' + cx(i) + '" y="11">' + COL[i] + '</text>';
    for (j = 0; j < NF; j++) s += '<text class="fl-et" x="78" y="' + (cy(j) + 3.5) + '">' + (j + 1) + '</text>';
    if (puerto) s += '<path class="fl-muelle" d="M20 87H70V125H20Z"/><text class="fl-et p" x="45" y="82">PORT</text>';
    return s;
  }
  function robotSvg(r) { return '<g class="fl-rob" style="transform:translate(' + cx(r.i) + 'px,' + cy(r.j) + 'px) rotate(' + (90 - r.a) + 'deg)"><rect x="-12" y="-12" width="24" height="24" rx="4"/><path d="M3 -6L11 0L3 6Z"/></g>'; }
  function marca(i, j, r) {
    var x = cx(i), y = cy(j);
    if (r === 0) return '<circle class="fl-m0" cx="' + x + '" cy="' + y + '" r="6"/>';
    return '<g class="fl-m' + r + '"><circle cx="' + x + '" cy="' + y + '" r="11"/><path d="M' + (x - 6) + ' ' + (y - 6) + 'L' + (x + 6) + ' ' + (y + 6) + 'M' + (x + 6) + ' ' + (y - 6) + 'L' + (x - 6) + ' ' + (y + 6) + '"/></g>';
  }
  function dibujaPropio(svg, J, mar) {
    var s = rejilla(true); mar.barcos.forEach(function (b, n) { s += '<g data-b="' + n + '">' + casco(b) + '</g>'; });
    if (J) { Object.keys(J.recibidos).forEach(function (k) { var p = k.split(','); if (J.recibidos[k] === 0) s += marca(+p[0], +p[1], 0); }); s += robotSvg(J.rob); }
    svg.innerHTML = s;
  }
  function dibujaRival(svg, J) {
    var s = rejilla(false), r = J.rob;
    if (r.i >= 0) for (var i = 0; i < NC; i++) for (var j = 0; j < NF; j++) if (Math.max(Math.abs(i - r.i), Math.abs(j - r.j)) <= ALCANCE) s += '<rect class="fl-alc" x="' + (X0 + L * i) + '" y="' + (Y0 + L * j) + '" width="' + L + '" height="' + L + '"/>';
    J.sonares.slice(-3).forEach(function (q, k, a) {
      var x0 = X0 + L * Math.max(0, q.i - 1), y0 = Y0 + L * Math.max(0, q.j - 1), x1 = X0 + L * Math.min(NC, q.i + 2), y1 = Y0 + L * Math.min(NF, q.j + 2);
      s += '<rect class="fl-son' + (k === a.length - 1 ? ' ult' : '') + '" x="' + (x0 + 2) + '" y="' + (y0 + 2) + '" width="' + (x1 - x0 - 4) + '" height="' + (y1 - y0 - 4) + '" rx="6"/><circle class="fl-son-n" cx="' + (cx(q.i) + 13) + '" cy="' + (cy(q.j) - 13) + '" r="7.5"/><text class="fl-son-t" x="' + (cx(q.i) + 13) + '" y="' + (cy(q.j) - 10) + '">' + q.n + '</text>';
    });
    Object.keys(J.tiros).forEach(function (k) { var p = k.split(','); s += marca(+p[0], +p[1], J.tiros[k].r); });
    if (r.i >= 0) s += '<rect class="fl-mira" x="' + (X0 + L * r.i + 3) + '" y="' + (Y0 + L * r.j + 3) + '" width="' + (L - 6) + '" height="' + (L - 6) + '" rx="5"/>';
    for (i = 0; i < NC; i++) for (j = 0; j < NF; j++) s += '<rect class="fl-cel" data-c="' + nom(i, j) + '" x="' + (X0 + L * i) + '" y="' + (Y0 + L * j) + '" width="' + L + '" height="' + L + '"><title>' + nom(i, j) + '</title></rect>';
    svg.innerHTML = s;
  }
  var SVG = '<svg viewBox="0 0 300 212" role="img"></svg>';

  // ------------------------------------------------------------------ colocar la flota
  function despliegue() {
    if (!st.mar) st.mar = Mar.azar();
    caja.innerHTML = '<div class="fl-dep"><div><h2>Col·loqueu la vostra flota</h2><ul><li><b>Arrossega</b> un vaixell per moure’l. <b>Toca’l</b> per girar-lo.</li><li>Entre dos vaixells hi ha d’haver aigua, també en diagonal. A3 queda lliure: és la sortida del port.</li><li>Després, poseu les peces <b>igual al tapet</b> i tapeu-lo amb una pantalla de cartó.</li></ul>' +
      '<p class="fl-av" aria-live="polite"></p><p class="fl-bt"><button data-a="azar">Col·loca a l’atzar</button><button class="fl-p" data-a="listo">A punt</button></p></div><div class="fl-tab propio">' + SVG + '</div></div>';
    pintaDespliegue();
    var svg = $('.fl-dep svg'), arr = null;
    function punto(ev) { var p = svg.createSVGPoint(); p.x = ev.clientX; p.y = ev.clientY; p = p.matrixTransform(svg.getScreenCTM().inverse()); return [(p.x - X0) / L, (p.y - Y0) / L]; }
    svg.addEventListener('pointerdown', function (ev) {
      var g = ev.target.closest('[data-b]'); if (!g) return; var b = st.mar.barcos[+g.dataset.b], p = punto(ev);
      arr = {b: b, d: [p[0] - b.i, p[1] - b.j], ini: [b.i, b.j], x: ev.clientX, y: ev.clientY, mov: false}; svg.setPointerCapture(ev.pointerId); ev.preventDefault();
    });
    svg.addEventListener('pointermove', function (ev) {
      if (!arr) return; if (Math.hypot(ev.clientX - arr.x, ev.clientY - arr.y) > 6) arr.mov = true; if (!arr.mov) return;
      var p = punto(ev), b = arr.b, i = Math.round(p[0] - arr.d[0]), j = Math.round(p[1] - arr.d[1]);
      b.i = Math.max(0, Math.min(NC - (b.h ? b.t : 1), i)); b.j = Math.max(0, Math.min(NF - (b.h ? 1 : b.t), j)); pintaDespliegue();
    });
    svg.addEventListener('pointerup', function () {
      if (!arr) return; var b = arr.b;
      if (!arr.mov && b.t > 1) { b.h = !b.h; if (b.h) b.i = Math.min(b.i, NC - b.t); else b.j = Math.min(b.j, NF - b.t); }
      arr = null; pintaDespliegue();
    });
  }
  function pintaDespliegue() {
    dibujaPropio($('.fl-dep svg'), null, st.mar); var e = st.mar.error();
    $('.fl-dep .fl-av').textContent = e || 'La flota està ben col·locada.'; $('.fl-dep .fl-av').className = 'fl-av ' + (e ? 'mal' : 'bien'); $('[data-a=listo]').disabled = !!e;
  }

  // ------------------------------------------------------------------ preparar la partida
  function empieza() {
    var rob = st.robot && st.robot.ok ? st.robot : null, mar = st.mar.copia();
    if (st.modo === 'ordenador') st.rival = new Ordenador();
    else if (st.modo === 'voz') st.rival = new Voz();
    else {
      var crudo;
      if (st.modo === 'pestanas') { var yo = Math.random(); st.canal = new BroadcastChannel('flota-' + st.grupo); crudo = function (t, n) { st.canal.postMessage({de: yo, t: t, n: n}); }; }
      else crudo = function (t, n) { rob.di('radio ' + t + ' ' + n); };
      var E = new Enlace(crudo); st.rival = new Remoto(E);
      if (st.canal) st.canal.onmessage = function (ev) { if (ev.data.de !== yo) E.llega(ev.data.t, ev.data.n); };
      else rob.radio = function (t, n) { E.llega(t, n); };
      st.rival.alFallar = function () { consola('No hi ha resposta de l’altre equip. Reviseu el grup de ràdio i que els robots estiguin engegats.', 'mal'); };
    }
    st.J = new Partida(mar, st.rival, rob); st.rival.J = st.J;
    st.J.oye = consola; st.J.dibuja = pinta;
    juego();
    if (rob) { rob.ve(PUERTO[0], PUERTO[1]).then(function () { return rob.mira(90); }); rob.cara('flota'); }
    if (st.modo === 'ordenador') { consola('L’ordinador ha col·locat la seva flota. Comenceu vosaltres.', 'info'); st.J.empieza(); }
    else if (st.modo === 'voz') { consola('Decidiu qui comença. Si comenceu vosaltres, premeu «Ens toca».', 'info'); $('.fl-voz').hidden = false; }
    else {
      consola('Esperant l’altre equip…', 'info');
      st.rival.alEmpezar = function (yo) { consola(yo ? 'L’altre equip està a punt. Comenceu vosaltres!' : 'L’altre equip està a punt. Comencen ells.', 'info'); if (yo) st.J.empieza(); else pinta(); };
      st.rival.hola();
    }
  }
  // Sin radio: la página pregunta lo que el otro equipo dice en voz alta
  function Voz() { this.J = null; }
  Voz.prototype.dialogo = function (html, f) {
    var t = $('.fl-tapa'); t.innerHTML = '<div>' + html + '</div>'; t.hidden = false;
    return new Promise(function (ok) { t.onclick = function (ev) { var b = ev.target.closest('[data-r]'); if (!b) return; var v = f(b.dataset.r); if (v === undefined) return; t.hidden = true; t.onclick = null; ok(v); }; });
  };
  Voz.prototype.tiro = function (i, j) {
    return this.dialogo('<h3>Digueu en veu alta: «Tret a ' + nom(i, j) + '»</h3><p>Què us contesta l’altre equip?</p><p class="fl-bt"><button data-r="0">Aigua</button><button data-r="1">Tocat</button></p><p>Enfonsat, un vaixell de… <span class="fl-bt"><button data-r="12">1</button><button data-r="22">2</button><button data-r="32">3</button></span></p><p><button data-r="f">Enfonsat, i era l’últim</button></p>',
      function (r) { if (r === 'f') return {r: 2, t: 0, fin: true}; r = +r; return {r: r % 10, t: Math.floor(r / 10)}; });
  };
  Voz.prototype.sonar = function (i, j) {
    var b = ''; for (var n = 0; n <= 9; n++) b += '<button data-r="' + n + '">' + n + '</button>';
    return this.dialogo('<h3>Digueu: «Sonar a ' + nom(i, j) + '»</h3><p>Quin nombre us diu l’altre equip?</p><p class="fl-bt">' + b + '</p>', function (r) { return +r; });
  };
  Voz.prototype.turno = function () { consola('Digueu a l’altre equip que ja li toca.', 'info'); return Promise.resolve(); };

  // ------------------------------------------------------------------ la partida en pantalla
  var PALETA = [{k: 'avanza', n: 1}, {k: 'gira', d: 'izquierda'}, {k: 'gira', d: 'derecha'}, {k: 'dispara', c: 'C3'}, {k: 'sonar'}, {k: 'empuja'}, {k: 'repite', n: 2, b: []}, {k: 'si', o: '>', n: 0, b: [], s: []}];
  function juego() {
    var voz = st.modo === 'voz';
    caja.innerHTML = '<div class="fl-m"><div class="fl-cab"><span class="fl-turno"></span><span class="fl-ene" aria-label="Energia"></span><span class="fl-flota"></span>' + (document.fullscreenEnabled ? '<button class="fl-pq fl-pc" data-a="pc">Pantalla completa</button>' : '') + '</div>' +
      '<div class="fl-mares"><figure><figcaption>El vostre mar</figcaption><div class="fl-tab propio">' + SVG + '</div></figure><figure><figcaption>Mar de l’altre equip <small>Toca una casella per disparar</small></figcaption><div class="fl-tab rival">' + SVG + '</div></figure></div>' +
      '<div class="fl-prog"><div class="fl-izq"><div class="fl-barra"><div class="fl-pest" role="tablist"><button role="tab" data-v="bloques">Blocs</button><button role="tab" data-v="python">Python</button></div>' +
      '<p class="fl-bt"><button class="fl-p" data-a="corre">▶ Executa</button><button data-a="pasa">Passa el torn</button><button data-a="borra" class="fl-pq">Buida</button></p></div><div class="fl-ed"></div></div>' +
      '<div class="fl-der"><div class="fl-con" aria-live="polite"></div><label class="fl-repl"><span>&gt;&gt;&gt;</span><input type="text" spellcheck="false" autocomplete="off" placeholder="Escriu una ordre i prem Retorn" aria-label="Ordre de Python"></label>' +
      (voz ? '<div class="fl-voz" hidden><p><b>Torn de l’altre equip.</b> Quan us diguin alguna cosa, premeu:</p><p class="fl-bt"><button data-a="vtiro">Ens disparen</button><button data-a="vsonar">Ens demanen el sonar</button><button data-a="vturno">Ens toca</button></p></div>' : '') +
      '</div></div><div class="fl-tapa" hidden></div></div>';
    if (!st.bloques) st.bloques = aBloques(analiza(st.prog)) || [];
    editor(); pinta();
  }
  function pinta() {
    var J = st.J; if (!J || !$('.fl-m')) return;
    dibujaPropio($('.fl-tab.propio svg'), J, J.mar); dibujaRival($('.fl-tab.rival svg'), J);
    var t = $('.fl-turno'); t.textContent = J.fin ? (J.fin === 'gana' ? 'Heu enfonsat la seva flota!' : 'Us han enfonsat la flota') : J.miTurno ? 'Us toca' : 'Torn de l’altre equip'; t.className = 'fl-turno' + (J.miTurno ? ' tu' : '');
    var e = ''; for (var k = 0; k < ENERGIA; k++) e += '<i class="' + (k < J.energia ? 'on' : '') + '"></i>'; $('.fl-ene').innerHTML = e + ' <span>' + J.energia + ' d’energia</span>';
    var quedan = J.mar.barcos.filter(function (b) { return !b.tocado.every(Boolean); }).length;
    $('.fl-flota').textContent = 'Heu enfonsat ' + J.hundidos + ' de 5 · Us queden ' + quedan + ' vaixells';
    $('[data-a=corre]').disabled = !J.miTurno || st.corre || !!J.fin; $('[data-a=pasa]').disabled = !J.miTurno || st.corre || !!J.fin;
    var v = $('.fl-voz'); if (v && st.modo === 'voz' && J.turnos + Object.keys(J.recibidos).length > 0) v.hidden = J.miTurno || !!J.fin;
    if (J.fin && !$('.fl-fin')) setTimeout(final, 900);
  }
  function final() {
    var J = st.J, n = Object.keys(J.tiros).length, a = 0; for (var k in J.tiros) if (J.tiros[k].r) a++;
    var t = $('.fl-tapa'); t.innerHTML = '<div class="fl-fin"><h3>' + (J.fin === 'gana' ? 'Victòria!' : 'Fi de la partida') + '</h3><p>' + (J.fin === 'gana' ? 'Heu enfonsat tota la flota de l’altre equip' : 'L’altre equip ha enfonsat la vostra flota') + ' en ' + J.turnos + ' torns.</p><p>Trets: ' + n + ' · encerts: ' + a + (n ? ' (' + Math.round(100 * a / n) + ' %)' : '') + ' · sonar: ' + J.sonares.length + ' vegades.</p><p class="fl-bt"><button class="fl-p" data-a="otra">Una altra partida</button><button data-a="cierra">Veure el tauler</button></p></div>';
    t.hidden = false;
  }

  // ------------------------------------------------------------------ editor: bloques y Python
  function editor() {
    $$('.fl-pest button').forEach(function (b) { b.setAttribute('aria-selected', b.dataset.v === st.vista); });
    var ed = $('.fl-ed');
    if (st.vista === 'python') {
      ed.innerHTML = '<textarea class="fl-py" spellcheck="false" aria-label="Programa en Python"></textarea><details class="fl-ayuda"><summary>Ordres</summary><p><code>avanca(1)</code> <code>gira_esquerra()</code> <code>gira_dreta()</code> <code>dispara("C4")</code> <code>sonar()</code> <code>empeny()</code> <code>casella()</code> <code>energia()</code> <code>print()</code></p></details>';
      var ta = $('.fl-py'); ta.value = st.prog;
      ta.addEventListener('input', function () { st.prog = ta.value; st.bloques = null; });
      ta.addEventListener('keydown', function (ev) { if (ev.key === 'Tab' && !ev.shiftKey) { ev.preventDefault(); var s = ta.selectionStart; ta.setRangeText('    ', s, ta.selectionEnd, 'end'); st.prog = ta.value; st.bloques = null; } });
    } else {
      ed.innerHTML = '<div class="fl-blq"><div class="fl-pal" aria-label="Blocs per arrossegar">' + PALETA.map(function (b, n) { return bloqueHtml(b, 'p' + n, true); }).join('') + '</div><div class="fl-prg"><div class="fl-ranura raiz" data-ruta="">' + st.bloques.map(function (b, n) { return bloqueHtml(b, String(n)); }).join('') + '<p class="fl-vacio">Arrossega aquí els blocs, o toca’ls.</p></div></div></div>';
      $$('.fl-prg input, .fl-prg select').forEach(function (e) { e.addEventListener('change', cambiaDato); });
    }
  }
  var ROT = {avanza: 'avança', gira: 'gira a', dispara: 'dispara a', sonar: 'fes servir el sonar', empuja: 'empeny la llanxa', repite: 'repeteix', si: 'si el sonar marca'};
  function bloqueHtml(b, ruta, pal) {
    var d = pal ? ' disabled tabindex="-1"' : '', s = '<div class="fl-b k-' + b.k + '" data-ruta="' + ruta + '"' + (pal ? ' role="button" tabindex="0" aria-label="Afegeix: ' + texto(b).replace(/"/g, '&quot;') + '"' : '') + '><span class="fl-bl">' + ROT[b.k];
    if (b.k === 'avanza') s += ' <input type="number" min="1" max="6" value="' + b.n + '" data-p="n"' + d + '> casell' + (b.n === 1 ? 'a' : 'es');
    if (b.k === 'gira') s += pal ? (b.d === 'izquierda' ? ' l’esquerra' : ' la dreta') : ' <select data-p="d"' + d + '><option value="izquierda"' + (b.d === 'izquierda' ? ' selected' : '') + '>l’esquerra</option><option value="derecha"' + (b.d === 'derecha' ? ' selected' : '') + '>la dreta</option></select>';
    if (b.k === 'dispara') s += ' <input type="text" maxlength="2" size="2" value="' + esc(b.c) + '" data-p="c"' + d + '>';
    if (b.k === 'repite') s += ' <input type="number" min="1" max="20" value="' + b.n + '" data-p="n"' + d + '> vegades';
    if (b.k === 'si') s += ' <select data-p="o"' + d + '>' + ['>', '<', '=='].map(function (o) { return '<option value="' + o + '"' + (b.o === o ? ' selected' : '') + '>' + {'>': 'més de', '<': 'menys de', '==': 'just'}[o] + '</option>'; }).join('') + '</select> <input type="number" min="0" max="9" value="' + b.n + '" data-p="n"' + d + '>';
    s += '</span>' + (pal ? '' : '<button class="fl-x" data-a="quita" aria-label="Treu aquest bloc">×</button>');
    if (b.k === 'repite' || b.k === 'si') s += '<div class="fl-ranura" data-ruta="' + ruta + '.b">' + (pal ? '' : b.b.map(function (c, n) { return bloqueHtml(c, ruta + '.b.' + n); }).join('')) + '</div>';
    if (b.k === 'si') s += '<span class="fl-bl">si no</span><div class="fl-ranura" data-ruta="' + ruta + '.s">' + (pal ? '' : b.s.map(function (c, n) { return bloqueHtml(c, ruta + '.s.' + n); }).join('')) + '</div>';
    return s + '</div>';
  }
  function texto(b) { return aPython([b]).split('\n')[0]; }
  function lista(ruta) { if (ruta === '') return st.bloques; var p = ruta.split('.'), l = st.bloques; for (var k = 0; k < p.length; k += 2) l = l[+p[k]][p[k + 1]]; return l; }
  function nodo(ruta) { var p = ruta.split('.'), n = +p.pop(); return {l: lista(p.join('.')), n: n}; }
  function cambiaDato(ev) {
    var e = ev.target, b = nodo(e.closest('.fl-b').dataset.ruta), x = b.l[b.n], p = e.dataset.p, v = e.value;
    if (p === 'n') { v = Math.max(+e.min, Math.min(+e.max, Math.round(+v) || +e.min)); e.value = v; }
    if (p === 'c') { v = v.toUpperCase().replace(/\s/g, ''); if (!lee(v)) { e.value = x.c; consola('Escriu una casella del mar, d’A1 a F5.', 'mal'); return; } e.value = v; }
    x[p] = v; actualizaPy();
    if (x.k === 'avanza') e.parentNode.lastChild.textContent = ' casilla' + (v === 1 ? '' : 's');
  }
  function actualizaPy() { st.prog = aPython(st.bloques) + '\n'; }
  // arrastrar bloques (ratón, dedo o lápiz)
  var arr = null;
  caja.addEventListener('pointerdown', function (ev) {
    var b = ev.target.closest('.fl-b'); if (!b || ev.target.closest('input,select,button:not(.fl-b)') || ev.button > 0) return;
    arr = {el: b, x: ev.clientX, y: ev.clientY, ruta: b.dataset.ruta, pal: b.dataset.ruta[0] === 'p', mov: false, ghost: null, dest: null};
  });
  document.addEventListener('pointermove', function (ev) {
    if (!arr) return;
    if (!arr.mov) { if (Math.hypot(ev.clientX - arr.x, ev.clientY - arr.y) < 6) return; arr.mov = true; arr.ghost = arr.el.cloneNode(true); arr.ghost.classList.add('fl-fant'); document.body.appendChild(arr.ghost); if (!arr.pal) arr.el.classList.add('fl-orig'); }
    ev.preventDefault(); arr.ghost.style.left = ev.clientX + 8 + 'px'; arr.ghost.style.top = ev.clientY + 4 + 'px';
    $$('.fl-linea').forEach(function (e) { e.remove(); }); arr.dest = null;
    var bajo = document.elementFromPoint(ev.clientX, ev.clientY), r = bajo && bajo.closest('.fl-ranura');
    if (!r || !caja.contains(r) || (!arr.pal && (r.dataset.ruta + '.').indexOf(arr.ruta + '.') === 0)) return;
    var hijos = [].slice.call(r.children).filter(function (e) { return e.classList.contains('fl-b') && e !== arr.el; }), pos = hijos.length;
    for (var k = 0; k < hijos.length; k++) { var q = hijos[k].getBoundingClientRect(); if (ev.clientY < q.top + Math.min(q.height, 30) / 2) { pos = k; break; } }
    var linea = document.createElement('div'); linea.className = 'fl-linea'; r.insertBefore(linea, hijos[pos] || null);
    arr.dest = {ruta: r.dataset.ruta, antes: hijos[pos] ? hijos[pos].dataset.ruta : null};
  }, {passive: false});
  document.addEventListener('pointerup', function () {
    if (!arr) return; var a = arr; arr = null;
    $$('.fl-linea').forEach(function (e) { e.remove(); }); if (a.ghost) a.ghost.remove(); a.el.classList.remove('fl-orig');
    if (!a.mov) { if (a.pal) { st.bloques.push(JSON.parse(JSON.stringify(PALETA[+a.ruta.slice(1)]))); actualizaPy(); editor(); } return; }
    var pieza;
    if (a.pal) pieza = JSON.parse(JSON.stringify(PALETA[+a.ruta.slice(1)]));
    else { var o = nodo(a.ruta); pieza = o.l[o.n]; o.l[o.n] = null; }
    if (a.dest) { var l = lista(a.dest.ruta), k = a.dest.antes ? l.indexOf(nodo(a.dest.antes).l[nodo(a.dest.antes).n]) : l.length; l.splice(k < 0 ? l.length : k, 0, pieza); }
    limpia(st.bloques); actualizaPy(); editor();
  });
  function limpia(l) { for (var k = l.length - 1; k >= 0; k--) { if (l[k] === null) l.splice(k, 1); else { if (l[k].b) limpia(l[k].b); if (l[k].s) limpia(l[k].s); } } }
  caja.addEventListener('keydown', function (ev) {
    var b = ev.target.closest && ev.target.closest('.fl-pal .fl-b'); if (b && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); st.bloques.push(JSON.parse(JSON.stringify(PALETA[+b.dataset.ruta.slice(1)]))); actualizaPy(); editor(); }
    if (ev.target.matches && ev.target.matches('.fl-repl input') && ev.key === 'Enter') { var t = ev.target.value.trim(); if (t) { ev.target.value = ''; consola('>>> ' + t, 'eco'); corre(t, true); } }
  });

  async function corre(src, linea) {
    var J = st.J; if (st.corre) return;
    if (!J.miTurno) { consola('Espereu que sigui el vostre torn. Mentrestant, podeu preparar el programa.', 'mal'); return; }
    var prog; try { prog = analiza(src); } catch (e) { consola(errorTexto(e), 'mal'); return; }
    if (!prog.length) { consola('El programa és buit.', 'mal'); return; }
    var e = prog[0].e;                                                // en la línea de órdenes se enseña el valor, como en Python
    if (linea && prog.length === 1 && prog[0].k === 'expr' && (e.k !== 'call' || ['casella', 'energia', 'str', 'int', 'abs', 'min', 'max', 'len'].indexOf(e.f) >= 0)) prog = [{k: 'expr', l: 1, e: {k: 'call', f: 'print', a: [e], l: 1}}];
    st.corre = true; pinta();
    try { await ejecuta(prog, J, function (t) { consola(t, 'sal'); }); if (!linea) consola('Programa acabat. Energia que queda: ' + J.energia + '.', 'info'); }
    catch (e) { consola(errorTexto(e), 'mal'); if (!(e instanceof Fallo)) console.error(e); }
    st.corre = false; pinta();
    if (J.miTurno && !J.fin && J.energia === 0) { consola('Sense energia: li toca a l’altre equip.', 'info'); await espera(900); pasa(); }
  }
  function errorTexto(e) { return (e.linea && st.vista === 'python' ? 'Línia ' + e.linea + ': ' : '') + (e instanceof Fallo ? e.message : 'Alguna cosa ha fallat: ' + e.message); }
  async function pasa() { try { await st.J.pasa(); } catch (e) { consola(errorTexto(e), 'mal'); } pinta(); }

  // ------------------------------------------------------------------ botones
  caja.addEventListener('click', async function (ev) {
    var g = ev.target.closest('[data-m]'), a = ev.target.closest('[data-a]'), v = ev.target.closest('[data-v]'), c = ev.target.closest('.fl-cel');
    if (g) { st.modo = g.dataset.m; if (st.modo === 'ordenador' && !navigator.bluetooth) { despliegue(); return; } conexion(); return; }
    if (v) { if (st.vista === v.dataset.v) return; if (v.dataset.v === 'bloques') { var bl; try { bl = aBloques(analiza(st.prog)); } catch (e) { bl = null; } if (!bl) { consola('Aquest programa fa servir parts de Python que no tenen bloc. Continua en Python o buida’l.', 'mal'); return; } st.bloques = bl; } st.vista = v.dataset.v; editor(); return; }
    if (c && st.J) {
      var o = 'dispara("' + c.dataset.c + '")';
      if (st.vista === 'python') { var ta = $('.fl-py'); ta.value = ta.value.replace(/\s*$/, '\n') + o + '\n'; st.prog = ta.value; st.bloques = null; }
      else { st.bloques.push({k: 'dispara', c: c.dataset.c}); actualizaPy(); editor(); }
      consola('Afegit al programa: ' + o, 'eco'); return;
    }
    if (!a) return;
    switch (a.dataset.a) {
      case 'atras': inicio(); break;
      case 'conecta':
        var av = $('.fl-av'); av.textContent = 'Tria el robot a la finestra del navegador…';
        try { st.robot = st.robot || new Robot(); await st.robot.conecta(); st.robot.alCortar = function () { consola('S’ha perdut la connexió amb el robot.', 'mal'); }; conexion(); $('.fl-av').textContent = 'Robot connectat.'; }
        catch (e) { av.textContent = e.name === 'NotFoundError' ? 'No s’ha triat cap robot.' : 'No s’ha pogut connectar: ' + e.message; }
        break;
      case 'sin': if (st.robot) { st.robot.suelta(); st.robot = null; } st.grupo = $('.fl-grupo') ? +$('.fl-grupo').value : 1; despliegue(); break;
      case 'flota': st.grupo = $('.fl-grupo') ? +$('.fl-grupo').value : 1; if (st.robot && $('.fl-grupo')) st.robot.di('grup ' + st.grupo); despliegue(); break;
      case 'azar': st.mar = Mar.azar(); pintaDespliegue(); break;
      case 'listo': empieza(); break;
      case 'corre': corre(st.prog); break;
      case 'pasa': pasa(); break;
      case 'borra': st.prog = ''; st.bloques = []; editor(); break;
      case 'quita': var n = nodo(a.closest('.fl-b').dataset.ruta); n.l.splice(n.n, 1); actualizaPy(); editor(); break;
      case 'otra': if (st.canal) st.canal.close(); st.J = null; st.mar = null; inicio(); break;
      case 'cierra': $('.fl-tapa').hidden = true; break;
      case 'pc': if (document.fullscreenElement) document.exitFullscreen(); else caja.requestFullscreen(); break;
      case 'vturno': if (st.J.miTurno) break; st.J.empieza(); pinta(); break;
      case 'vtiro': case 'vsonar': voz(a.dataset.a === 'vtiro'); break;
    }
  });
  function voz(tiro) {
    var b = ''; for (var j = 0; j < NF; j++) for (var i = 0; i < NC; i++) b += '<button data-r="' + nom(i, j) + '">' + nom(i, j) + '</button>';
    st.rival.dialogo('<h3>' + (tiro ? 'A quina casella us disparen?' : 'A quina casella fan servir el sonar?') + '</h3><div class="fl-rej">' + b + '</div><p><button data-r="no">Cancel·la</button></p>', function (r) { return r; }).then(function (r) {
      if (r === 'no') return; var p = lee(r), t = $('.fl-tapa'), txt;
      if (tiro) { if (st.J.recibidos[p] !== undefined) { consola('Ja us havien disparat a ' + r + '.', 'mal'); return; } var x = st.J.recibeTiro(p[0], p[1]); txt = x.fin ? '«Enfonsat. Era el nostre últim vaixell!»' : x.r === 2 ? '«Enfonsat, un vaixell de ' + x.t + '»' : x.r ? '«Tocat»' : '«Aigua»'; }
      else txt = '«' + st.J.recibeSonar(p[0], p[1]) + '»';
      t.innerHTML = '<div><h3>Contesteu en veu alta:</h3><p class="fl-dice">' + txt + '</p><p><button class="fl-p" data-a="cierra">Fet</button></p></div>'; t.hidden = false; pinta();
    });
  }
  caja.addEventListener('change', function (ev) { if (ev.target.matches('.fl-grupo')) st.grupo = +ev.target.value; });
  inicio();
})(typeof window !== 'undefined' ? window : globalThis);
