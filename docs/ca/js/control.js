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
      mFuera: 'El robot no está sobre el tapete. Ponlo dentro para poder moverlo.', mCallado: 'El robot no contesta. Acércalo o vuelve a conectarlo.', mVa: 'Va hacia', mLlega: 'Ha llegado a', mDesv: 'Se ha desviado', mNoLlega: 'No ha llegado. Mira si algo lo bloquea.', mPara: 'Robot parado.', mBorde: 'Freno en el borde del tapete.', mFin: 'Ruta terminada.', mParada: 'Parada', mPon: 'Marca al menos una parada.', mTapete: 'Pon este tapete debajo del robot real:',
      ordenes: 'Dar órdenes', aRutaD: 'También puedes arrastrar el dedo o el ratón para dibujar el camino.', aOrdenes: 'Escribe qué tiene que hacer el robot. Separa las órdenes con comas.', plan: 'Lo que hará el robot', noEnt: 'No lo entiendo', noHay: 'Escribe al menos una orden.', corrige: 'Corrige primero lo que no se entiende.', ejemplos: 'Ejemplos', mOrden: 'Orden', mHecho: 'Todas las órdenes cumplidas.', mGiro: 'No ha terminado el giro. Mira si algo lo bloquea.',
      ej: ['Ve a «%», espera 2 segundos y vuelve al inicio', 'Avanza 8 cm, gira a la derecha. Repite 4 veces', 'Pon cara de sorpresa, pita, da media vuelta y pon cara feliz'],
      oVe: 'Ir a', oEsp: 'Esperar', oAv: 'Avanzar', oGd: 'Girar a la derecha', oGi: 'Girar a la izquierda', oMi: 'Mirar hacia', oCa: 'Poner cara', oPi: 'Pitar', oAb: 'Abrir la pinza', oCi: 'Cerrar la pinza', oIn: 'Volver al inicio', oRe: 'Todo, % veces',
      modulos: 'Módulos', aMod: 'Engancha el módulo delante del robot. Mientras mide, también puedes conducir.', mTof: 'Distancia (ToF)', mLuz: 'Luz (DLight)', radar: 'Hacer un radar', mapa: 'Hacer un mapa de luz', luces: 'Panel de luces (NeoPixel)', colores: ['rojo', 'naranja', 'amarillo', 'verde', 'azul', 'morado', 'blanco', 'apagado'], oLu: 'Luces', borraM: 'Borrar medidas', sol: 'Ver lo escondido', escTof: 'En el robot simulado hay tres objetos escondidos en el tapete. Búscalos con el radar.', escLuz: 'En el robot simulado hay una lámpara escondida. Búscala con el mapa de luz.', realTof: 'Coloca objetos sobre el tapete y deja sitio para que el robot gire.', realLuz: 'Despeja el tapete y pon una lámpara cerca.', mRadar: 'El robot gira y mide la distancia.', mMapa: 'El robot recorre el tapete y mide la luz.', fRadar: 'Radar terminado.', cerca: 'Lo más cercano está a', nada: 'No ha encontrado nada en el tapete.', fMapa: 'Mapa terminado. Más luz:', menos: 'Menos luz:', mSinMod: 'No se detecta el módulo. Comprueba que está bien enganchado.', mViejo: 'El robot lleva una versión anterior del programa. Vuelve a cargar el de esta página.', mSinLuz: 'El sensor solo envía ceros. Comprueba que el módulo está bien enganchado.', menosL: 'menos luz', masL: 'más luz',
      pinza: 'Pinza', abre: 'Abrir', cierra: 'Cerrar', reto: 'Reto de recogida', retoT: 'Reparte cinco cristales por el tapete y recógelos pasando por encima: basta con tocarlos. ¿En qué orden harás el camino más corto?', reparte: 'Repartir cristales', otra: 'Otros cristales', igual: 'Repetir los mismos', deja: 'Dejar el reto', cristal: 'Cristal', de: 'de', mReto: 'Cristales repartidos. El recorrido cuenta desde donde está el robot.', retoF: '¡Recogidos los cinco! Tu recorrido:', retoM: 'El camino más corto por sus centros:', diario: 'Diario'},
    ca: {sinRobot: 'Robot simulat', conecta: 'Connecta CoCube', suelta: 'Desconnecta', buscando: 'Buscant…', robot: 'CoCube connectat', full: 'Pantalla completa', elige: 'Tria el tapet', antes: 'Tapet anterior', despues: 'Tapet següent', punto: 'Anar a un punt', conduce: 'Conduir', ruta: 'Traçar una ruta',
      rejilla: 'Quadrícula', lugares: 'Llocs', rastro: 'Rastre', borra: 'Esborra el rastre', para: 'ATURA', vel: 'Velocitat', ir: 'Ves-hi', lugar: 'Lloc', otro: 'Tria un lloc…', mira: 'Mirar cap', arriba: 'amunt', abajo: 'avall', izq: "a l'esquerra", der: 'a la dreta',
      aPunto: 'Prem al tapet o arrossega el robot fins a la seva destinació. També pots escriure les coordenades.', aConduce: 'Mantén premudes les fletxes de la pantalla o les del teclat. Quan les deixes anar, el robot es para.', aRuta: 'Prem al tapet per marcar les parades, en ordre.',
      empieza: 'Comença', quita: "Treu l'última", vacia: 'Buida', repite: 'Repeteix sense parar', copia: 'Copia en Python', copiado: 'Copiat', paradas: 'parades', total: 'en total', datos: 'Dades en directe', x: 'X', y: 'Y', ang: 'Angle', v: 'Velocitat', d: 'Recorregut', bat: 'Bateria', tap: 'Al tapet', ret: 'Resposta',
      si: 'Sí', no: 'No', caras: 'Expressió', feliz: 'Feliç', corazon: 'Cor', sorpresa: 'Sorpresa', enfado: 'Enfadat', pita: 'Xiula', grafica: 'Posició en els últims 30 segons', ahora: 'ara', registro: 'Registre', csv: 'Baixa el CSV', cero: 'Posa a zero', hora: 'Temps (s)', cur: 'Punter', destino: 'Destinació',
      mSim: 'Estàs manejant un robot simulat. Connecta el teu CoCube perquè ho repeteixi al tapet real.', mCon: 'CoCube connectat. El que veus a la pantalla és la posició que envia el robot.', mSin: "Hi ha connexió, però no arriben dades. Carrega al robot el programa d'aquesta pàgina.", mCorte: "S'ha perdut la connexió. Torna el robot simulat.", mCancela: "No s'ha connectat cap robot.", mNo: 'Per connectar el robot cal Chrome o Edge amb Bluetooth, en ordinador o Android.',
      mFuera: "El robot no és sobre el tapet. Posa'l a dins per poder moure'l.", mCallado: "El robot no contesta. Acosta'l o torna'l a connectar.", mVa: 'Va cap a', mLlega: 'Ha arribat a', mDesv: "S'ha desviat", mNoLlega: 'No ha arribat. Mira si alguna cosa el bloqueja.', mPara: 'Robot aturat.', mBorde: 'Fre a la vora del tapet.', mFin: 'Ruta acabada.', mParada: 'Parada', mPon: 'Marca almenys una parada.', mTapete: 'Posa aquest tapet sota el robot real:',
      ordenes: 'Donar ordres', aRutaD: 'També pots arrossegar el dit o el ratolí per dibuixar el camí.', aOrdenes: 'Escriu què ha de fer el robot. Separa les ordres amb comes.', plan: 'El que farà el robot', noEnt: 'No ho entenc', noHay: 'Escriu almenys una ordre.', corrige: "Corregeix primer el que no s'entén.", ejemplos: 'Exemples', mOrden: 'Ordre', mHecho: 'Totes les ordres complertes.', mGiro: 'No ha acabat el gir. Mira si alguna cosa el bloqueja.',
      ej: ["Ves a «%», espera 2 segons i torna a l'inici", 'Avança 8 cm, gira a la dreta. Repeteix 4 vegades', 'Posa cara de sorpresa, xiula, fes mitja volta i posa cara feliç'],
      oVe: 'Anar a', oEsp: 'Esperar', oAv: 'Avançar', oGd: 'Girar a la dreta', oGi: "Girar a l'esquerra", oMi: 'Mirar cap a', oCa: 'Posar cara', oPi: 'Xiular', oAb: 'Obrir la pinça', oCi: 'Tancar la pinça', oIn: "Tornar a l'inici", oRe: 'Tot, % vegades',
      modulos: 'Mòduls', aMod: 'Enganxa el mòdul davant del robot. Mentre mesura, també pots conduir.', mTof: 'Distància (ToF)', mLuz: 'Llum (DLight)', radar: 'Fes un radar', mapa: 'Fes un mapa de llum', luces: 'Panell de llums (NeoPixel)', colores: ['vermell', 'taronja', 'groc', 'verd', 'blau', 'lila', 'blanc', 'apagat'], oLu: 'Llums', borraM: 'Esborra les mesures', sol: "Mostra el que hi ha amagat", escTof: 'Al robot simulat hi ha tres objectes amagats al tapet. Busca’ls amb el radar.', escLuz: 'Al robot simulat hi ha un llum amagat. Busca’l amb el mapa de llum.', realTof: 'Col·loca objectes sobre el tapet i deixa lloc perquè el robot giri.', realLuz: 'Buida el tapet i posa un llum a prop.', mRadar: 'El robot gira i mesura la distància.', mMapa: 'El robot recorre el tapet i mesura la llum.', fRadar: 'Radar acabat.', cerca: 'El més proper és a', nada: 'No ha trobat res al tapet.', fMapa: 'Mapa acabat. Més llum:', menos: 'Menys llum:', mSinMod: 'No es detecta el mòdul. Comprova que està ben enganxat.', mViejo: "El robot porta una versió anterior del programa. Torna a carregar el d'aquesta pàgina.", mSinLuz: 'El sensor només envia zeros. Comprova que el mòdul està ben enganxat.', menosL: 'menys llum', masL: 'més llum',
      pinza: 'Pinça', abre: 'Obre', cierra: 'Tanca', reto: 'Repte de recollida', retoT: "Reparteix cinc cristalls pel tapet i recull-los passant-hi per sobre: n'hi ha prou de tocar-los. En quin ordre faràs el camí més curt?", reparte: 'Reparteix cristalls', otra: 'Uns altres cristalls', igual: 'Repeteix els mateixos', deja: 'Deixa el repte', cristal: 'Cristall', de: 'de', mReto: 'Cristalls repartits. El recorregut compta des d’on és el robot.', retoF: 'Has recollit els cinc! El teu recorregut:', retoM: 'El camí més curt pels seus centres:', diario: 'Diari'},
    en: {sinRobot: 'Simulated robot', conecta: 'Connect CoCube', suelta: 'Disconnect', buscando: 'Searching…', robot: 'CoCube connected', full: 'Full screen', elige: 'Choose the mat', antes: 'Previous mat', despues: 'Next mat', punto: 'Go to a point', conduce: 'Drive', ruta: 'Plan a route',
      rejilla: 'Grid', lugares: 'Places', rastro: 'Trail', borra: 'Clear trail', para: 'STOP', vel: 'Speed', ir: 'Go', lugar: 'Place', otro: 'Choose a place…', mira: 'Face', arriba: 'up', abajo: 'down', izq: 'left', der: 'right',
      aPunto: 'Click on the mat or drag the robot to its destination. You can also type the coordinates.', aConduce: 'Hold down the arrows on the screen or on the keyboard. When you let go, the robot stops.', aRuta: 'Click on the mat to mark the stops, in order.',
      empieza: 'Start', quita: 'Remove the last one', vacia: 'Clear', repite: 'Repeat non-stop', copia: 'Copy as Python', copiado: 'Copied', paradas: 'stops', total: 'in total', datos: 'Live data', x: 'X', y: 'Y', ang: 'Angle', v: 'Speed', d: 'Distance', bat: 'Battery', tap: 'On the mat', ret: 'Response',
      si: 'Yes', no: 'No', caras: 'Expression', feliz: 'Happy', corazon: 'Heart', sorpresa: 'Surprised', enfado: 'Angry', pita: 'Beep', grafica: 'Position over the last 30 seconds', ahora: 'now', registro: 'Log', csv: 'Download CSV', cero: 'Reset', hora: 'Time (s)', cur: 'Pointer', destino: 'Target',
      mSim: 'You are driving a simulated robot. Connect your CoCube so it repeats the moves on the real mat.', mCon: 'CoCube connected. What you see on the screen is the position sent by the robot.', mSin: "There is a connection, but no data is arriving. Load this page's program onto the robot.", mCorte: 'The connection was lost. The simulated robot is back.', mCancela: 'No robot was connected.', mNo: 'To connect the robot you need Chrome or Edge with Bluetooth, on a computer or Android.',
      mFuera: 'The robot is not on the mat. Put it inside so you can move it.', mCallado: 'The robot is not answering. Bring it closer or connect it again.', mVa: 'Going to', mLlega: 'It has reached', mDesv: 'It is off by', mNoLlega: "It didn't arrive. Check whether something is blocking it.", mPara: 'Robot stopped.', mBorde: 'Brake at the edge of the mat.', mFin: 'Route finished.', mParada: 'Stop', mPon: 'Mark at least one stop.', mTapete: 'Put this mat under the real robot:',
      ordenes: 'Give orders', aRutaD: 'You can also drag your finger or the mouse to draw the path.', aOrdenes: 'Write what the robot has to do. Separate the orders with commas.', plan: 'What the robot will do', noEnt: "I don't understand", noHay: 'Write at least one order.', corrige: 'First fix the part that is not understood.', ejemplos: 'Examples', mOrden: 'Order', mHecho: 'All orders completed.', mGiro: "It didn't finish the turn. Check whether something is blocking it.",
      ej: ['Go to «%», wait 2 seconds and go back to the beginning', 'Move forward 8 cm, turn right. Repeat 4 times', 'Make a surprised face, beep, turn around and make a happy face'],
      oVe: 'Go to', oEsp: 'Wait', oAv: 'Move forward', oGd: 'Turn right', oGi: 'Turn left', oMi: 'Face', oCa: 'Show face', oPi: 'Beep', oAb: 'Open the gripper', oCi: 'Close the gripper', oIn: 'Go back to the beginning', oRe: 'Everything, % times',
      modulos: 'Modules', aMod: 'Attach the module to the front of the robot. You can also drive while it measures.', mTof: 'Distance (ToF)', mLuz: 'Light (DLight)', radar: 'Run the radar', mapa: 'Make a light map', luces: 'Light panel (NeoPixel)', colores: ['red', 'orange', 'yellow', 'green', 'blue', 'purple', 'white', 'off'], oLu: 'Lights', borraM: 'Clear measurements', sol: 'Show what is hidden', escTof: 'With the simulated robot, three objects are hidden on the mat. Find them with the radar.', escLuz: 'With the simulated robot, a lamp is hidden. Find it with the light map.', realTof: 'Place objects on the mat and leave room for the robot to turn.', realLuz: 'Clear the mat and put a lamp nearby.', mRadar: 'The robot turns and measures the distance.', mMapa: 'The robot sweeps the mat and measures the light.', fRadar: 'Radar finished.', cerca: 'The nearest thing is at', nada: 'It found nothing on the mat.', fMapa: 'Map finished. Most light:', menos: 'Least light:', mSinMod: 'The module is not detected. Check that it is properly attached.', mViejo: "The robot has an older version of the program. Load the one on this page again.", mSinLuz: 'The sensor only sends zeros. Check that the module is properly attached.', menosL: 'less light', masL: 'more light',
      pinza: 'Gripper', abre: 'Open', cierra: 'Close', reto: 'Collection challenge', retoT: 'Scatter five crystals over the mat and collect them by driving over them: just touching them is enough. Which order gives the shortest path?', reparte: 'Scatter crystals', otra: 'New crystals', igual: 'Repeat the same ones', deja: 'Leave the challenge', cristal: 'Crystal', de: 'of', mReto: 'Crystals scattered. The distance counts from where the robot is.', retoF: 'All five collected! Your path:', retoM: 'The shortest path through their centres:', diario: 'Diary'}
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

  // ------------------------------------------------------------------ órdenes escritas: busca palabras conocidas, sin enviar el texto a ningún sitio
  var LEX = {
    es: {y: 'y|luego|despues|entonces', esp: 'espera\\w*|pausa', av: 'avanza\\w*|adelante', gi: 'gira\\w*', mv: 'media vuelta|date la vuelta', mi: 'mira\\w*|apunta\\w*', de: 'derecha', iz: 'izquierda', ar: 'arriba', ab: 'abajo', c: ['feliz|content[oa]|sonrie\\w*', 'corazon|enamorad[oa]', 'sorpresa|sorprendid[oa]', 'enfad\\w*'], lu: 'luces|luz', co: ['roj[oa]s?', 'naranjas?', 'amarill[oa]s?', 'verdes?', 'azul|azules', 'morad[oa]s?|violetas?', 'blanc[oa]s?', 'apaga\\w*'], pi: 'pita\\w*|pitido|suena', op: 'abre\\w*', cl: 'cierra\\w*', ini: 'inicio|principio', vu: 'vuelve|regresa', re: 'repite\\w*|repetir', art: 'el|la|los|las', ve: 've|ir|vete|lleva|hasta', num: 'cero un dos tres cuatro cinco seis siete ocho nueve diez', una: 'una|uno'},
    ca: {y: 'i|despres|llavors|tot seguit', esp: 'espera\\w*|pausa', av: 'avanca\\w*|endavant', gi: 'gira\\w*', mv: 'mitja volta', mi: 'mira\\w*|apunta\\w*', de: 'dreta', iz: 'esquerra', ar: 'amunt|dalt', ab: 'avall|baix', c: ['felic|content[a]?|somriu\\w*', 'cor|enamorad[oa]|enamorat', 'sorpresa|sorpres', 'enfada\\w*'], lu: 'llums?', co: ['vermell(?:a|s|es)?', 'taronj(?:a|es)', 'gro(?:c|ga|cs|gues)', 'ver(?:d|da|ds|des)', 'bla(?:u|va|us|ves)', 'liles|lila|violeta|violetes', 'blan(?:c|ca|cs|ques)', 'apaga\\w*'], pi: 'xiula\\w*|pita\\w*', op: 'obre\\w*', cl: 'tanca\\w*', ini: 'inici|principi', vu: 'torna', re: 'repeteix\\w*|repetir', art: 'el|la|els|les|l', ve: 'ves|vés|anar|fins', num: 'zero un dos tres quatre cinc sis set vuit nou deu', una: 'una|dues'},
    en: {y: 'and|then|after that', esp: 'wait\\w*|pause', av: 'forwards?|advance|ahead', gi: 'turn\\w*|rotate', mv: 'turn around|half turn', mi: 'face|look\\w*|point\\w*', de: 'right', iz: 'left', ar: 'up', ab: 'down', c: ['happy|smil\\w*', 'heart|love', 'surprised?', 'angry'], lu: 'lights?', co: ['red', 'orange', 'yellow', 'green', 'blue', 'purple|violet', 'white', 'off'], pi: 'beep\\w*', op: 'open\\w*', cl: 'close\\w*', ini: 'beginning|start', vu: 'come back|go back|return', re: 'repeat\\w*', art: 'the', ve: 'go|move|drive', num: 'zero one two three four five six seven eight nine ten', una: 'a|an'}
  }[LANG];
  function llano(t) { return t.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function re(p, f) { return new RegExp('(^|[^a-zA-Z0-9])(?:' + p + ')(?![a-zA-Z0-9])', f || ''); }
  function rx(t) { return t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function corto(n) { var q = n.replace(/\s*\(.*?\)/g, '').replace(/^\d+\.\s*/, '').split(' · '); return (q[1] && q[0].length < 3 ? q[1] : q[0]).trim(); }
  function alias(L) {                                                // maneras de nombrar cada lugar, de la más larga a la más corta; las que valen para dos lugares distintos se quitan
    var d = {}, todo = Object.keys(LEX).filter(function (k) { return k !== 'num' && k !== 'ini' && k !== 'art'; }).map(function (k) { return Array.isArray(LEX[k]) ? LEX[k].join('|') : LEX[k]; }).join('|');
    function mete(a, i) { a = a.trim(); if (!a) return; if (!d[a]) d[a] = [i]; else if (d[a].indexOf(i) < 0) d[a].push(i); }
    L.forEach(function (l, i) {
      var n = llano(l.n); mete(n.toLowerCase(), i);
      n.replace(/^\d+\.\s*/, '').split(' · ').concat(n.replace(/\s*\(.*?\)/g, '').replace(/^\d+\.\s*/, '').split(' · ')).forEach(function (p) {
        p = p.trim(); if (/^[A-Z]$/.test(p)) { mete(p, i); return; } p = p.toLowerCase().replace(new RegExp('^(' + LEX.art + ')[ \'’]'), ''); if (p.length > 2 || /\d/.test(p)) mete(p, i);
        p.split(/[^a-z0-9]+/).forEach(function (w) { if (w.length > 3 && !re(todo).test(w)) mete(w, i); });
      });
    });
    return Object.keys(d).filter(function (a) { return d[a].every(function (i) { return L[i].n === L[d[a][0]].n; }); }).sort(function (a, b) { return b.length - a.length; }).map(function (a) { return [a, d[a]]; });
  }
  function entiende(texto, L, p0) {                                  // texto → {pasos, veces}. Cada paso: [qué, datos…] o ['?', texto]
    var s = llano(texto).replace(/[«»"“”§¤]/g, ' '), A = alias(L), P = [], veces = 1, p = {x: p0.x, y: p0.y, a: p0.a};
    A.forEach(function (a, i) { if (/^[A-Z]$/.test(a[0])) s = s.replace(new RegExp('(^|[^a-zA-Z0-9])' + a[0] + '(?=\\s*([,;.\\n]|$|(?:' + LEX.y + ')(?![a-zA-Z])))', 'g'), '$1§' + i + '§'); });
    s = s.toLowerCase(); A.forEach(function (a, i) { if (!/^[A-Z]$/.test(a[0])) s = s.replace(new RegExp('(^|[^a-z0-9§])' + rx(a[0]) + '(?![a-z0-9§])', 'g'), '$1§' + i + '§'); });
    s = s.replace(/(^|[^a-z0-9])x\s*[=:]?\s*(\d+)\s*(?:,|(?:y|i|and)(?![a-z]))?\s*(?:y\s*[=:]?\s*)?(\d+)/g, '$1¤$2_$3¤').replace(/(^|[^\d_¤§.])(\d{2,3})\s*[, ]\s*(\d{2,3})(?![\d_¤§])/g, '$1¤$2_$3¤').replace(/(^|[^\d_¤§.])(\d{1,3}), (\d{1,3})(?![\d_¤§])/g, '$1¤$2_$3¤');
    s.split(new RegExp('[;\\n:]|,(?!\\d)|\\.(?!\\d)|(?:^|[^a-z0-9])(?:' + LEX.y + ')(?![a-z0-9])')).forEach(function (f) {
      f = f.replace(/[¿?¡!]/g, '').trim(); if (!f) return;
      var lu = /§(\d+)§/.exec(f), co = /¤(\d+)_(\d+)¤/.exec(f), g = f.replace(/§\d+§|¤\d+_\d+¤/g, ' '), nu = /\d+(?:[.,]\d+)?/.exec(g), n = nu ? parseFloat(nu[0].replace(',', '.')) : null, t = null, h = function (k) { return re(k).test(f); };
      if (n === null) LEX.num.split(' ').forEach(function (w, i) { if (h(w)) n = i; }); if (n === null && LANG === 'ca' && h('dues')) n = 2; if (n === null && h(LEX.una)) n = 1;
      if (lu) { var c = A[+lu[1]][1].map(function (i) { return L[i]; }).sort(function (a, b) { return Math.hypot(a.x - p.x, a.y - p.y) - Math.hypot(b.x - p.x, b.y - p.y); })[0]; t = {x: c.x, y: c.y, n: corto(c.n)}; } else if (co) t = {x: +co[1], y: +co[2], n: 'X ' + co[1] + ', Y ' + co[2]};
      var q, dir = h(LEX.de) ? 90 : h(LEX.iz) ? 270 : h(LEX.ar) ? 180 : h(LEX.ab) ? 0 : null, ca = -1; LEX.c.forEach(function (w, i) { if (h(w)) ca = i; }); var lz = -1; if (h(LEX.lu)) LEX.co.forEach(function (w, i) { if (h(w)) lz = i; });
      if (t && (co && (t.x > 300 || t.y > 200))) q = ['?', t.n];
      else if (t && h(LEX.mi)) q = ['mira', null, t.n, t];
      else if (t) q = ['ve', t.x, t.y, t.n];
      else if (lz >= 0) q = ['luces', lz];
      else if (h(LEX.re) && n) { veces = lim(Math.round(n), 1, 10); return; }
      else if (h(LEX.esp)) q = ['espera', lim(n === null ? 1 : n, 0, 60)];
      else if (h(LEX.mv)) q = ['gira', 180];
      else if (h(LEX.gi) && (dir === 90 || dir === 270)) q = ['gira', (dir === 90 ? 1 : -1) * (n === null ? 90 : lim(n, 0, 360))];
      else if (h(LEX.av) && n) q = ['avanza', lim(n, 0, 40)];
      else if (ca >= 0) q = ['cara', ca];
      else if (h(LEX.mi) && (dir !== null || n !== null)) q = ['mira', dir !== null ? dir : norm(n), null];
      else if (h(LEX.pi)) q = ['pita']; else if (h(LEX.op)) q = ['pinza', 1]; else if (h(LEX.cl)) q = ['pinza', 0];
      else if (h(LEX.ini) || new RegExp('^(?:' + LEX.vu + ')$').test(f)) q = ['ini'];
      else q = ['?', f.replace(/§(\d+)§/g, function (m, i) { return A[+i][0]; }).replace(/¤(\d+)_(\d+)¤/g, '$1, $2')];
      if (P.length < 40) P.push(q); if (q[0] === 've') { p.x = q[1]; p.y = q[2]; }
    });
    return {pasos: P, veces: veces};
  }

  // ------------------------------------------------------------------ enlace con el robot. Simulado o real, los dos hablan igual: «número orden datos» y «dato X Y ángulo tapete batería número»
  function Simulado(x, y, a) {
    var L = this; this.S = new G.CoSim(PROG, {x: x, y: y, a: a, mat: true, emite: function (t) { if (L.oye && /^dato /.test(t)) L.oye(t); }}); sensores(this.S); this.S.start(); this.t = performance.now();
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
  var st = {x: 150, y: 100, a: 180, tap: 1, bat: null, v: 0, d: 0, ret: null, cara: 'happy', modo: 'punto', vel: 30, meta: null, fan: null, ruta: [], paso: -1, pl: -1, plan: {pasos: [], veces: 1}, fin: null, traza: null, t0: performance.now(), ult: 0};
  var enl = null, real = false, seq = Date.now() % 90000 + 1, pend = null, hist = [], ancla = null, teclas = {}, girando = 0;
  function orden(txt, segura) {                                      // las órdenes seguras se repiten hasta que el robot devuelve su número
    seq++; var t = seq + ' ' + txt; if (segura !== false) pend = {n: seq, t: t, ini: performance.now(), ult: performance.now(), v: 1}; enl.di(t, segura === false);
  }
  function recibe(t) {
    var m = /^dato (-?\d+) (-?\d+) (-?\d+) (\d) (-?\d+) (\d+)(?: (\w+) (-?\d+))?/.exec(t); if (!m) return;
    var n = performance.now(), x = +m[1], y = +m[2], salto = Math.hypot(x - st.x, y - st.y) > 45, ahora = (n - st.t0) / 1000;
    if (real && !st.ult) di(T.mCon + ' ' + T.mTapete + ' ' + mat.n + '.', 'bien');
    var antes = st.tap; st.ult = n; st.tap = +m[4]; st.bat = lim(+m[5], 0, 100); st.a = norm(+m[3]);
    if (st.tap) { st.x = lim(x, 0, 300); st.y = lim(y, 0, 200); }
    if (pend && +m[6] >= pend.n && +m[6] < pend.n + 50) { st.ret = Math.round(n - pend.ini); pend = null; }
    if (!real && !st.tap) { var s = enl.S; s.l = s.r = 0; s.x = lim(s.x, 14, 286); s.y = lim(s.y, 14, 186); }      // el robot simulado vuelve al borde
    if (antes && !st.tap) { di(T.mFuera, 'mal'); alto(true); }
    if (!st.tap || salto || !ancla) ancla = st.tap ? [st.x, st.y] : null;
    else { var q = Math.hypot(st.x - ancla[0], st.y - ancla[1]); if (q >= 3) { st.d += q; if (reto && !reto.fin) reto.d += q; rastro(ancla, [st.x, st.y]); ancla = [st.x, st.y]; } }
    hist.push([ahora, st.x, st.y, st.a, 0, st.d, st.bat, st.tap, m[7] === 'tof' && +m[8] > 0 ? +m[8] : '', m[7] === 'luz' ? +m[8] : '']); if (hist.length > 40000) hist.shift();
    for (var i = hist.length - 1; i > 0 && ahora - hist[i][0] < .6;) i--;
    var h = hist[i], dt = ahora - h[0]; st.v = dt > .2 && !salto && st.tap && h[7] ? Math.hypot(st.x - h[1], st.y - h[2]) / dt * MM / 10 : 0; if (st.v < .5) st.v = 0;
    hist[hist.length - 1][4] = st.v; recoge(); mide(m[7], +m[8]); if (st.ba && st.ba.espera && mod.v !== null) { st.ba.espera = false; barre(); } llega(); pinta();
  }
  function usa(e) {
    if (enl) enl.suelta(); enl = e; if (hist.length) hist.push([(performance.now() - st.t0) / 1000, st.x, st.y, st.a, 0, st.d, st.bat, 0]); pend = null; ancla = null; st.ult = 0; st.ret = null; enl.oye = recibe; real = e instanceof Real; app.classList.toggle('ct-real', real);
    var b = $('[data-a=conecta]'); b.textContent = real ? T.suelta : T.conecta; $('.ct-con b').textContent = real ? T.robot : T.sinRobot; mod.s = ''; st.ra = st.ba = null; mod.pts = []; mod.luz = {}; rob.style.boxShadow = ''; rob.classList.remove('pinza'); textoMod(); capas();
  }
  function simula() { usa(new Simulado(st.tap ? st.x : 150, st.tap ? st.y : 100, st.a)); }

  // ------------------------------------------------------------------ movimientos
  function va(x, y) { x = Math.round(lim(x, 12, 288)); y = Math.round(lim(y, 12, 188)); if (!st.tap) { di(T.mFuera, 'mal'); return false; } st.meta = {x: x, y: y, t: performance.now(), quieto: 0, v: 0}; orden('ve ' + x + ' ' + y + ' ' + st.vel); di(T.mVa + ' X ' + x + ', Y ' + y + '.'); return true; }
  function llega() {
    var m = st.meta, n = performance.now(); if (!m || pend) return; var q = Math.hypot(st.x - m.x, st.y - m.y);
    if (st.v > 0) { m.quieto = 0; return; } if (!m.quieto) { m.quieto = n; return; } if (n - m.quieto < (q <= 9 ? 350 : 4500)) return;
    if (q > 9 && m.v++ < 2) { m.quieto = 0; orden('ve ' + m.x + ' ' + m.y + ' ' + st.vel); return; }
    st.meta = null; if (q > 9) { di(T.mNoLlega, 'mal'); corta(); return; }
    di(T.mLlega + ' X ' + st.x + ', Y ' + st.y + '. ' + T.mDesv + ' ' + Math.round(q * MM) + ' mm.', 'bien'); if (st.paso >= 0) sigue(); else if (st.pl >= 0) paso(); else if (st.ba) barre();
  }
  function sigue() {
    st.paso++; if (st.paso >= st.ruta.length) { if ($('[data-o=repite]').checked && st.ruta.length > 1) st.paso = 0; else { st.paso = -1; ficha(); di(T.mFin, 'bien'); return; } }
    var p = st.ruta[st.paso]; if (va(p[0], p[1])) di(T.mParada + ' ' + (st.paso + 1) + '/' + st.ruta.length + ' · X ' + p[0] + ', Y ' + p[1]); else st.paso = -1; ficha();
  }
  function alto(callado) { teclas = {}; girando = 0; st.meta = null; corta(); orden('para'); if (!callado) di(T.mPara); capas(); }
  function conduce() {
    if (st.ra) { if (Object.keys(teclas).length) corta(); else { gira(); return; } }
    var f = (teclas.w ? 1 : 0) - (teclas.s ? 1 : 0), g = (teclas.a ? 1 : 0) - (teclas.d ? 1 : 0);
    if (!f && !g) { if (girando) { girando = 0; orden('para'); } return; }
    if (!st.tap) { teclas = {}; marca(); di(T.mFuera, 'mal'); return; }
    if (performance.now() - st.ult > 1200) { teclas = {}; marca(); girando = 0; orden('para'); di(st.ult ? T.mCallado : T.mSin, 'mal'); return; }      // sin datos recientes no se conduce a ciegas
    if (!girando) corta();
    var k = st.a / R2, m = 12 + st.vel * .5, nx = st.x + f * m * Math.sin(k), ny = st.y + f * m * Math.cos(k), fuera = nx < 8 && st.x - nx > 2 || nx > 292 && nx - st.x > 2 || ny < 8 && st.y - ny > 2 || ny > 192 && ny - st.y > 2;
    if (f && fuera) { f = 0; di(T.mBorde); if (!g) { if (girando) { girando = 0; orden('para'); } return; } }
    var v = f * st.vel, w = g * Math.max(10, Math.round(st.vel * (f ? .35 : .6))); st.meta = null; girando = 1; orden('ruedas ' + lim(v - w, -50, 50) + ' ' + lim(v + w, -50, 50), false);
  }

  // ------------------------------------------------------------------ plan de órdenes
  var CARAS = ['happy', 'heart', 'surprised', 'angry'], CT = ['feliz', 'corazon', 'sorpresa', 'enfado'];
  function dice(q) {
    switch (q[0]) { case 've': return T.oVe + ' ' + q[3]; case 'espera': return T.oEsp + ' ' + num(q[1], q[1] % 1 ? 1 : 0) + ' s'; case 'avanza': return T.oAv + ' ' + num(q[1], q[1] % 1 ? 1 : 0) + ' cm'; case 'gira': return (q[1] < 0 ? T.oGi : T.oGd) + ' ' + Math.abs(q[1]) + '°';
      case 'mira': return T.oMi + ' ' + (q[2] || q[1] + '°'); case 'cara': return T.oCa + ': ' + T[CT[q[1]]].toLowerCase(); case 'luces': return T.oLu + ': ' + T.colores[q[1]]; case 'pita': return T.oPi; case 'pinza': return q[1] ? T.oAb : T.oCi; case 'ini': return T.oIn; }
    return T.noEnt + ': «' + q[1] + '»';
  }
  function relee() {
    st.plan = entiende($('.ct-txt').value, mat.l, st); var n = st.plan.pasos.length; $('.ct-plan').innerHTML = st.plan.pasos.map(function (q, i) { return '<li class="' + (q[0] === '?' ? 'mal' : i === st.pl ? 'on' : '') + '">' + esc(dice(q)) + '</li>'; }).join('') + (n && st.plan.veces > 1 ? '<li class="re">' + T.oRe.replace('%', st.plan.veces) + '</li>' : ''); $('.ct-plan').hidden = $('.ct-plt').hidden = !n; $('.ct-ej').hidden = !!n; $('[data-a=limpia]').disabled = !n || st.pl >= 0;
  }
  function resalta() { $$('.ct-plan li').forEach(function (l, i) { l.classList.toggle('on', i === st.pl); }); var b = $('[data-a=manda]'); b.disabled = st.pl >= 0; $('[data-a=limpia]').disabled = st.pl >= 0 || !st.plan.pasos.length; $('.ct-txt').readOnly = st.pl >= 0; var c = $('.ct-plan .on'); if (c) $('.ct-plan').scrollTop = c.offsetTop - 40; }
  function manda() {
    relee(); var P = st.plan.pasos; if (!P.length) { di(T.noHay, 'mal'); return; } if (P.some(function (q) { return q[0] === '?'; })) { di(T.corrige, 'mal'); return; }
    if (!st.tap) { di(T.mFuera, 'mal'); return; } corta(); st.meta = null; st.ori = {x: st.x, y: st.y}; st.vez = 1; st.pl = -1; paso();
  }
  function paso() {                                                  // empieza la orden siguiente
    st.pl++; if (st.pl >= st.plan.pasos.length) { if (st.vez++ < st.plan.veces) st.pl = 0; else { st.pl = -1; st.fin = null; resalta(); di(T.mHecho, 'bien'); return; } }
    var q = st.plan.pasos[st.pl], n = performance.now(), k = st.a / R2, ok = true, g = null; st.fin = null; resalta();
    switch (q[0]) {
      case 've': ok = va(q[1], q[2]); break; case 'ini': ok = va(st.ori.x, st.ori.y); break;
      case 'avanza': ok = va(st.x + Math.sin(k) * q[1] * 10 / MM, st.y + Math.cos(k) * q[1] * 10 / MM); break;
      case 'gira': g = norm(st.a - q[1]); break; case 'mira': g = q[3] ? norm(Math.atan2(q[3].x - st.x, q[3].y - st.y) * R2) : q[1]; break;
      case 'espera': st.fin = {t: n + q[1] * 1000}; break; case 'cara': ponCara(CARAS[q[1]]); st.fin = {t: n + 500}; break; case 'pita': orden('nota 84'); st.fin = {t: n + 500}; break; case 'luces': luces(q[1]); st.fin = {t: n + 500}; break; case 'pinza': pinza(q[1]); st.fin = {t: n + 900}; break;
    }
    if (g !== null) { g = Math.round(g) % 360; if (!st.tap) ok = false; else { orden('mira ' + g + ' ' + st.vel); st.fin = {g: g, t: n + 600, max: n + 9000}; } }
    if (!ok) { st.pl = -1; st.fin = null; resalta(); return; } di(T.mOrden + ' ' + (st.pl + 1) + '/' + st.plan.pasos.length + ' · ' + dice(q));
  }
  function vigila() {                                                // ¿ha terminado la orden que no es un viaje?
    var f = st.fin, n = performance.now(); if (st.pl < 0 || !f || pend || n < f.t) return;
    if (f.g !== undefined) { var e = Math.abs((st.a - f.g + 540) % 360 - 180), quieto = f.a === st.a; if (!quieto) { f.a = st.a; f.q = n; } if (n > f.max) { alto(true); di(T.mGiro, 'mal'); return; } if (e > 8 || n - f.q < 350) return; }
    paso();
  }
  function corta() { if (st.paso >= 0) { st.paso = -1; ficha(); } if (st.pl >= 0) { st.pl = -1; st.fin = null; resalta(); } if (st.ra) girando = 0; st.ra = st.ba = null; }      // una orden a mano interrumpe la ruta o el plan
  function ponCara(c) { st.cara = c; cara(rob.querySelector('canvas'), c); orden('cara ' + c); }
  function pinza(a) { sinSensor(); rob.classList.add('pinza'); rob.classList.toggle('abierta', !!a); orden('pinza ' + (a ? 'abre' : 'cierra')); }

  // ------------------------------------------------------------------ módulos: radar con el sensor de distancia, mapa de luz y panel de luces
  var TONO = ['#e8262b', '#f57c00', '#f6cf1c', '#22b14c', '#1f6fe0', '#8e3fc0', '#ffffff', ''], LUZ = [0x500000, 0x502000, 0x503C00, 0x005000, 0x000050, 0x300050, 0x383838, 0], FRENTE = 30, TOPE = 600, CX = 15, CY = 5;   // FRENTE: del centro del robot al sensor, en mm
  var mod = {s: '', v: null, pts: [], luz: {}, ve: false, obs: [], lamp: null};
  function esconde() {
    mod.obs = []; mod.ve = false; while (mod.obs.length < 3) { var c = {x: 30 + Math.random() * 240, y: 28 + Math.random() * 144}; if (mod.obs.concat([st]).every(function (o) { return Math.hypot(o.x - c.x, o.y - c.y) > 52; })) mod.obs.push(c); }
    mod.lamp = {x: 40 + Math.random() * 220, y: 35 + Math.random() * 130};
  }
  function sensores(S) {                                             // lo que miden los sensores del robot simulado
    Object.defineProperty(S.sens, 'tof', {configurable: true, get: function () {
      var k = S.a / R2, u = Math.sin(k), w = Math.cos(k), m = 8190; mod.obs.forEach(function (o) { var p = (o.x - S.x) * u + (o.y - S.y) * w, q = Math.abs((o.x - S.x) * w - (o.y - S.y) * u); if (p > 0 && q < 13) m = Math.min(m, Math.max(5, Math.round((p - Math.sqrt(169 - q * q)) * MM - FRENTE))); }); return m;
    }});
    Object.defineProperty(S.sens, 'luz', {configurable: true, get: function () { var q = Math.hypot(S.x - mod.lamp.x, S.y - mod.lamp.y) / 55; return Math.round(60 + 620 / (1 + q * q)); }});
  }
  function sensor(s) { mod.s = s; rob.style.boxShadow = ''; mod.v = null; mod.ini = performance.now(); mod.n = 0; orden('sensor ' + (s || 'no')); textoMod(); }
  function limpiaMod() { mod.pts = []; mod.luz = {}; esconde(); if (mod.s) { corta(); st.meta = null; sensor(''); } textoMod(); capas(); }
  function mide(s, v) {                                              // llega una medida con cada dato del robot
    if (!mod.s) return; if (s === undefined) { if (performance.now() - mod.ini > 2500) fallo(T.mViejo); return; } if (s !== mod.s || pend) return;
    if (v === -9) { fallo(T.mSinMod); return; } mod.v = v; mod.n++; if (!st.tap) return;
    if (s === 'tof') { if (v > 0 && v <= TOPE) { var k = st.a / R2, d = (v + FRENTE) / MM, x = st.x + d * Math.sin(k), y = st.y + d * Math.cos(k); if (x >= 0 && x <= 300 && y >= 0 && y <= 200) { mod.pts.push({x: x, y: y, v: v, r: !!st.ra}); if (mod.pts.length > 600) mod.pts.shift(); } } }
    else if (mod.n > 2) { var c = Math.min(CX - 1, Math.floor(st.x / 300 * CX)) + ',' + Math.min(CY - 1, Math.floor(st.y / 200 * CY)), q = mod.luz[c] || (mod.luz[c] = [0, 0]); q[0] += v; q[1]++; if (mod.n === 25 && Object.keys(mod.luz).every(function (i) { return !mod.luz[i][0]; })) { mod.luz = {}; fallo(T.mSinLuz); return; } }
    capas(); textoMod();
  }
  function fallo(t) { mod.s = ''; alto(true); setTimeout(function () { if (!mod.s) orden('sensor no'); }, 400); di(t, 'mal'); textoMod(); }
  function radar() { if (!st.tap) { di(T.mFuera, 'mal'); return; } corta(); st.meta = null; mod.pts = []; sensor('tof'); st.ra = {a: null, g: 0, v: 10, t: 0}; di(T.mRadar); capas(); }
  function gira() {                                                  // una vuelta completa, despacio: ajusta la velocidad para ver bien los objetos
    var r = st.ra, n = performance.now(); if (n - st.ult > 1500 || !st.tap) { alto(true); di(st.tap ? T.mCallado : T.mFuera, 'mal'); return; } if (pend || mod.v === null) return;
    if (r.a === null) { r.a = st.a; r.t = n; } var d = Math.abs((st.a - r.a + 540) % 360 - 180); r.g += d; r.a = st.a; if (r.t0 === undefined) { r.t0 = n; r.g0 = 0; }
    if (n - r.t0 > 1000) { var w = (r.g - r.g0) / (n - r.t0) * 1000; if (w < 15 && r.v < 25) r.v += 2; else if (w > 40 && r.v > 5) r.v--; r.t0 = n; r.g0 = r.g; }
    if (r.g >= 365) { st.ra = null; girando = 0; orden('para'); var p = mod.pts.filter(function (q) { return q.r; }).sort(function (a, b) { return a.v - b.v; })[0]; di(T.fRadar + ' ' + (p ? T.cerca + ' ' + p.v + ' mm, X ' + Math.round(p.x) + ', Y ' + Math.round(p.y) + '.' : T.nada), 'bien'); capas(); return; }
    if (n - r.t > 60000) { alto(true); di(T.mGiro, 'mal'); return; } girando = 1; orden('ruedas ' + -r.v + ' ' + r.v, false);
  }
  function mapaLuz() {
    if (!st.tap) { di(T.mFuera, 'mal'); return; } corta(); mod.luz = {}; sensor('luz'); st.ba = {i: -1, p: []}; for (var f = 0; f < CY; f++) { var y = 20 + 40 * f, x = f % 2 ? [285, 15] : [15, 285]; st.ba.p.push([x[0], y], [x[1], y]); } st.ba.espera = true; di(T.mMapa); capas();
  }
  function barre() { var b = st.ba; if (!b) return; b.i++; if (b.i < b.p.length) { if (!va(b.p[b.i][0], b.p[b.i][1])) { st.ba = null; return; } di(T.mMapa + ' ' + Math.round(b.i / b.p.length * 100) + ' %'); return; } st.ba = null; var e = extremos(); di(e ? T.fMapa + ' ' + centro(e.M) + '. ' + T.menos + ' ' + centro(e.m) + '.' : T.mSinLuz, e ? 'bien' : 'mal'); }
  function extremos() { var r = null; Object.keys(mod.luz).forEach(function (k) { var v = mod.luz[k][0] / mod.luz[k][1]; if (!r) r = {m: k, M: k, a: v, b: v}; if (v < r.a) { r.a = v; r.m = k; } if (v > r.b) { r.b = v; r.M = k; } }); return r; }
  function centro(k) { k = k.split(','); return 'X ' + Math.round((+k[0] + .5) * 300 / CX) + ', Y ' + Math.round((+k[1] + .5) * 200 / CY); }
  function color(t) { var a = [45, 26, 4], b = [255, 240, 178]; return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * t); }).join() + ')'; }
  function dibujaMod() {
    var h = '', e = extremos(), w = 300 / CX, a = 200 / CY;
    if (e) Object.keys(mod.luz).forEach(function (k) { var q = k.split(','), v = mod.luz[k][0] / mod.luz[k][1]; h += '<rect class="z" x="' + q[0] * w + '" y="' + q[1] * a + '" width="' + w + '" height="' + a + '" fill="' + color(e.b > e.a ? (v - e.a) / (e.b - e.a) : .5) + '"/>'; });
    if (mod.ve && !real) h += mod.s === 'luz' || e && !mod.pts.length ? '<g class="es"><circle cx="' + mod.lamp.x + '" cy="' + mod.lamp.y + '" r="9"/></g>' : '<g class="es">' + mod.obs.map(function (o) { return '<circle cx="' + o.x + '" cy="' + o.y + '" r="13"/>'; }).join('') + '</g>';
    if (st.ra) { var k = st.a / R2; h += '<path class="ha" d="M' + st.x + ' ' + st.y + 'L' + (st.x + 360 * Math.sin(k)) + ' ' + (st.y + 360 * Math.cos(k)) + '"/>'; }
    mod.pts.forEach(function (p) { h += '<circle class="pt" cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="2.6"/>'; }); return h;
  }
  function textoMod() {
    $('[data-v=tof]').textContent = mod.s === 'tof' && mod.v !== null ? (mod.v > 0 && mod.v <= TOPE ? mod.v + ' mm' : '> ' + TOPE + ' mm') : '–'; $('[data-v=luz]').textContent = mod.s === 'luz' && mod.v !== null ? mod.v : '–';
    $('[data-t=tof]').textContent = real ? T.realTof : T.escTof; $('[data-t=luz]').textContent = real ? T.realLuz : T.escLuz; var hay = mod.pts.length || Object.keys(mod.luz).length; $('[data-a=borraM]').disabled = !hay && !mod.s; $('[data-a=sol]').hidden = real; $('[data-a=sol]').disabled = !hay || mod.ve;
    var e = extremos(); $('.ct-esc').hidden = !e; if (e) $('.ct-esc').innerHTML = '<span>' + Math.round(e.a) + ' ' + T.menosL + '</span><i style="background:linear-gradient(90deg,' + color(0) + ',' + color(.5) + ',' + color(1) + ')"></i><span>' + Math.round(e.b) + ' ' + T.masL + '</span>';
  }
  function sinSensor() { if (!mod.s) return; if (st.ra || st.ba) alto(true); mod.s = ''; textoMod(); }      // las luces y la pinza usan el mismo conector que los sensores
  function luces(i) { sinSensor(); rob.style.boxShadow = TONO[i] ? '0 0 0 3px ' + TONO[i] + ',0 0 18px 9px ' + TONO[i] : ''; orden('luces ' + LUZ[i]); }

  // ------------------------------------------------------------------ reto de recogida
  var reto = null;
  function mejor(o, L) {                                             // prueba los 120 órdenes posibles y se queda con el más corto
    var b = {d: Infinity}; (function r(p, q, d, c) { if (d >= b.d) return; if (!q.length) { b = {d: d, c: c}; return; } q.forEach(function (g, i) { r(g, q.slice(0, i).concat(q.slice(i + 1)), d + Math.hypot(g.x - p.x, g.y - p.y), c.concat([g])); }); })(o, L, 0, []); return b;
  }
  function reparte(L) {
    if (!st.tap) { di(T.mFuera, 'mal'); return; } corta(); if (st.meta) { st.meta = null; orden('para'); }
    if (!L) for (L = []; L.length < 5;) { var c = {x: 24 + Math.round(Math.random() * 252), y: 24 + Math.round(Math.random() * 152)}; if (L.concat([st]).every(function (g) { return Math.hypot(g.x - c.x, g.y - c.y) > 42; })) L.push(c); }
    reto = {g: L.map(function (g) { return {x: g.x, y: g.y}; }), o: {x: st.x, y: st.y}, d: 0, n: 0, fin: false}; reto.m = mejor(reto.o, reto.g); limpia(); ancla = [st.x, st.y]; marcador(); capas(); di(T.mReto);
  }
  function recoge() {
    if (!reto || reto.fin || !st.tap) return; var n = reto.n;
    reto.g.forEach(function (g) { if (!g.ok && Math.hypot(g.x - st.x, g.y - st.y) <= 10) { g.ok = true; reto.n++; } });
    if (reto.n > n) { if (!pend) orden('nota ' + (70 + reto.n * 3)); capas(); if (reto.n < 5) di(T.cristal + ' ' + reto.n + ' ' + T.de + ' 5.', 'bien'); else { reto.d += Math.hypot(st.x - ancla[0], st.y - ancla[1]); reto.fin = true; di(T.retoF + ' ' + cm(reto.d) + '.', 'bien'); capas(); } }
    marcador();
  }
  function cm(d) { return num(d * MM / 10, 0) + ' cm'; }
  function marcador() {
    var f = reto && reto.fin; $('.ct-rt').textContent = !reto ? T.retoT : f ? T.retoF + ' ' + cm(reto.d) + '. ' + T.retoM + ' ' + cm(reto.m.d) + '.' : reto.n + ' ' + T.de + ' 5 · ' + cm(reto.d);
    $('[data-a=reparte]').textContent = reto ? T.otra : T.reparte; $('[data-a=igual]').hidden = $('[data-a=deja]').hidden = !reto;
  }

  // ------------------------------------------------------------------ pantalla
  var I = {w: 'M12 5l7 9H5z', s: 'M12 19l7-9H5z', a: 'M5 12l9-7v14z', d: 'M19 12l-9-7v14z'};
  var IM = {punto: 'M12 21s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12zM12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5', conduce: 'M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3', ruta: 'M6 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 19h7a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h7', ordenes: 'M4 5h16v11H10l-4 4v-4H4zM8 9h8M8 12h5', modulos: 'M5 11a9.9 9.9 0 0 1 14 0M8 14a5.7 5.7 0 0 1 8 0M12 18h.01M2 8a14 14 0 0 1 20 0'};
  function ic(d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; }
  function fl(k, t) { return '<button type="button" class="ct-fl ct-' + k + '" data-k="' + k + '" aria-label="' + t + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="' + I[k] + '"/></svg></button>'; }
  function dato(k, t, u) { return '<div><dt>' + t + '</dt><dd><b data-d="' + k + '">–</b>' + (u ? ' <span>' + u + '</span>' : '') + '</dd></div>'; }
  var caja = document.createElement('div'); caja.className = 'ct'; caja.innerHTML =
    '<div class="ct-cab"><span class="ct-mini"><i></i></span><div class="ct-con"><b></b><p class="ct-di" role="status"></p></div><button type="button" class="ct-p" data-a="conecta"></button><button type="button" data-a="full">' + ic('M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5') + T.full + '</button></div><div class="ct-cu">' +
    '<div class="ct-sel"><p>' + T.elige + '</p><button type="button" data-a="antes" aria-label="' + T.antes + '">‹</button><div class="ct-mats" role="group" aria-label="' + T.elige + '">' + MATS.map(function (m) { return '<button type="button" data-m="' + m.k + '"><img src="' + m.img + '" alt="" loading="lazy" width="1250" height="846"><span>' + esc(m.n) + '</span></button>'; }).join('') + '</div><button type="button" data-a="despues" aria-label="' + T.despues + '">›</button></div>' +
    '<div class="ct-g"><div class="ct-iz"><div class="sm-mat ct-mat"><img alt="" draggable="false"><canvas class="sm-ras" width="900" height="600"></canvas><svg class="ct-cap" viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true"></svg><div class="sm-rob ct-rob"><b></b><canvas width="140" height="140"></canvas></div></div>' +
    '<div class="ct-pie"><label><input type="checkbox" data-o="rejilla"> ' + T.rejilla + '</label><label><input type="checkbox" data-o="lugares" checked> ' + T.lugares + '</label><label><input type="checkbox" data-o="rastro" checked> ' + T.rastro + '</label><button type="button" data-a="borra">' + T.borra + '</button><span class="ct-cur"></span></div><p class="ct-esc" hidden></p><section class="ct-reto"><h3>' + T.reto + '</h3><p class="ct-rt"></p><p class="ct-bot"><button type="button" class="ct-p" data-a="reparte"></button><button type="button" data-a="igual">' + T.igual + '</button><button type="button" data-a="deja">' + T.deja + '</button></p></section></div>' +
    '<div class="ct-de"><div class="ct-modos" role="group">' + ['punto', 'conduce', 'ruta', 'ordenes', 'modulos'].map(function (m) { return '<button type="button" data-modo="' + m + '">' + ic(IM[m]) + T[m] + '</button>'; }).join('') + '</div>' +
    '<div class="ct-panel" data-p="punto"><p>' + T.aPunto + '</p><form class="ct-xy"><label>X <input type="number" name="x" min="12" max="288" value="150" inputmode="numeric"></label><label>Y <input type="number" name="y" min="12" max="188" value="100" inputmode="numeric"></label><button class="ct-p">' + T.ir + '</button></form>' +
      '<label class="ct-lg">' + T.lugar + ' <select></select></label><p class="ct-mira"><span>' + T.mira + '</span> ' + [[180, 'arriba', '↑'], [90, 'der', '→'], [0, 'abajo', '↓'], [270, 'izq', '←']].map(function (g) { return '<button type="button" data-g="' + g[0] + '" aria-label="' + T.mira + ' ' + T[g[1]] + '">' + g[2] + ' ' + g[0] + '°</button>'; }).join('') + '</p></div>' +
    '<div class="ct-panel" data-p="conduce"><p>' + T.aConduce + '</p><div class="ct-cruz">' + fl('w', T.arriba) + fl('a', T.izq) + fl('d', T.der) + fl('s', T.abajo) + '</div></div>' +
    '<div class="ct-panel" data-p="ruta"><p>' + T.aRuta + ' ' + T.aRutaD + '</p><p class="ct-res"></p><p class="ct-bot"><button type="button" class="ct-p" data-a="empieza">' + T.empieza + '</button><button type="button" data-a="quita">' + T.quita + '</button><button type="button" data-a="vacia">' + T.vacia + '</button><button type="button" data-a="copia">' + T.copia + '</button></p><label><input type="checkbox" data-o="repite"> ' + T.repite + '</label></div>' +
    '<div class="ct-panel" data-p="ordenes"><p id="ct-ao">' + T.aOrdenes + '</p><textarea class="ct-txt" rows="4" maxlength="600" aria-label="' + T.ordenes + '" aria-describedby="ct-ao"></textarea><p class="ct-bot"><button type="button" class="ct-p" data-a="manda">' + T.empieza + '</button><button type="button" data-a="limpia">' + T.vacia + '</button></p><b class="ct-plt">' + T.plan + '</b><ol class="ct-plan"></ol><div class="ct-ej"><b>' + T.ejemplos + '</b><div class="ct-ejs"></div></div></div>' +
    '<div class="ct-panel ct-mod" data-p="modulos"><p>' + T.aMod + '</p>' + [['tof', T.mTof, 'radar'], ['luz', T.mLuz, 'mapa']].map(function (m) { return '<section><h3>' + m[1] + ' <output data-v="' + m[0] + '">–</output></h3><p data-t="' + m[0] + '"></p><button type="button" class="ct-p" data-a="' + m[2] + '">' + T[m[2]] + '</button></section>'; }).join('') + '<p class="ct-bot"><button type="button" data-a="sol">' + T.sol + '</button><button type="button" data-a="borraM">' + T.borraM + '</button></p><section><h3>' + T.luces + '</h3><p class="ct-col">' + T.colores.map(function (c, i) { return '<button type="button" data-l="' + i + '" aria-label="' + c + '" title="' + c + '"' + (TONO[i] ? ' style="background:' + TONO[i] + '"' : '') + '>' + (TONO[i] ? '' : '✕') + '</button>'; }).join('') + '</p></section><section class="ct-pz" role="group" aria-label="' + T.pinza + '"><h3>' + T.pinza + '</h3><button type="button" data-z="1">' + T.abre + '</button><button type="button" data-z="0">' + T.cierra + '</button></section></div>' +
    '<label class="ct-vel">' + T.vel + ' <input type="range" min="15" max="50" step="5" value="30"><output>30</output></label><button type="button" class="ct-para" data-a="para">' + T.para + '</button>' +
    '<p class="ct-caras" role="group" aria-label="' + T.caras + '">' + [['happy', 'feliz'], ['heart', 'corazon'], ['surprised', 'sorpresa'], ['angry', 'enfado']].map(function (c) { return '<button type="button" data-c="' + c[0] + '" aria-label="' + T[c[1]] + '" title="' + T[c[1]] + '"><canvas width="60" height="60"></canvas></button>'; }).join('') + '<button type="button" data-a="pita">♪ ' + T.pita + '</button></p></div></div>' +
    '<div class="ct-tel"><section><h3>' + T.datos + '</h3><div class="ct-inst"><svg class="ct-bru" viewBox="-10 0 140 120" aria-hidden="true"><circle class="o" cx="60" cy="60" r="42"/><path class="q" d="M60 18v5M60 97v5M18 60h5M97 60h5"/><text x="60" y="12">180°</text><text x="113" y="64">90°</text><text x="60" y="117">0°</text><text x="8" y="64">270°</text><g class="g"><path d="M60 21l7 10H53z" fill="#e5533a"/><rect x="42" y="42" width="36" height="36" rx="6" fill="#2f8fdd"/><rect x="45" y="45" width="30" height="30" rx="3" fill="#f2f0ec"/><rect x="48" y="47" width="24" height="24" rx="1.5" fill="#0b0d0f"/><path d="M53 53h4v4h-4zM63 53h4v4h-4zM51 61h4v3h10v-3h4v6H51z" fill="#22e03a"/></g></svg><dl>' + dato('x', T.x) + dato('y', T.y) + dato('a', T.ang, '°') + dato('v', T.v, 'cm/s') + dato('d', T.d, 'cm') + dato('b', T.bat, '%') + dato('t', T.tap) + dato('r', T.ret, 'ms') + '</dl></div></section>' +
    '<section><h3>' + T.grafica + '</h3><p class="ct-ley"><span><i class="x"></i>X</span><span><i class="y"></i>Y</span><output></output></p><svg class="ct-gra" viewBox="0 0 560 190" role="img" aria-label="' + T.grafica + '"></svg></section></div>' +
    '<details class="ct-reg"><summary>' + T.registro + '</summary><p><button type="button" data-a="csv">' + T.csv + '</button><button type="button" data-a="cero">' + T.cero + '</button></p><div class="tabla-wrap"><table class="tabla"><thead><tr>' + [T.hora, 'X', 'Y', T.ang + ' (°)', T.v + ' (cm/s)', T.d + ' (cm)', T.bat + ' (%)'].map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody></tbody></table></div></details><details class="ct-reg ct-dia"><summary>' + T.diario + '</summary><ol></ol></details></div>';
  app.appendChild(caja);
  function $(q) { return caja.querySelector(q); }
  function $$(q) { return [].slice.call(caja.querySelectorAll(q)); }
  var lienzo = $('.ct-mat'), rob = $('.ct-rob'), ras = $('.sm-ras').getContext('2d'), cap = $('.ct-cap'), gra = $('.ct-gra');
  function op(k) { return $('[data-o=' + k + ']').checked; }
  function di(t, c) { var p = $('.ct-di'); p.textContent = t; p.className = 'ct-di' + (c ? ' ct-' + c : '');
    var o = $('.ct-dia ol'), u = o.firstChild; if (u && u.lastChild.textContent === t) return; var l = document.createElement('li'), h = document.createElement('time'), s = document.createElement('span'); h.textContent = new Date().toLocaleTimeString(LANG, {hour12: false}); s.textContent = t; if (c) l.className = c; l.appendChild(h); l.appendChild(s); o.insertBefore(l, u); if (o.children.length > 80) o.removeChild(o.lastChild); }
  function cara(c, k) { var x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, c.width, c.height); for (var q = 0, z = c.width, o = z * .07, u = (z - 2 * o) / 5; q < 25; q++) if (LED[k] >> q & 1) { x.fillStyle = '#19e436'; x.fillRect(o + q % 5 * u + u * .04, o + Math.floor(q / 5) * u + u * .04, u * .92, u * .92); } }
  function rastro(a, b) { ras.strokeStyle = 'rgba(196,58,36,.8)'; ras.lineWidth = 5; ras.lineCap = 'round'; ras.beginPath(); ras.moveTo(a[0] * 3, a[1] * 3); ras.lineTo(b[0] * 3, b[1] * 3); ras.stroke(); }
  function capas() {                                                 // cuadrícula, lugares, ruta y destino, encima del dibujo
    var h = dibujaMod();
    if (op('rejilla')) { for (var i = 50; i < 300; i += 50) h += '<path class="r" d="M' + i + ' 0V200"/><text class="n" x="' + (i + 2) + '" y="7">' + i + '</text>'; for (i = 50; i < 200; i += 50) h += '<path class="r" d="M0 ' + i + 'H300"/><text class="n" x="2" y="' + (i - 2) + '">' + i + '</text>'; }
    if (op('lugares')) mat.l.forEach(function (l) { h += '<circle class="l" cx="' + l.x + '" cy="' + l.y + '" r="4.5"/>'; });
    if (st.ruta.length && st.modo === 'ruta') { h += '<path class="u" d="M' + st.ruta.map(function (p) { return p[0] + ' ' + p[1]; }).join('L') + '"/>'; st.ruta.forEach(function (p, i) { h += '<g class="p' + (i === st.paso ? ' on' : '') + '"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="7"/><text x="' + p[0] + '" y="' + (p[1] + 2.9) + '">' + (i + 1) + '</text></g>'; }); }
    if (st.traza) h += '<path class="u" d="M' + st.traza.map(function (p) { return p.x + ' ' + p.y; }).join('L') + '"/>';
    if (reto) { if (reto.fin) h += '<path class="b" d="M' + reto.o.x + ' ' + reto.o.y + reto.m.c.map(function (g) { return 'L' + g.x + ' ' + g.y; }).join('') + '"/>'; reto.g.forEach(function (g) { h += '<g class="c' + (g.ok ? ' ok' : '') + '" transform="translate(' + g.x + ' ' + g.y + ')"><path d="M-4-7H4L8-2 0 8-8-2z"/><path class="f" d="M-8-2H8M-4-7L-2.5-2 0 8 2.5-2 4-7"/></g>'; }); }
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
    st.ruta = []; reto = null; mod.pts = []; mod.luz = {}; esconde(); if (mod.s) sensor(''); textoMod(); marcador(); limpia(); if (st.meta || st.paso >= 0 || st.pl >= 0 || st.ra || st.ba) alto(true); ficha(); ejemplos(); relee(); try { history.replaceState(null, '', '?tapete=' + k); } catch (e) {}
    if (real) di(T.mTapete + ' ' + mat.n + '.');
  }
  function ejemplos() {
    var l = mat.l.filter(function (l) { return entiende(T.ej[0].replace('%', corto(l.n)), mat.l, st).pasos[0][1] === l.x; })[0] || null, n = l ? corto(l.n) : 'X 200, Y 60';
    $('.ct-ejs').innerHTML = T.ej.map(function (t) { return '<button type="button" data-e="1">' + esc(l ? t.replace('%', n) : t.replace('«%»', n)) + '</button>'; }).join('');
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
  lienzo.addEventListener('pointerdown', function (ev) { if (st.modo === 'conduce' || ev.button) return; ev.preventDefault(); lienzo.setPointerCapture(ev.pointerId); if (st.modo === 'punto') { st.fan = sitio(ev); capas(); puntero(st.fan); } else if (st.modo === 'ruta' && st.paso < 0) st.traza = [sitio(ev)]; });
  lienzo.addEventListener('pointermove', function (ev) { var p = sitio(ev); if (st.fan) { st.fan = p; capas(); } if (st.traza) { var u = st.traza[st.traza.length - 1]; if (Math.hypot(u.x - p.x, u.y - p.y) >= 5) { st.traza.push(p); capas(); } } puntero(p); });
  lienzo.addEventListener('pointerup', function (ev) {
    if (st.modo === 'punto' && st.fan) { var p = sitio(ev); st.fan = null; corta(); va(p.x, p.y); capas(); }
    else if (st.traza) { var z = st.traza; st.traza = null; (z.length < 3 ? [sitio(ev)] : simple(z, 6)).forEach(function (r) { if (st.ruta.length < 30) st.ruta.push([r.x, r.y]); }); ficha(); }
  });
  function simple(z, e) {                                            // deja solo los puntos que dan forma al trazo (Ramer-Douglas-Peucker)
    var a = z[0], b = z[z.length - 1], L = Math.hypot(b.x - a.x, b.y - a.y), m = 0, k = 0; for (var i = 1; i < z.length - 1; i++) { var d = L < 1 ? Math.hypot(z[i].x - a.x, z[i].y - a.y) : Math.abs((b.x - a.x) * (a.y - z[i].y) - (a.x - z[i].x) * (b.y - a.y)) / L; if (d > m) { m = d; k = i; } }
    return m > e ? simple(z.slice(0, k + 1), e).slice(0, -1).concat(simple(z.slice(k), e)) : [a, b];
  }
  lienzo.addEventListener('pointercancel', function () { st.fan = st.traza = null; capas(); }); lienzo.addEventListener('pointerleave', function () { if (!st.fan) puntero(null); });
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
  $('.ct-xy').addEventListener('submit', function (ev) { ev.preventDefault(); corta(); va(+this.x.value || 0, +this.y.value || 0); });
  $('.ct-lg select').addEventListener('change', function () { var l = mat.l[this.value]; if (this.value === '' || !l) return; $('.ct-xy').x.value = l.x; $('.ct-xy').y.value = l.y; corta(); va(l.x, l.y); });
  $('.ct-vel input').addEventListener('input', function () { st.vel = +this.value; $('.ct-vel output').textContent = this.value; });
  $('.ct-txt').addEventListener('input', relee);
  caja.addEventListener('change', function (ev) { var o = ev.target.dataset.o; if (!o) return; if (o === 'rastro') $('.sm-ras').hidden = !ev.target.checked; capas(); });
  caja.addEventListener('click', async function (ev) {
    var b = ev.target.closest('button'); if (!b) return; var d = b.dataset;
    if (d.m) tapete(d.m); if (d.modo) { if (d.modo !== st.modo) { sueltaTodo(); st.modo = d.modo; ficha(); } } if (d.g) { corta(); st.meta = null; if (st.tap) orden('mira ' + d.g + ' ' + st.vel); else di(T.mFuera, 'mal'); } if (d.c) ponCara(d.c); if (d.z) pinza(+d.z); if (d.l) luces(+d.l); if (d.e && st.pl < 0) { $('.ct-txt').value = b.textContent; relee(); }
    switch (d.a) {
      case 'antes': case 'despues': var im = MATS.indexOf(mat) + (d.a === 'antes' ? -1 : 1); tapete(MATS[(im + MATS.length) % MATS.length].k); break;
      case 'para': alto(); break; case 'pita': orden('nota 84'); break; case 'borra': limpia(); break;
      case 'full': if (document.fullscreenElement) document.exitFullscreen(); else if (caja.requestFullscreen) caja.requestFullscreen().catch(function () {}); break;
      case 'radar': radar(); break; case 'mapa': mapaLuz(); break; case 'borraM': limpiaMod(); break; case 'sol': mod.ve = true; capas(); textoMod(); break; case 'manda': manda(); break; case 'limpia': $('.ct-txt').value = ''; relee(); $('.ct-txt').focus(); break; case 'reparte': reparte(); break; case 'igual': reparte(reto.g); break; case 'deja': reto = null; marcador(); capas(); break;
      case 'empieza': if (!st.ruta.length) { di(T.mPon); break; } corta(); st.paso = -1; sigue(); break; case 'quita': st.ruta.pop(); ficha(); break; case 'vacia': st.ruta = []; ficha(); break;
      case 'copia': var py = 'from cocube_taller import *\n\nrobot = ' + PYT[0] + '("QCQ")\n\n' + st.ruta.map(function (p) { return 'robot.' + PYT[1] + '(' + p[0] + ', ' + p[1] + ')'; }).join('\n') + '\n'; try { await navigator.clipboard.writeText(py); di(T.copiado + '.', 'bien'); } catch (e) { G.prompt('Python', py); } break;
      case 'cero': hist = []; st.d = 0; st.t0 = performance.now(); limpia(); break;
      case 'csv': var s = LANG === 'en' ? ',' : ';', f = function (v) { return typeof v === 'number' ? (s === ';' ? String(Math.round(v * 100) / 100).replace('.', ',') : String(Math.round(v * 100) / 100)) : v; }, a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob(['\ufeff' + [[T.hora, 'X', 'Y', T.ang + ' (°)', T.v + ' (cm/s)', T.d + ' (cm)', T.bat + ' (%)', T.tap, T.mTof + ' (mm)', T.mLuz]].concat(hist.map(function (r) { return [r[0], r[1], r[2], r[3], r[4], r[5] * MM / 10, r[6], r[7], r[8] === undefined ? '' : r[8], r[9] === undefined ? '' : r[9]]; })).map(function (r) { return r.map(f).join(s); }).join('\r\n')], {type: 'text/csv'})); a.download = 'cocube-' + mat.k + '.csv'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000); break;
      case 'conecta':
        if (real) { alto(true); setTimeout(function () { simula(); di(T.mSim); }, 250); break; }
        b.disabled = true; b.textContent = T.buscando; var R = new Real(); R.corte = function () { if (enl === R) { teclas = {}; st.meta = null; corta(); simula(); ficha(); di(T.mCorte, 'mal'); } };
        try { await R.conecta(); alto(true); usa(R); st.conTime = performance.now(); } catch (e) { R.suelta(); b.textContent = T.conecta; di(T.mCancela); } b.disabled = false;
    }
  });
  setInterval(conduce, 160); setInterval(vigila, 60);
  setInterval(function () {                                          // repite lo que no ha llegado y avisa si el robot calla
    var n = performance.now(); if (pend && n - pend.ult > 350) { if (pend.v++ < 10) { pend.ult = n; enl.di(pend.t); } else { pend = null; st.meta = null; corta(); if (!real || st.ult) di(T.mCallado, 'mal'); } }
    if (real && !st.ult && n - st.conTime > 3500) { st.conTime = n + 1e9; di(T.mSin, 'mal'); }
  }, 100);
  setInterval(function () { if (!document.hidden) grafica(); }, 250);
  $$('[data-c]').forEach(function (b) { cara(b.querySelector('canvas'), b.dataset.c); }); cara(rob.querySelector('canvas'), 'happy');
  var bt = !!navigator.bluetooth; esconde(); simula(); tapete(mat.k); pinta(); $('[data-a=conecta]').disabled = !bt; di(bt ? T.mSim : T.mNo);
  G.Control = {st: st, mod: mod, entiende: entiende, mats: MATS, reto: function () { return reto; }, enlace: function () { return enl; }, usa: usa, Real: Real};
})(window);
