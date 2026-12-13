// Ejercicios: v = vista, f = poses clave {p, d seg, c texto}, g = pose fantasma (objetivo), tip = clave técnica,
// adapt = cómo hacerlo más suave, no = versiones donde se sustituye (rod = rodillas, esp = espalda sensible, mov = movilidad reducida), sub = sustituto.
const EX = {
  resp: { n: 'Respiración de inicio', v: 'front', zona: 'Respiración', f: [
    { p: { eyes: 0 }, d: 3, c: 'Siéntate en el borde de la silla, pies en el suelo' },
    { p: { b: 1, sh: .3, eyes: 0 }, d: 4, c: 'Inhala por la nariz, el pecho se abre' },
    { p: { eyes: 0 }, d: 5, c: 'Exhala lento por la boca, hombros abajo' }],
    tip: 'Espalda larga, sin apoyarte en el respaldo. Manos sobre los muslos.', adapt: 'Si te cuesta, apoya la espalda en el respaldo.' },
  cuello: { n: 'Cuello: oreja al hombro', v: 'front', zona: 'Cuello', f: [
    { p: {}, d: 2, c: 'Cabeza al centro' },
    { p: { n: 28 }, d: 3.5, c: 'Exhala: oreja hacia el hombro izquierdo' },
    { p: {}, d: 2, c: 'Inhala: vuelve al centro' },
    { p: { n: -28 }, d: 3.5, c: 'Exhala: oreja hacia el hombro derecho' }],
    tip: 'Baja la oreja, no subas el hombro.', adapt: 'Recorrido corto, sin forzar.' },
  giro_cuello: { n: 'Cuello: mirar a los lados', v: 'front', zona: 'Cuello', f: [
    { p: {}, d: 2, c: 'Mira al frente' },
    { p: { h: 1.3 }, d: 3, c: 'Gira la cabeza a la izquierda, despacio' },
    { p: {}, d: 2, c: 'Vuelve al centro' },
    { p: { h: -1.3 }, d: 3, c: 'Gira la cabeza a la derecha' }],
    tip: 'La barbilla se mantiene a la misma altura.', adapt: 'Gira solo hasta donde sea cómodo.' },
  hombros: { n: 'Hombros: subir y soltar', v: 'front', zona: 'Hombros', f: [
    { p: {}, d: 1.8, c: 'Brazos sueltos' },
    { p: { sh: 1.4, b: .6 }, d: 2.2, c: 'Inhala: sube los hombros a las orejas' },
    { p: { sh: -.4 }, d: 2.2, c: 'Exhala: suéltalos de golpe, hacia abajo' }],
    tip: 'Al soltar, deja caer el peso de los brazos.', adapt: 'Sube los hombros solo un poco.' },
  brazos_arriba: { n: 'Brazos al cielo', v: 'front', zona: 'Hombros y espalda', f: [
    { p: {}, d: 2, c: 'Brazos a los lados' },
    { p: { rl: 172, rr: 172, b: 1 }, d: 3.5, c: 'Inhala: sube los brazos por los lados hasta arriba' },
    { p: {}, d: 3.5, c: 'Exhala: bájalos despacio' }],
    tip: 'Codos estirados sin bloquear; hombros lejos de las orejas.', adapt: 'Sube los brazos hasta la altura de los hombros.' },
  lateral: { n: 'Estiramiento lateral', v: 'front', zona: 'Costados', f: [
    { p: {}, d: 2, c: 'Siéntate alta' },
    { p: { rl: 168, s: 22, n: 6 }, d: 4, c: 'Brazo derecho arriba e inclínate a la izquierda' },
    { p: {}, d: 2, c: 'Vuelve al centro' },
    { p: { rr: 168, s: -22, n: -6 }, d: 4, c: 'Brazo izquierdo arriba e inclínate a la derecha' }],
    tip: 'Los dos glúteos siguen pegados a la silla.', adapt: 'Deja la mano en la cintura en vez de subir el brazo.' },
  giro: { n: 'Torsión sentada', v: 'front', zona: 'Columna', f: [
    { p: { rl: 40, rr: 40, el: 100, er: 100 }, d: 2, c: 'Manos al pecho, espalda larga' },
    { p: { rl: 40, rr: 40, el: 100, er: 100, w: -45, h: -1 }, d: 4, c: 'Exhala: gira el pecho a la derecha' },
    { p: { rl: 40, rr: 40, el: 100, er: 100 }, d: 2, c: 'Inhala: vuelve al centro' },
    { p: { rl: 40, rr: 40, el: 100, er: 100, w: 45, h: 1 }, d: 4, c: 'Exhala: gira el pecho a la izquierda' }],
    tip: 'Gira desde el pecho; las rodillas miran al frente.', adapt: 'Gira la mitad.', no: ['esp'], sub: 'giro_cuello' },
  gato_vaca: { n: 'Gato y vaca sentada', v: 'side', zona: 'Espalda', f: [
    { p: { a: 48, e: 0 }, d: 2, c: 'Manos sobre las rodillas' },
    { p: { a: 48, e: 0, t: -14, n: -18 }, d: 3.5, c: 'Inhala: abre el pecho y mira un poco arriba' },
    { p: { a: 48, e: 0, t: 24, n: 30 }, d: 3.5, c: 'Exhala: redondea la espalda, ombligo dentro' }],
    tip: 'Mueve la espalda como una ola, sin prisa.', adapt: 'Hazlo pequeño, solo con la parte alta de la espalda.' },
  flexion: { n: 'Inclinación adelante', v: 'side', zona: 'Espalda baja', f: [
    { p: {}, d: 2, c: 'Siéntate alta' },
    { p: { t: 52, n: 22, a: 30, e: 0 }, d: 4.5, c: 'Exhala: deja caer el pecho hacia los muslos' },
    { p: {}, d: 3.5, c: 'Inhala: sube vértebra a vértebra' }],
    tip: 'Deja colgar la cabeza y los brazos.', adapt: 'Baja solo hasta las rodillas.', no: ['esp', 'mov'], sub: 'gato_vaca' },
  rodilla_ext: { n: 'Estirar la rodilla', v: 'side', zona: 'Piernas', f: [
    { p: { a: 20, e: 20 }, d: 1.8, c: 'Pies apoyados' },
    { p: { a: 20, e: 20, x: 85, f: -20 }, d: 3, c: 'Estira la pierna derecha, punta hacia ti' },
    { p: { a: 20, e: 20 }, d: 1.8, c: 'Bájala despacio' },
    { p: { a: 20, e: 20, x2: 85, f2: -20 }, d: 3, c: 'Ahora la izquierda' }],
    tip: 'Aprieta el muslo arriba 2 segundos.', adapt: 'Estira hasta la mitad.' },
  marcha: { n: 'Marcha sentada', v: 'side', zona: 'Piernas', f: [
    { p: { a: 25, e: 70 }, d: 1, c: 'Marcha: rodilla derecha arriba' },
    { p: { a: 25, e: 70, k: 26 }, d: 1.2, c: '' },
    { p: { a: 25, e: 70 }, d: 1, c: 'Rodilla izquierda arriba' },
    { p: { a: 25, e: 70, k2: 26 }, d: 1.2, c: '' }],
    tip: 'Mueve los brazos como si caminaras.', adapt: 'Levanta solo los talones.', no: ['rod'], sub: 'tobillos' },
  tobillos: { n: 'Tobillos: punta y talón', v: 'side', zona: 'Tobillos', f: [
    { p: { x: 35, x2: 35 }, d: 1.5, c: 'Piernas un poco adelante' },
    { p: { x: 35, x2: 35, f: -28, f2: -28 }, d: 2, c: 'Puntas hacia ti' },
    { p: { x: 35, x2: 35, f: 30, f2: 30 }, d: 2, c: 'Puntas hacia delante' }],
    tip: 'Mueve solo el tobillo.', adapt: 'Hazlo con los talones en el suelo.' },
  brazo_frente: { n: 'Brazos al frente y arriba', v: 'side', zona: 'Hombros', f: [
    { p: {}, d: 1.8, c: 'Brazos abajo' },
    { p: { a: 90, e: 0 }, d: 2.2, c: 'Inhala: brazos al frente' },
    { p: { a: 175, e: 0, b: 1 }, d: 2.2, c: 'Sigue hasta arriba' },
    { p: {}, d: 3, c: 'Exhala: bájalos despacio' }],
    tip: 'Pecho abierto, mirada al frente.', adapt: 'Llega solo al frente.' },
  remo: { n: 'Remo sentado', v: 'side', zona: 'Espalda alta', f: [
    { p: { a: 85, e: 0 }, d: 2, c: 'Brazos al frente' },
    { p: { a: -25, e: 105, b: 1 }, d: 2.5, c: 'Tira de los codos hacia atrás y junta las escápulas' },
    { p: { a: 85, e: 0 }, d: 2.5, c: 'Vuelve a estirar' }],
    tip: 'Como si remaras; pecho fuera.', adapt: 'Sin estirar del todo los brazos.' },
  w_y: { n: 'De W a Y', v: 'front', zona: 'Espalda alta', f: [
    { p: { rl: 95, rr: 95, el: -95, er: -95 }, d: 2.5, c: 'Brazos en W, codos a la altura de los hombros' },
    { p: { rl: 160, rr: 160, b: 1 }, d: 3, c: 'Inhala: estira hacia arriba en Y' },
    { p: { rl: 95, rr: 95, el: -95, er: -95 }, d: 3, c: 'Exhala: baja a W apretando la espalda' }],
    tip: 'Codos hacia atrás, nunca hacia delante.', adapt: 'Quédate en W y respira.' },
  abrazo: { n: 'Abrazo de espalda', v: 'front', zona: 'Espalda alta', f: [
    { p: { rl: 85, rr: 85 }, d: 2.5, c: 'Inhala: abre los brazos' },
    { p: { rl: 55, rr: 55, el: 125, er: 125, fold: 18, n: 0 }, d: 4, c: 'Exhala: abrázate y redondea la espalda' }],
    tip: 'Siente cómo se abre la espalda entre las escápulas.', adapt: 'Cruza las manos sobre el pecho.' },
  talones: { n: 'Talones arriba', v: 'side', zona: 'Gemelos', f: [
    { p: {}, d: 1.6, c: 'Pies planos' },
    { p: { f: 34, f2: 34, k: 5, k2: 5 }, d: 2, c: 'Sube los talones, apoya las puntas' },
    { p: {}, d: 1.6, c: 'Bájalos' }],
    tip: 'Sube despacio y baja aún más despacio.', adapt: 'Un pie cada vez.' },
  abdomen: { n: 'Abdomen: inclinarse atrás', v: 'side', zona: 'Abdomen', f: [
    { p: { a: 18, e: 125 }, d: 2, c: 'Brazos cruzados al pecho' },
    { p: { a: 18, e: 125, t: -20 }, d: 3, c: 'Exhala: inclínate atrás, ombligo dentro' },
    { p: { a: 18, e: 125 }, d: 2.5, c: 'Inhala: vuelve' }],
    tip: 'Sin tocar el respaldo; espalda recta.', adapt: 'Inclínate solo un poco.', no: ['esp'], sub: 'remo' },
  rodilla_pecho: { n: 'Rodilla al pecho', v: 'side', zona: 'Cadera', f: [
    { p: {}, d: 1.8, c: 'Siéntate alta' },
    { p: { k: 48, a: 62, e: 70, t: 6 }, d: 3.5, c: 'Abraza la rodilla derecha hacia el pecho' },
    { p: {}, d: 1.8, c: 'Suelta' },
    { p: { k2: 48, a: 62, e: 70, t: 6 }, d: 3.5, c: 'Ahora la izquierda' }],
    tip: 'Espalda larga, no te encojas.', adapt: 'Sube la rodilla solo un poco.', no: ['rod', 'mov'], sub: 'rodilla_ext' },
  levantarse: { n: 'Levantarse y sentarse', v: 'side', zona: 'Piernas y glúteos', f: [
    { p: { a: 70, e: 0 }, d: 2, c: 'Brazos al frente, pies firmes' },
    { p: { a: 80, e: 0, t: 35, lift: .55 }, d: 2.5, c: 'Exhala: inclínate y despega del asiento' },
    { p: { a: 70, e: 0 }, d: 2.5, c: 'Inhala: siéntate despacio' }],
    tip: 'Peso en los talones; las rodillas no pasan de las puntas.', adapt: 'Solo inclínate y aprieta los glúteos.', no: ['rod', 'mov', 'esp'], sub: 'talones', fuerte: 1 },
  rodillas_abrir: { n: 'Abrir y cerrar rodillas', v: 'front', zona: 'Cadera', f: [
    { p: {}, d: 2, c: 'Rodillas juntas' },
    { p: { ab: 1.2 }, d: 2.5, c: 'Abre las rodillas hacia fuera' },
    { p: {}, d: 2.5, c: 'Ciérralas apretando' }],
    tip: 'Los pies se quedan quietos.', adapt: 'Abre poco y lento.' },
  sol: { n: 'Saludo sentado', v: 'side', zona: 'Todo el cuerpo', f: [
    { p: {}, d: 2, c: 'Siéntate alta' },
    { p: { a: 175, e: 0, b: 1 }, d: 3.5, c: 'Inhala: brazos arriba' },
    { p: { t: 45, n: 22, a: 40, e: 0 }, d: 4, c: 'Exhala: baja hacia las piernas' },
    { p: {}, d: 3, c: 'Inhala: sube y respira' }],
    tip: 'Un movimiento por respiración.', adapt: 'Baja solo un poco.', no: ['esp'], sub: 'brazo_frente' },
  isquio: { n: 'Estirar la parte de atrás de la pierna', v: 'side', zona: 'Piernas', f: [
    { p: { x: 88, f: -22 }, d: 2.5, c: 'Pierna derecha estirada, talón en el suelo' },
    { p: { x: 88, f: -22, t: 32, a: 55, e: 0 }, d: 4.5, c: 'Exhala: inclínate hacia la pierna' },
    { p: { x: 88, f: -22 }, d: 3, c: 'Inhala: sube' }],
    tip: 'Espalda recta: inclínate desde la cadera.', adapt: 'No te inclines, solo estira.', no: ['mov'], sub: 'tobillos' },
  circulos: { n: 'Círculos de brazos', v: 'front', zona: 'Hombros', f: [
    { p: { rl: 88, rr: 88 }, d: .9, c: 'Brazos en cruz, círculos pequeños' },
    { p: { rl: 100, rr: 100, sh: .3 }, d: .9, c: '' },
    { p: { rl: 88, rr: 88, sh: .5 }, d: .9, c: '' },
    { p: { rl: 76, rr: 76 }, d: .9, c: '' }],
    tip: 'Círculos del tamaño de un plato.', adapt: 'Un brazo cada vez y descansa.' },
  estrellas: { n: 'Alcanzar estrellas', v: 'front', zona: 'Costados', f: [
    { p: { rr: 165, rl: 20, s: -5, h: .4 }, d: 2, c: 'Estira la mano izquierda arriba' },
    { p: { rr: 20, rl: 165, s: 5, h: -.4 }, d: 2, c: 'Ahora la derecha, como si cogieras algo alto' }],
    tip: 'Estírate de verdad, la cadera quieta.', adapt: 'Llega hasta la altura de la cara.' },
  relax: { n: 'Relajación final', v: 'front', zona: 'Respiración', f: [
    { p: { eyes: 0 }, d: 4, c: 'Ojos cerrados, manos en los muslos' },
    { p: { eyes: 0, b: 1 }, d: 4, c: 'Inhala... nota tu cuerpo' },
    { p: { eyes: 0 }, d: 6, c: 'Exhala... lo has hecho' }],
    tip: 'Quédate quieta unos segundos antes de levantarte.', adapt: '' },
  // Banda elástica (U2)
  b_remo: { n: 'Remo con banda', v: 'side', zona: 'Espalda', banda: 1, f: [
    { p: { a: 70, e: 0, x: 75, x2: 75, band: 1 }, d: 2, c: 'Banda en los pies, brazos estirados' },
    { p: { a: -20, e: 100, x: 75, x2: 75, band: 1, b: 1 }, d: 2.5, c: 'Tira de los codos atrás' },
    { p: { a: 70, e: 0, x: 75, x2: 75, band: 1 }, d: 2.5, c: 'Vuelve controlando' }], tip: 'Pecho alto, no encorves.', adapt: 'Coge la banda más larga.' },
  b_apertura: { n: 'Apertura con banda', v: 'front', zona: 'Espalda alta', banda: 1, f: [
    { p: { rl: 62, rr: 62, el: 80, er: 80, band: 1 }, d: 2, c: 'Banda delante del pecho' },
    { p: { rl: 92, rr: 92, band: 1, b: 1 }, d: 2.5, c: 'Abre los brazos estirando la banda' },
    { p: { rl: 62, rr: 62, el: 80, er: 80, band: 1 }, d: 2.5, c: 'Vuelve despacio' }], tip: 'Junta las escápulas al abrir.', adapt: 'Abre la mitad.' },
  b_press: { n: 'Press arriba con banda', v: 'front', zona: 'Hombros', banda: 1, f: [
    { p: { rl: 95, rr: 95, el: -95, er: -95, band: 1 }, d: 2, c: 'Manos a la altura de los hombros' },
    { p: { rl: 165, rr: 165, band: 1 }, d: 2.5, c: 'Empuja arriba' },
    { p: { rl: 95, rr: 95, el: -95, er: -95, band: 1 }, d: 2.5, c: 'Baja controlando' }], tip: 'Abdomen firme.', adapt: 'Empuja solo hasta la cara.' },
  b_curl: { n: 'Bíceps con banda', v: 'side', zona: 'Brazos', banda: 1, f: [
    { p: { a: 8, e: 10, band: 1 }, d: 2, c: 'Banda bajo los pies, brazos abajo' },
    { p: { a: 12, e: 140, band: 1 }, d: 2, c: 'Dobla los codos' },
    { p: { a: 8, e: 10, band: 1 }, d: 2.5, c: 'Estira despacio' }], tip: 'Codos pegados al cuerpo.', adapt: 'Un brazo cada vez.' },
  b_pierna: { n: 'Pierna con banda', v: 'side', zona: 'Piernas', banda: 1, f: [
    { p: { a: 30, e: 60, band: 1 }, d: 2, c: 'Banda en el pie derecho' },
    { p: { a: 40, e: 30, x: 85, band: 1 }, d: 2.5, c: 'Estira la pierna empujando la banda' },
    { p: { a: 30, e: 60, band: 1 }, d: 2.5, c: 'Vuelve' }], tip: 'Empuja con el talón.', adapt: 'Banda más suelta.' },
  b_lateral: { n: 'Inclinación con banda', v: 'front', zona: 'Costados', banda: 1, f: [
    { p: { rl: 160, rr: 160, band: 1 }, d: 2, c: 'Banda estirada sobre la cabeza' },
    { p: { rl: 150, rr: 165, s: 18, band: 1 }, d: 3, c: 'Inclínate a la izquierda' },
    { p: { rl: 165, rr: 150, s: -18, band: 1 }, d: 3, c: 'Inclínate a la derecha' }], tip: 'Banda siempre tensa.', adapt: 'Brazos a media altura.' },
  // Caminar en casa (U4)
  c_paso: { n: 'Paso suave en el sitio', v: 'side', zona: 'Caminar', f: [
    { p: { stand: 1, a: 25, a2: -25, e: 40, e2: 40, k: 22 }, d: .6, c: 'Camina en el sitio' },
    { p: { stand: 1, a: -25, a2: 25, e: 40, e2: 40, k2: 22 }, d: .6, c: '' }], tip: 'Apoya todo el pie al bajar.', adapt: 'Agárrate al respaldo de la silla.' },
  c_rodillas: { n: 'Rodillas altas suaves', v: 'side', zona: 'Caminar', f: [
    { p: { stand: 1, a: 45, a2: -30, e: 80, e2: 60, k: 55 }, d: .7, c: 'Sube la rodilla' },
    { p: { stand: 1, a: -30, a2: 45, e: 60, e2: 80, k2: 55 }, d: .7, c: '' }], tip: 'Sin saltar: siempre un pie en el suelo.', adapt: 'Rodilla a media altura.' },
  c_talon: { n: 'Talón al glúteo', v: 'side', zona: 'Caminar', f: [
    { p: { stand: 1, a: 20, a2: 20, e: 90, e2: 90, x: 70, k: 5 }, d: .8, c: 'Lleva el talón atrás' },
    { p: { stand: 1, a: 20, a2: 20, e: 90, e2: 90, x2: 70, k2: 5 }, d: .8, c: '' }], tip: 'Rodillas apuntando al suelo.', adapt: 'Más despacio.' },
  c_brazos: { n: 'Paso con brazos arriba', v: 'side', zona: 'Caminar', f: [
    { p: { stand: 1, a: 170, e: 0, k: 22 }, d: .9, c: 'Camina subiendo los brazos' },
    { p: { stand: 1, a: 20, e: 20, k2: 22 }, d: .9, c: '' }], tip: 'Respira al ritmo de los brazos.', adapt: 'Brazos al frente.' }
};

