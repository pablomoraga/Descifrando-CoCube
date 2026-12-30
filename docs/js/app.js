// Descifrando CoCube · interacción de la web (todo se guarda solo en este navegador)
(function () {
  var LG = document.querySelector('details.idioma');
  if (LG) { document.addEventListener('click', function (e) { if (!LG.contains(e.target)) LG.open = false; }); document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && LG.open) { LG.open = false; LG.firstChild.focus(); } }); }
  var KEY = 'descifrando-cocube-hechas', ED = 'descifrando-cocube-editor';
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} }
  var done = load();
  function slugOf(href) { var m = (href || '').match(/([^\/]+)\.html$/); return m ? m[1] : null; }
  function paint() {
    document.querySelectorAll('.side li a, .card').forEach(function (a) {
      var s = slugOf(a.getAttribute('href')); a.classList.toggle('done', !!(s && done[s]));
    });
  }
  // progreso e insignias: DATOS viene de js/datos.js
  var A = window.DATOS ? DATOS.act : {}, B = window.DATOS ? DATOS.ins : [];
  function total(c) { var n = 0; for (var k in A) if (c === '*' || A[k][0] === c || (c === 'kit' && A[k][1])) n++; return n; }
  function hechas(c) { var n = 0; for (var k in A) if (done[k] && (c === '*' || A[k][0] === c || (c === 'kit' && A[k][1]))) n++; return n; }
  function meta(b) { return b.n || total(b.c); }
  function ganadas() { return B.filter(function (b) { return hechas(b.c) >= meta(b); }); }
  function contador() {
    var m = document.querySelector('.marcador'); if (!m) return;
    m.querySelector('b').textContent = ganadas().length; m.setAttribute('aria-label', 'Insignias: ' + ganadas().length + ' de ' + B.length + '. Actividades hechas: ' + hechas('*'));
  }
  function aviso(svg, d, ir) {
    var v = document.querySelector('.aviso-ins'), a = document.createElement('div'); if (v) v.remove();
    a.className = 'aviso-ins'; a.setAttribute('role', 'status');
    a.innerHTML = svg + '<span><b></b><a href="' + (document.documentElement.getAttribute('data-raiz') || '') + 'insignias.html">Ver mis insignias</a></span><button type="button" aria-label="Cerrar">✕</button>';
    if (ir) { var s = document.createElement('a'); s.className = 'sig-av'; s.href = ir; s.textContent = 'Siguiente →'; a.querySelector('span').appendChild(s); }
    a.querySelector('b').textContent = d; a.querySelector('button').onclick = function () { a.remove(); };
    document.body.appendChild(a); setTimeout(function () { a.remove(); }, 9000);
  }
  var here = slugOf(location.pathname);
  if (document.querySelector('.ruta')) try { sessionStorage.setItem('cocube-ruta', '1'); } catch (x) {}
  if (document.querySelector('.ficha') && A[here]) {
    var bs = [0, 1].map(function (q) {
      var b = document.createElement('button'); b.className = 'done-btn' + (q ? ' abajo' : ''); b.type = 'button';
      b.onclick = function () {
        var antes = ganadas(); if (done[here]) delete done[here]; else done[here] = 1; save(done); label(); paint(); contador();
        var g = ganadas().filter(function (x) { return antes.indexOf(x) < 0; });
        if (done[here] && !g.length) aviso('', '¡Hecha! Llevas ' + hechas('*') + '.', ir);
        if (g.length) aviso(g[g.length - 1].svg, (g.length > 1 ? 'Nuevas insignias: ' : 'Nueva insignia: ') + g.map(function (x) { return x.t; }).join(' y '), ir);
      };
      return b;
    });
    // siguiente paso: la ruta de «Empieza aquí», si se ha entrado por ella, o la página siguiente
    var RUTA = ['hola', 'dos-caras', 'primer-paseo', 'adivina-casilla', 've-a-casa'], en = false, sg = document.querySelector('.pn-next');
    try { en = sessionStorage.getItem('cocube-ruta') === '1'; } catch (x) {}
    var ir = en && RUTA.indexOf(here) >= 0 && RUTA.indexOf(here) < 4 ? RUTA[RUTA.indexOf(here) + 1] + '.html' : sg ? sg.getAttribute('href') : '';
    var nx = document.createElement('a'); nx.className = 'sigue'; nx.href = ir; nx.textContent = 'Siguiente →';
    var label = function () { nx.hidden = !done[here] || !ir; bs.forEach(function (b) { b.textContent = done[here] ? '✓ Hecha' : 'Marcar como hecha'; b.classList.toggle('on', !!done[here]); b.setAttribute('aria-pressed', !!done[here]); }); };
    label(); document.querySelector('.ficha').appendChild(bs[0]); var pn = document.querySelector('.pn'); if (pn) { pn.parentNode.insertBefore(bs[1], pn); pn.parentNode.insertBefore(nx, pn); }
  }
  // flecha para abrir o cerrar los bloques de todos los pasos; al imprimir salen abiertos
  document.querySelectorAll('.guia').forEach(function (g) {
    var d = [].slice.call(g.querySelectorAll('.paso-b')); if (d.length < 2) return;
    var t = document.createElement('button'); t.type = 'button'; t.className = 'ver-todos';
    var pon = function () { var on = d.every(function (x) { return x.open; }); t.classList.toggle('on', on); t.textContent = on ? 'Ocultar todos' : 'Mostrar todos'; t.setAttribute('aria-expanded', on); };
    t.onclick = function () { var on = !t.classList.contains('on'); d.forEach(function (x) { x.open = on; }); pon(); };
    d.forEach(function (x) { x.addEventListener('toggle', pon); }); pon(); g.parentNode.insertBefore(t, g);
  });
  var cerrados = [];
  window.addEventListener('beforeprint', function () { cerrados = [].slice.call(document.querySelectorAll('.paso-b:not([open])')); cerrados.forEach(function (x) { x.open = true; }); });
  window.addEventListener('afterprint', function () { cerrados.forEach(function (x) { x.open = false; }); });
  document.addEventListener('click', function (ev) {
    var p = ev.target.closest('.paso-n'); if (!p) return;
    var on = p.parentNode.classList.toggle('listo'); p.setAttribute('aria-pressed', on); p.textContent = on ? '✓' : [].indexOf.call(p.parentNode.parentNode.children, p.parentNode) + 1;
  });
  // página de insignias
  function insignias() {
    var g = document.querySelector('.ins-g'); if (!g) return;
    var n = hechas('*'), t = total('*'); document.querySelector('.ins-n').textContent = n + ' de ' + t + ' actividades hechas · ' + ganadas().length + ' de ' + B.length + ' insignias';
    document.querySelector('.ins-b i').style.width = (100 * n / t) + '%';
    g.querySelectorAll('li').forEach(function (li, i) { var b = B[i], h = Math.min(hechas(b.c), meta(b)), ok = h >= meta(b); li.classList.toggle('ok', ok); li.querySelector('small').textContent = ok ? 'Conseguida' : h + ' de ' + meta(b); });
    document.querySelector('.dip-t').textContent = 'ha completado ' + n + (n === 1 ? ' actividad' : ' actividades') + ' de Descifrando CoCube';
    document.querySelector('.dip-i').innerHTML = ganadas().map(function (b) { return '<span>' + b.svg + b.t + '</span>'; }).join('');
  }
  if (document.querySelector('.ins-g')) {
    var nom = document.querySelector('#dip-nombre'); nom.oninput = function () { document.querySelector('.dip-n').textContent = nom.value || 'Nombre'; };
    document.querySelector('[data-i=imp]').onclick = function () { window.print(); };
    document.querySelector('[data-i=cero]').onclick = function () { if (confirm('¿Borrar todas las actividades marcadas en este navegador?')) { done = {}; save(done); paint(); contador(); insignias(); } };
    document.querySelector('[data-i=baja]').onclick = function () {
      var l = document.createElement('a'); l.href = URL.createObjectURL(new Blob([JSON.stringify({descifrandoCoCube: Object.keys(done)})], {type: 'application/json'})); l.download = 'progreso-cocube.json'; l.click();
    };
    document.querySelector('#ins-sube').onchange = function () {
      var f = this.files[0], m = document.querySelector('.ins-m'); if (!f) return; var r = new FileReader();
      r.onload = function () {
        try {
          var d = JSON.parse(r.result).descifrandoCoCube, k = 0; d.forEach(function (x) { if (A[x]) { done[x] = 1; k++; } });
          save(done); paint(); contador(); insignias(); m.textContent = 'Progreso recuperado: ' + k + (k === 1 ? ' actividad.' : ' actividades.');
        } catch (e) { m.textContent = 'Ese archivo no es un progreso de esta web.'; }
      };
      r.readAsText(f); this.value = '';
    };
  }
  // buscador de actividades
  var F = document.querySelector('.filtros');
  if (F) {
    var cs = [].slice.call(document.querySelectorAll('.lista-act .card')), txt = F.querySelector('input'), sel = {};
    var llano = function (x) { return x.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
    var filtra = function () {
      var n = 0, q = llano(txt.value.trim());
      cs.forEach(function (c) {
        var ok = !q || llano(c.textContent).indexOf(q) >= 0, s = slugOf(c.getAttribute('href'));
        for (var k in sel) {
          if (!sel[k]) continue;
          if (k === 'hecha' ? (sel[k] === 'si') !== !!done[s] : k === 'min' ? +c.dataset.min > +sel[k] : c.dataset[k] !== sel[k]) ok = false;
        }
        c.hidden = !ok; if (ok) n++;
      });
      F.querySelector('.cuantas').textContent = n + (n === 1 ? ' actividad' : ' actividades'); document.querySelector('.ninguna').hidden = n > 0;
      F.querySelectorAll('[data-f]').forEach(function (b) { b.setAttribute('aria-pressed', sel[b.dataset.f] === b.dataset.v); });
      F.querySelectorAll('select').forEach(function (x) { x.value = sel[x.name] || ''; });
      var u = Object.keys(sel).filter(function (k) { return sel[k]; }).map(function (k) { return k + '=' + encodeURIComponent(sel[k]); }).join('&');
      try { history.replaceState(null, '', location.pathname + (u ? '?' + u : '')); } catch (e) {}
    };
    new URLSearchParams(location.search).forEach(function (v, k) { if (['edad', 'tipo', 'mat', 'mod', 'min', 'hecha'].indexOf(k) >= 0) sel[k] = v; });
    F.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-f]'); if (b) { sel[b.dataset.f] = sel[b.dataset.f] === b.dataset.v ? '' : b.dataset.v; filtra(); }
      if (ev.target.closest('.limpia')) { sel = {}; txt.value = ''; filtra(); }
    });
    F.addEventListener('change', function (ev) { if (ev.target.tagName === 'SELECT') { sel[ev.target.name] = ev.target.value; filtra(); } });
    txt.oninput = filtra; filtra();
  }
  contador(); insignias();
  // pestañas de editor (se recuerda la elección)
  var pref = null; try { pref = localStorage.getItem(ED); } catch (e) {}
  function activate(tabs, t) {
    var ok = tabs.querySelector('.tab-panel[data-t="' + t + '"]'); if (!ok) t = tabs.querySelector('.tab-panel').getAttribute('data-t');
    tabs.querySelectorAll('.tab-bar button').forEach(function (x) { x.setAttribute('aria-selected', x.getAttribute('data-t') === t ? 'true' : 'false'); });
    tabs.querySelectorAll('.tab-panel').forEach(function (x) { x.classList.toggle('on', x.getAttribute('data-t') === t); });
  }
  // un solo editor para toda la web: pestañas de solución, selector «Trabajo con» y bloques del paso a paso
  function setEditor(t, guardar) {
    if (guardar) { try { localStorage.setItem(ED, t); } catch (e) {} }
    document.documentElement.setAttribute('data-ed', t);
    document.querySelectorAll('.tabs').forEach(function (x) { activate(x, t); });
    document.querySelectorAll('.ed-sel button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-t') === t ? 'true' : 'false'); });
  }
  document.querySelectorAll('.tab-bar button, .ed-sel button').forEach(function (btn) {
    btn.onclick = function () { setEditor(btn.getAttribute('data-t'), true); };
  });
  setEditor(pref || 'microblocks', false);
  // botones de copiar
  document.querySelectorAll('button.copiar').forEach(function (b) {
    b.onclick = function () {
      var pre = b.previousElementSibling; var txt = pre ? pre.innerText : '';
      var fin = function () { b.textContent = '¡Copiado!'; b.classList.add('ok'); setTimeout(function () { b.textContent = 'Copiar'; b.classList.remove('ok'); }, 1600); };
      if (navigator.clipboard) navigator.clipboard.writeText(txt).then(fin); else fin();
    };
  });
  // menú en móvil
  var mb = document.querySelector('.menu-btn');
  if (mb) mb.onclick = function () {
    var s = document.querySelector('.side'), t = document.querySelector('.topnav');
    if (s) s.classList.toggle('abierto'); if (t) t.classList.toggle('abierto');
  };
  paint();
  var on = document.querySelector('.side a.on'), side = document.querySelector('.side');
  if (on && side) side.scrollTop = on.offsetTop - side.offsetTop - 120;
})();