const SEM = [
  { n: 'Semana 1 · Despertar el cuerpo', pool: ['brazos_arriba', 'lateral', 'giro_cuello', 'tobillos', 'brazo_frente', 'circulos', 'estrellas', 'gato_vaca', 'rodillas_abrir'] },
  { n: 'Semana 2 · Espalda suelta', pool: ['gato_vaca', 'giro', 'w_y', 'abrazo', 'lateral', 'flexion', 'remo', 'isquio', 'estrellas'] },
  { n: 'Semana 3 · Fuerza suave', pool: ['rodilla_ext', 'marcha', 'remo', 'talones', 'abdomen', 'brazo_frente', 'rodillas_abrir', 'levantarse', 'rodilla_pecho'] },
  { n: 'Semana 4 · Todo junto', pool: ['sol', 'giro', 'w_y', 'rodilla_ext', 'gato_vaca', 'marcha', 'lateral', 'isquio', 'remo', 'abdomen', 'levantarse'] }
];
const NIVELES = { suave: { n: 'Suave', seg: 45, slow: 1.25, amp: .75, txt: 'Movimientos cortos y lentos. Ideal para empezar.' }, activo: { n: 'Activo', seg: 50, slow: 1, amp: 1, txt: 'El ritmo normal del programa.' }, fuerte: { n: 'Fuerte', seg: 55, slow: .9, amp: 1, txt: 'Más tiempo por ejercicio y ejercicios de fuerza.' } };
const VERSIONES = { normal: { n: 'Programa completo', amp: 1, txt: 'Para la mayoría de personas.' }, rod: { n: 'Rodillas cuidadas', amp: .9, txt: 'Sin flexiones profundas de rodilla ni impacto.' }, esp: { n: 'Espalda sensible', amp: .65, txt: 'Sin flexiones hacia delante ni giros amplios; recorridos más cortos.' }, mov: { n: 'Movilidad reducida', amp: .6, txt: 'Movimientos pequeños, más brazos y respiración.' } };