// ---- Generador de códigos QR (propio, sin dependencias)
var AQR=(function(){
  var ECW=[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28];
  var NB=[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49];
  function raw(v){var r=(16*v+128)*v+64;if(v>=2){var n=Math.floor(v/7)+2;r-=(25*n-10)*n-55;if(v>=7)r-=36;}return r;}
  function dcw(v){return Math.floor(raw(v)/8)-ECW[v]*NB[v];}
  function mul(x,y){var z=0;for(var i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11D);z^=((y>>>i)&1)*x;}return z;}
  function divisor(d){var r=[],i,j,root=1;for(i=0;i<d-1;i++)r.push(0);r.push(1);for(i=0;i<d;i++){for(j=0;j<r.length;j++){r[j]=mul(r[j],root);if(j+1<r.length)r[j]^=r[j+1];}root=mul(root,2);}return r;}
  function rem(data,div){var r=div.map(function(){return 0;});data.forEach(function(b){var f=b^r.shift();r.push(0);div.forEach(function(c,i){r[i]^=mul(c,f);});});return r;}
  function encode(text){
    var bytes=Array.prototype.slice.call(new TextEncoder().encode(text)),v,cap,i,j;
    for(v=1;v<=40;v++){cap=dcw(v)*8;if(4+(v<10?8:16)+bytes.length*8<=cap)break;}
    var bits=[],app=function(val,len){for(var k=len-1;k>=0;k--)bits.push((val>>>k)&1);};
    app(4,4);app(bytes.length,v<10?8:16);bytes.forEach(function(b){app(b,8);});
    app(0,Math.min(4,cap-bits.length));app(0,(8-bits.length%8)%8);
    for(var pad=0xEC;bits.length<cap;pad^=0xEC^0x11)app(pad,8);
    var data=[];for(i=0;i<bits.length;i+=8){var b=0;for(j=0;j<8;j++)b=(b<<1)|bits[i+j];data.push(b);}
    var nb=NB[v],ecl=ECW[v],rw=Math.floor(raw(v)/8),nShort=nb-rw%nb,shortLen=Math.floor(rw/nb),div=divisor(ecl),blocks=[],k=0;
    for(i=0;i<nb;i++){var dat=data.slice(k,k+shortLen-ecl+(i<nShort?0:1));k+=dat.length;var ec=rem(dat,div);if(i<nShort)dat.push(0);blocks.push(dat.concat(ec));}
    var cw=[];for(i=0;i<blocks[0].length;i++)blocks.forEach(function(bl,bi){if(i!==shortLen-ecl||bi>=nShort)cw.push(bl[i]);});
    var size=v*4+17,m=[],fn=[];for(i=0;i<size;i++){m.push([]);fn.push([]);for(j=0;j<size;j++){m[i].push(false);fn[i].push(false);}}
    var set=function(x,y,d){m[y][x]=d;fn[y][x]=true;};
    for(i=0;i<size;i++){set(6,i,i%2===0);set(i,6,i%2===0);}
    var finder=function(x,y){for(var dy=-4;dy<=4;dy++)for(var dx=-4;dx<=4;dx++){var d=Math.max(Math.abs(dx),Math.abs(dy)),xx=x+dx,yy=y+dy;if(xx>=0&&xx<size&&yy>=0&&yy<size)set(xx,yy,d!==2&&d!==4);}};
    finder(3,3);finder(size-4,3);finder(3,size-4);
    var pos=[];if(v>1){var na=Math.floor(v/7)+2,step=v===32?26:Math.ceil((v*4+4)/(na*2-2))*2;pos=[6];for(var p=size-7;pos.length<na;p-=step)pos.splice(1,0,p);}
    pos.forEach(function(a,ia){pos.forEach(function(c,ib){if((ia===0&&ib===0)||(ia===0&&ib===pos.length-1)||(ia===pos.length-1&&ib===0))return;
      for(var dy=-2;dy<=2;dy++)for(var dx=-2;dx<=2;dx++)set(a+dx,c+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1);});});
    var fmt=function(mask){var d=mask,r=d;for(var q=0;q<10;q++)r=(r<<1)^((r>>>9)*0x537);var bt=((d<<10)|r)^0x5412,g=function(n){return ((bt>>>n)&1)!==0;};
      for(var q=0;q<=5;q++)set(8,q,g(q));set(8,7,g(6));set(8,8,g(7));set(7,8,g(8));for(q=9;q<15;q++)set(14-q,8,g(q));
      for(q=0;q<8;q++)set(size-1-q,8,g(q));for(q=8;q<15;q++)set(8,size-15+q,g(q));set(8,size-8,true);};
    fmt(0);
    if(v>=7){var r7=v;for(i=0;i<12;i++)r7=(r7<<1)^((r7>>>11)*0x1F25);var vb=(v<<12)|r7;for(i=0;i<18;i++){var col=((vb>>>i)&1)!==0,a1=size-11+i%3,b1=Math.floor(i/3);set(a1,b1,col);set(b1,a1,col);}}
    var bi=0;for(var right=size-1;right>=1;right-=2){if(right===6)right=5;for(var vert=0;vert<size;vert++)for(j=0;j<2;j++){var x=right-j,up=((right+1)&2)===0,y=up?size-1-vert:vert;
      if(!fn[y][x]&&bi<cw.length*8){m[y][x]=((cw[bi>>>3]>>>(7-(bi&7)))&1)!==0;bi++;}}}
    var mf=[function(x,y){return (x+y)%2===0;},function(x,y){return y%2===0;},function(x){return x%3===0;},function(x,y){return (x+y)%3===0;},
      function(x,y){return (Math.floor(x/3)+Math.floor(y/2))%2===0;},function(x,y){return x*y%2+x*y%3===0;},function(x,y){return (x*y%2+x*y%3)%2===0;},function(x,y){return ((x+y)%2+x*y%3)%2===0;}];
    var apply=function(mk){for(var y=0;y<size;y++)for(var x=0;x<size;x++)if(!fn[y][x]&&mf[mk](x,y))m[y][x]=!m[y][x];};
    var penalty=function(){var p=0,dark=0,x,y;
      for(y=0;y<size;y++){var run=1;for(x=1;x<=size;x++){if(x<size&&m[y][x]===m[y][x-1])run++;else{if(run>=5)p+=run-2;run=1;}}}
      for(x=0;x<size;x++){run=1;for(y=1;y<=size;y++){if(y<size&&m[y][x]===m[y-1][x])run++;else{if(run>=5)p+=run-2;run=1;}}}
      for(y=0;y<size-1;y++)for(x=0;x<size-1;x++){var c=m[y][x];if(c===m[y][x+1]&&c===m[y+1][x]&&c===m[y+1][x+1])p+=3;}
      for(y=0;y<size;y++)for(x=0;x<size;x++)if(m[y][x])dark++;
      return p+Math.max(0,Math.ceil(Math.abs(dark*20-size*size*10)/(size*size))-1)*10;};
    var best=0,bp=1e9;for(var mk=0;mk<8;mk++){apply(mk);fmt(mk);var pe=penalty();if(pe<bp){bp=pe;best=mk;}apply(mk);}
    apply(best);fmt(best);return m;
  }
  function svg(text){var m=encode(text),n=m.length,q=4,d="";for(var y=0;y<n;y++)for(var x=0;x<n;x++)if(m[y][x])d+="M"+(x+q)+" "+(y+q)+"h1v1h-1z";
    return '<svg viewBox="0 0 '+(n+2*q)+' '+(n+2*q)+'" shape-rendering="crispEdges" role="img" aria-label="Código QR"><rect width="100%" height="100%" fill="#fff"/><path d="'+d+'" fill="#000"/></svg>';}
  return {encode:encode,svg:svg};
})();

// ---- Modo proyección para la pizarra digital
(function () {
  var main = document.querySelector('main'); if (!main || !document.querySelector('.with-side')) return;
  var h1 = main.querySelector('h1'); if (!h1) return;
  function slidesFromPage() {
    var out = [], obj = main.querySelector('.objetivo'), mt = main.querySelector('.materiales');
    if (main.querySelector('.ficha')) {
      out.push({t: h1.textContent, h: (main.querySelector('.ficha') ? main.querySelector('.ficha').outerHTML : '') + (obj ? obj.outerHTML : '') + (mt ? mt.outerHTML : '')});
    }
    // trocear por h2: cada sección es una diapositiva
    var cur = null;
    [].slice.call(main.children).forEach(function (el) {
      if (el.matches('.crumbs,h1,.cab,.led,.amplia,.ficha,.objetivo,.pn,.done-btn,.sigue,.ver-todos,.arranca,.proy-btn,.materiales,details.sim')) return;
      if (el.tagName === 'H2') { cur = {t: el.textContent, h: ''}; out.push(cur); return; }
      if (el.matches('.reto')) { out.push({t: el.querySelector('h2').textContent, h: el.querySelector('.guia').outerHTML}); cur = null; return; }
      if (el.matches('details.ayuda')) {
        var sum = el.querySelector('summary').textContent.trim(), c = el.cloneNode(true);
        c.querySelector('summary').remove(); c.querySelectorAll('.tab-panel:not(.on),.tab-bar,.hint').forEach(function (x) { x.remove(); });
        out.push({t: sum, h: c.innerHTML}); cur = null; return;
      }
      if (el.matches('.caja') && el.querySelector('.caja-t')) { var c2 = el.cloneNode(true), tt = c2.querySelector('.caja-t').textContent; c2.querySelector('.caja-t').remove(); out.push({t: tt, h: c2.innerHTML}); cur = null; return; }
      if (!cur) { cur = {t: h1.textContent, h: ''}; out.push(cur); }
      cur.h += el.outerHTML;
    });
    return out.filter(function (s) { return s.h.replace(/<[^>]+>/g, '').trim() || /<(img|svg)/.test(s.h); });
  }
  var b = document.createElement('button'); b.type = 'button'; b.className = 'proy-btn'; b.innerHTML = '⛶ Proyectar';
  b.title = 'Modo proyección para la pizarra digital (flechas para avanzar, Esc para salir)';
  h1.parentNode.insertBefore(b, h1);
  var M = null, S = [], i = 0;
  function show() {
    var s = S[i];
    M.querySelector('.proy-t').textContent = s.t;
    M.querySelector('.proy-n').textContent = (i + 1) + ' / ' + S.length;
    var body = M.querySelector('.proy-body'); body.innerHTML = s.h; body.scrollTop = 0;
    body.querySelectorAll('details:not(.paso-b)').forEach(function (d) { d.open = true; });
  }
  function open() {
    S = slidesFromPage(); if (!S.length) return; i = 0;
    M = document.createElement('div'); M.className = 'proy'; M.setAttribute('role', 'dialog'); M.setAttribute('aria-modal', 'true');
    M.innerHTML = '<div class="proy-h"><span class="proy-k">' + h1.textContent + '</span><h2 class="proy-t"></h2><button type="button" data-a="qr">QR</button><button type="button" data-a="x">✕ Salir</button></div>' +
      '<div class="proy-body"></div><div class="proy-f"><button type="button" data-a="p">← Anterior</button><span class="proy-n"></span><button type="button" data-a="n">Siguiente →</button></div>';
    document.body.appendChild(M); document.documentElement.style.overflow = 'hidden';
    M.addEventListener('click', function (ev) {
      var a = ev.target.closest('[data-a]'); if (!a) return; a = a.getAttribute('data-a');
      if (a === 'x') close(); else if (a === 'qr') qr(); else { i = (i + (a === 'n' ? 1 : -1) + S.length) % S.length; show(); }
    });
    show();
  }
  function close() { if (M) { M.remove(); M = null; document.documentElement.style.overflow = ''; } var q = document.querySelector('.proy-qr'); if (q) q.remove(); }
  function qr() {
    var old = document.querySelector('.proy-qr'); if (old) { old.remove(); return; }
    var w = document.createElement('div'); w.className = 'proy-qr';
    w.innerHTML = '<div>' + AQR.svg(location.href.split('#')[0]) + '<p>' + location.href.split('#')[0] + '</p><button type="button">Cerrar</button></div>';
    w.addEventListener('click', function (ev) { if (ev.target === w || ev.target.closest('button')) w.remove(); });
    document.body.appendChild(w);
  }
  b.onclick = open;
  document.addEventListener('keydown', function (ev) {
    if (!M) return;
    if (ev.key === 'Escape') close();
    else if (ev.key === 'ArrowRight' || ev.key === 'PageDown' || ev.key === ' ') { ev.preventDefault(); i = (i + 1) % S.length; show(); }
    else if (ev.key === 'ArrowLeft' || ev.key === 'PageUp') { ev.preventDefault(); i = (i - 1 + S.length) % S.length; show(); }
  });
})();

/* Enlace a la portada «Cacharreo en el aula» (pablomoraga.github.io) */
(function(){function f(){if(document.getElementById('pm-portada'))return;var a=document.createElement('a');a.id='pm-portada';a.href='https://pablomoraga.github.io/';a.textContent='\u2190 Cacharreo en el aula';a.title='M\u00e1s recursos de Pablo Moraga';a.style.cssText='position:fixed;left:12px;bottom:12px;z-index:9999;background:#fff;color:#123b52;border:2px solid #123b52;border-radius:999px;padding:6px 12px;font:700 13px/1.2 system-ui,-apple-system,Segoe UI,sans-serif;text-decoration:none;box-shadow:3px 3px 0 #ffb627';var s=document.createElement('style');s.textContent='@media print{#pm-portada{display:none}}';document.head.appendChild(s);document.body.appendChild(a)}if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',f)}else{f()}})();