function sesion(dia, nivel, version, fase) {
  // dia 1..28 (o 29..84 en fase 2)
  const d = dia - 1, w = Math.min(3, Math.floor(((d) % 28) / 7)), pool = SEM[w].pool;
  const nMain = 6, pick = [];
  for (let i = 0; pick.length < nMain && i < 40; i++) {
    let id = pool[(d * 2 + i * (fase ? 3 : 1) + (fase ? Math.floor(d / 28) : 0)) % pool.length];
    const e = EX[id];
    if (e.fuerte && nivel !== 'fuerte' && !fase) continue;
    if (e.no && e.no.includes(version)) id = e.sub;
    if (!pick.includes(id)) pick.push(id);
  }
  const ini = ['resp', d % 2 ? 'giro_cuello' : 'cuello', 'hombros'];
  const list = [...ini, ...pick, 'relax'];
  return list.map(id => ({ id, seg: id === 'resp' || id === 'relax' ? 40 : NIVELES[nivel].seg + (fase ? 5 : 0) }));
}
const minutos = s => Math.round(s.reduce((a, x) => a + x.seg + 8, 0) / 60);

// Extras (bumps y postcompras): rutinas fijas
const B1 = ['Despertar el cuello', 'Hombros que pesan', 'Espalda de pantalla', 'Nudo entre las escápulas', 'Cuello del móvil', 'Espalda baja cansada', 'Antes de dormir', 'Al levantarte', 'Después de conducir', 'Tras planchar o cocinar', 'Día de tensión', 'Pecho cerrado', 'Columna rígida', 'Soltar todo'].map((n, i) => {
  const P = ['cuello', 'giro_cuello', 'hombros', 'gato_vaca', 'w_y', 'abrazo', 'lateral', 'remo', 'circulos', 'estrellas'];
  return { n, ej: [0, 1, 2, 3, 4].map(j => ({ id: P[(i + j * 3) % P.length], seg: 55 })) };
});
const B2 = ['Antes de una reunión', 'Después de una llamada larga', 'Ojos y cuello de pantalla', 'Media mañana', 'Después de comer', 'Bajón de las 4', 'Piernas dormidas', 'Espalda de escritorio', 'Hombros de teclado', 'Para concentrarte', 'Para calmar nervios', 'Al terminar la jornada', 'Pausa del café', 'Antes de presentar', 'Muñecas y brazos', 'Cadera bloqueada', 'Respira y vuelve', 'Estírate entero', 'Teletrabajo en el sofá', 'Viernes sin tensión'].map((n, i) => {
  const P = ['hombros', 'cuello', 'giro', 'tobillos', 'lateral', 'marcha', 'circulos', 'remo', 'estrellas', 'rodilla_ext', 'gato_vaca', 'w_y'];
  return { n, ej: [0, 1, 2, 3].map(j => ({ id: P[(i * 2 + j * 5) % P.length], seg: 40 })) };
});
const B3 = ['Rodillas al despertar', 'Cadera de estar sentada', 'Subir escaleras con calma', 'Rodilla que cruje', 'Cadera dormida', 'Tras un paseo largo', 'Piernas pesadas', 'Antes de salir de casa', 'Cadera y espalda baja', 'Rodillas en días fríos', 'Levantarte sin esfuerzo', 'Equilibrio sentada', 'Cadera más abierta', 'Piernas sueltas'].map((n, i) => {
  const P = ['rodilla_ext', 'tobillos', 'rodillas_abrir', 'marcha', 'rodilla_pecho', 'isquio', 'talones', 'giro'];
  return { n, ej: ['resp', ...[0, 1, 2, 3, 4].map(j => P[(i + j * 3) % P.length])].map(id => ({ id, seg: id === 'resp' ? 40 : 55 })) };
});
const BANDA = ['b_remo', 'b_apertura', 'b_press', 'b_curl', 'b_pierna', 'b_lateral'];
function sesionBanda(d) { const l = [0, 1, 2, 3, 4, 5].map(j => BANDA[(d + j) % 6]); return ['resp', 'hombros', ...l, 'relax'].map(id => ({ id, seg: id === 'resp' || id === 'relax' ? 40 : 50 + Math.min(15, Math.floor((d - 1) / 7) * 5) })); }
const CAM = ['c_paso', 'c_rodillas', 'c_talon', 'c_brazos'];
function paseo(d) { const r = []; r.push({ id: 'c_paso', seg: 90 }); for (let i = 0; i < 6; i++) r.push({ id: CAM[(d + i) % 4], seg: 60 + (d > 10 ? 10 : 0) }); r.push({ id: 'c_paso', seg: 90 }); r.push({ id: 'relax', seg: 40 }); return r; }

const RESP = [
  { n: 'Respiración cuadrada', txt: 'Para calmarte: 4 tiempos en cada fase.', fases: [['Inhala', 4, 1], ['Mantén', 4, 1], ['Exhala', 4, 0], ['Mantén', 4, 0]] },
  { n: 'Respiración 4-6', txt: 'Exhalar más largo que inhalar ayuda a soltar tensión.', fases: [['Inhala', 4, 1], ['Exhala', 6, 0]] },
  { n: 'Respiración abdominal', txt: 'Mano en la tripa: que suba al inhalar y baje al exhalar.', fases: [['Inhala hinchando la tripa', 5, 1], ['Exhala desinflando', 5, 0]] },
  { n: 'Suspiro doble', txt: 'Dos inhalaciones seguidas y una exhalación larga. Para momentos de agobio.', fases: [['Inhala', 3, .7], ['Un poco más', 1.5, 1], ['Exhala largo', 7, 0]] }
];

const MENU = {
  intro: 'Un menú sencillo de 7 días con alimentos frescos, aceite de oliva, verduras, legumbres, pescado azul y especias como la cúrcuma. No es una dieta ni sustituye el consejo de tu médico: son ideas para comer rico y de temporada.',
  dias: [
    ['Avena con yogur natural, nueces y frutos rojos', 'Lentejas estofadas con verduras y cúrcuma', 'Una pieza de fruta y un puñado de almendras', 'Salmón al horno con brócoli y patata'],
    ['Tostada integral con tomate y aceite de oliva', 'Ensalada de garbanzos, pimiento, pepino y huevo', 'Yogur natural con canela', 'Crema de calabaza y jengibre con tortilla francesa'],
    ['Batido de plátano, espinacas y bebida de avena', 'Arroz integral con pollo, calabacín y pimentón', 'Kiwi y nueces', 'Sardinas a la plancha con ensalada verde'],
    ['Yogur con avena y manzana rallada', 'Garbanzos con espinacas', 'Zanahoria en bastones con hummus', 'Merluza en papillote con verduras'],
    ['Tostada con aguacate y semillas', 'Pasta integral con atún, tomate y aceitunas', 'Naranja y almendras', 'Revuelto de champiñones y ajos tiernos con ensalada'],
    ['Avena cocida con pera y canela', 'Paella de verduras', 'Yogur con nueces', 'Caballa al horno con pimientos asados'],
    ['Tostada integral con tomate y queso fresco', 'Pollo al curry suave con arroz y verduras', 'Fruta de temporada', 'Sopa de verduras con fideos y huevo duro']
  ],
  compra: { 'Frutas y verduras': ['Frutos rojos (pueden ser congelados)', 'Plátanos', 'Manzanas, peras, kiwis, naranjas', 'Espinacas', 'Brócoli', 'Calabaza', 'Calabacín', 'Pimientos', 'Pepino y tomates', 'Zanahorias', 'Champiñones', 'Ajos tiernos, cebolla, ajo', 'Jengibre fresco', 'Aguacate', 'Lechuga variada'], 'Pescado y huevos': ['Salmón', 'Sardinas', 'Merluza', 'Caballa', 'Atún al natural', 'Huevos (1 docena)'], 'Carne': ['Pechuga de pollo'], 'Despensa': ['Copos de avena', 'Arroz integral', 'Pasta integral', 'Lentejas y garbanzos cocidos', 'Aceite de oliva virgen extra', 'Aceitunas', 'Nueces y almendras', 'Semillas de chía o lino', 'Cúrcuma, canela, pimentón, curry suave', 'Pan integral'], 'Lácteos': ['Yogur natural', 'Queso fresco', 'Bebida de avena'] }
};
