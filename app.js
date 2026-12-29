/* Vacaciones Digitales STEAM · Elemental
   Para cambiar precios, fechas, horarios o el número de WhatsApp, edita solo este bloque. */
const CONFIG = {
  whatsapp: '59171537266',            // 591 + número, sin espacios
  inicio: 'Lunes 11 de enero',
  inicioMartes: 'martes 12 de enero',  // primera clase de los cursos de martes, jueves y sábado
  duracion: '2 semanas · 6 clases de 1 h 30 min',
  precios: [259, 239, 219],           // precio por curso con 1, 2 y 3 o más cursos
  mapa: 'https://www.google.com/maps/search/?api=1&query=Elemental+Bolivia+Av.+6+de+Agosto+2570+La+Paz',
  videoRegalo: 'QEk_d3gRSiI',
  // Clase y charla informativa por Zoom. Entre «abre» y «fin» sale el botón para entrar;
  // después de «fin» esa fecha desaparece sola de la página.
  clases: [
    { dia: 'Martes 5 de enero', abre: '2027-01-05T19:00:00-04:00', fin: '2027-01-05T21:00:00-04:00' },
    { dia: 'Jueves 7 de enero', abre: '2027-01-07T19:00:00-04:00', fin: '2027-01-07T21:00:00-04:00' },
  ],
  claseHora: '7:30 de la noche',
  claseGrupo: 'https://chat.whatsapp.com/Gieaou5vM0B4dmh40yDCbr',  // grupo de WhatsApp con el enlace y los recordatorios
  claseZoom: { url: 'https://us06web.zoom.us/j/81804380792?pwd=Ge9jLq3zEYX6kXM8OCgo1nIDarfPvc.1', id: '818 0438 0792', codigo: '199336' },
};

const LMV = 'Lunes, miércoles y viernes';
const MJS = 'Martes, jueves y sábado';

const CURSOS = {
  minecraft: {
    nombre: 'Programación con Minecraft Education', corto: 'Minecraft Education',
    nivel: 'Básico / intermedio', edadMin: 8, edadMax: 15, dias: LMV, hora: '11:00 – 12:30',
    color: '#2E9E3F', video: 'DbpY-ljkIgY', img: 'assets/cursos/minecraft.webp',
    desc: 'Aprenden a programar desde cero dentro de los mundos de Minecraft: le dan órdenes a su «Agente» para que construya, mine y resuelva retos por ellos.',
    logro: 'Automatizan grandes construcciones con un solo comando.',
    clases: ['Introducción a la programación', 'Estructuras cíclicas', 'Ciclo For y ciclo While', 'Estructuras condicionales', 'Condicionales simples y dobles', 'Funciones y automatización de tareas'],
  },
  mcreator: {
    nombre: 'Creación de mods para Minecraft con MCreator', corto: 'Mods con MCreator',
    nivel: 'Básico', edadMin: 10, dias: LMV, hora: '15:00 – 16:30',
    color: '#1F4FBF', video: 'hltRsYg3JiU', img: 'assets/cursos/mcreator.webp',
    desc: 'Dejan de usar mods de otros y hacen los suyos: diseñan bloques, herramientas, armaduras y criaturas, y programan cómo se comportan dentro del juego.',
    logro: 'Terminan con su propio mod: objetos, un bioma y una criatura creados por ellos.',
    clases: ['Introducción a MCreator y texturas 2D', 'Herramientas y bloques para Minecraft', 'Armaduras y programación de eventos', 'Biomas y dimensiones', 'Modelado 3D básico con Blockbench', 'Entidades e inteligencia artificial básica'],
  },
  roblox: {
    nombre: 'Programación de videojuegos con Roblox Studio', corto: 'Roblox Studio',
    nivel: 'Básico / intermedio', edadMin: 10, dias: MJS, hora: '11:00 – 12:30',
    color: '#E11D2E', video: 'oufphkJkNjY', img: 'assets/cursos/roblox.webp',
    desc: 'No es un curso para jugar Roblox: es para crear juegos. Modelan escenarios en 3D y programan con Lua las trampas, plataformas y mecánicas de su propio mundo.',
    logro: 'Publican su juego en Roblox para que sus amigos lo jueguen.',
    clases: ['Introducción a Roblox Studio', 'Modelado 3D y efectos visuales', 'Generación de terrenos', 'Introducción a la programación con Lua', 'Sentencias cíclicas', 'Publicación del juego en Internet'],
  },
  python: {
    nombre: 'Programación con Python inicial', corto: 'Python inicial',
    nivel: 'Básico', edadMin: 12, dias: LMV, hora: '17:00 – 18:30',
    color: '#17889A', video: 'ir0nZneDBwA', img: 'assets/cursos/python.webp',
    desc: 'Su primer lenguaje de programación «de verdad», uno de los más usados en el mundo. Escriben código real y lo ven funcionar desde la primera clase.',
    logro: 'Crean calculadoras y pequeños juegos de preguntas con su propio código.',
    clases: ['Introducción a Python y entorno de trabajo', 'Tipos de datos', 'Entrada de datos con input()', 'Condicionales if, else y elif', 'Bucles for y while', 'Listas y funciones'],
  },
  chatbot: {
    nombre: 'Programación de chatbot con Python', corto: 'Chatbot con Python', nuevo: true,
    nivel: 'Básico', edadMin: 12, dias: MJS, hora: '15:00 – 16:30', horaPresencial: '17:00 – 18:30',
    color: '#0B7FC4', video: 'ZkfEHVydbZ4', img: 'assets/cursos/chatbot.webp',
    desc: 'Pasan de usar chatbots a crear el suyo: programan en Python un asistente que entiende mensajes, responde preguntas y conversa sobre el tema que ellos elijan.',
    logro: 'Presentan su propio asistente virtual, con nombre, temática y página web.',
    clases: ['Introducción a Python y mi primer chatbot', 'Condicionales y respuestas automáticas', 'Ciclos y conversaciones interactivas', 'Funciones y personalización del chatbot', 'Interfaces web con Streamlit', 'Integración de mi propio asistente virtual'],
  },
  videojuegosia: {
    nombre: 'Creación de videojuegos con IA', corto: 'Videojuegos con IA', nuevo: true,
    edadMin: 14, edadTexto: '14 años en adelante', dias: MJS, hora: '17:00 – 18:30',
    color: '#7B3FB5', video: 'uhZ3wmZBMDo', img: 'assets/cursos/videojuegos-ia.webp',
    desc: 'Trabajan como desarrolladores: usan inteligencia artificial, con Antigravity y Claude, para crear un videojuego con enemigos, niveles, sonido y récords.',
    logro: 'Publican su videojuego en la web y lo presentan en un Demo Day.',
    clases: ['Prototipo jugable con IA y Game Loop', 'Físicas, colisiones y control del jugador', 'Enemigos, estados y dificultad', 'Gráficos, animaciones, audio y menús', 'Diseño de niveles y guardado de récords', 'Pulido final, publicación web y Demo Day'],
  },
  microbit: {
    nombre: 'Robótica con micro:bit', corto: 'Robótica con micro:bit', nuevo: true,
    nivel: 'Básico', edadMin: 8, edadMax: 11, dias: MJS, hora: '15:00 – 16:30',
    color: '#1559D6', video: 'xiay_C_gSPU', img: 'assets/cursos/microbit.webp',
    desc: 'Su primer paso en la robótica: programan por bloques una pequeña computadora que siente su entorno y responde con luces, imágenes y sonidos. No necesitan experiencia.',
    logro: 'Diseñan y presentan en equipo una solución para su colegio.',
    clases: ['Insignia digital interactiva', 'Dado electrónico y juego de decisiones', 'Estación de observación ambiental escolar', 'Luz amiga de la fauna: protección de tortugas', 'Contador de biodiversidad escolar', 'Desafío Do Your :Bit: una solución para mi colegio'],
  },
  arduino: {
    nombre: 'Robótica creativa con Arduino', corto: 'Robótica con Arduino', nuevo: true,
    nivel: 'Básico', edadMin: 12, dias: MJS, hora: '16:45 – 18:15',
    color: '#12803F', video: 'M9odQKoHx3c', img: 'assets/cursos/arduino.webp',
    desc: 'Arman circuitos de verdad y los programan con Arduino Uno: empiezan con luces LED y avanzan hasta sensores, motores y sistemas automáticos. No necesitan experiencia.',
    logro: 'Terminan seis proyectos hechos con sus propias manos.',
    clases: ['Semáforo y cruce de semáforos', 'Dado electrónico', 'Invernadero automatizado', 'Alcoholímetro educativo', 'Basurero automatizado', 'Caseta de peajes'],
  },
  lego: {
    nombre: 'Robótica con Lego', corto: 'Robótica con Lego',
    nivel: 'Básico', edadMin: 12, dias: LMV, hora: '15:00 – 16:30',
    color: '#1E88C7', video: 'vRQ1OgIdfGM', img: 'assets/cursos/lego.webp',
    desc: 'Arman y programan un robot LEGO Mindstorms EV3 con sus propias manos: motores, engranajes y sensores que le permiten moverse y reaccionar solo.',
    logro: 'Su robot esquiva obstáculos, sigue una línea y reconoce colores.',
    clases: ['Introducción a LEGO Mindstorms EV3', 'Programación básica y control de motores', 'Estructuras y mecanismos de movimiento', 'Sensores y actuadores', 'Robot evasor de obstáculos', 'Robot seguidor de línea y detector de colores'],
  },
  mbot: {
    nombre: 'Robótica con mBot', corto: 'Robótica con mBot',
    nivel: 'Básico', edadMin: 10, edadMax: 14, dias: LMV, hora: '11:00 – 12:30',
    color: '#2447A8', video: '5QEtL1sIUH4', img: 'assets/cursos/mbot.webp',
    desc: 'Conocen por dentro un robot educativo y lo programan por bloques: controlan sus ruedas, luces y sonidos, y le enseñan a «sentir» lo que tiene alrededor.',
    logro: 'Su robot esquiva obstáculos, sigue una línea y compite en mini sumo.',
    clases: ['Introducción al mBot', 'Programación básica del mBot', 'Actuadores: motores, luces y sonido', 'Introducción a los sensores', 'mBot evasor de obstáculos', 'mBot seguidor de línea y mini sumo'],
  },
};

const MODALIDADES = {
  online: {
    titulo: 'Online', emoji: '💻', etiqueta: 'Modalidad online',
    h1: 'Cursos vacacionales de enero online',
    lead: 'Clases en vivo por Zoom con profesor, desde casa. Para estudiantes de toda Bolivia.',
    mascota: 'assets/pj/e-tati.webp',
    cursos: ['chatbot', 'videojuegosia', 'minecraft', 'mcreator', 'roblox', 'python'],
    datos: [
      ['Inicio', 'Lunes 11 de enero'],
      ['Duración', '2 semanas · 3 clases por semana'],
      ['Edades', '8 a 17 años, según el curso'],
      ['Modalidad', 'En vivo por Zoom'],
    ],
    necesita: '💻 Solo necesita una computadora o laptop con internet.',
  },
  presencial: {
    titulo: 'Presencial', emoji: '🏫', etiqueta: 'Modalidad presencial',
    h1: 'Cursos vacacionales de enero presenciales en La Paz',
    lead: 'Clases en nuestras aulas de la Av. 6 de Agosto, con el profesor al lado. Solo en la ciudad de La Paz.',
    mascota: 'assets/pj/e-lumo-mbot.webp',
    cursos: ['microbit', 'arduino', 'chatbot', 'videojuegosia', 'minecraft', 'mcreator', 'roblox', 'lego', 'mbot', 'python'],
    datos: [
      ['Inicio', 'Lunes 11 de enero'],
      ['Duración', '2 semanas · 3 clases por semana'],
      ['Edades', '8 a 17 años, según el curso'],
      ['Dónde', 'Av. 6 de Agosto #2570, piso 2'],
    ],
    necesita: '🤖 Usan las computadoras y los kits de robótica de la academia.',
  },
};

/* ---------- utilidades ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const bs = (n) => 'Bs ' + n.toLocaleString('es-BO');
const precioPor = (n) => CONFIG.precios[Math.min(Math.max(n, 1), CONFIG.precios.length) - 1];
const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
const MAX_TRAMO = CONFIG.precios.length;
const PRECIO_MIN = CONFIG.precios[MAX_TRAMO - 1];
// api.whatsapp.com conserva los emojis; wa.me a veces los cambia por «?»
const waLink = (texto) => `https://api.whatsapp.com/send?phone=${CONFIG.whatsapp}&text=${encodeURIComponent(texto)}`;
// Un curso puede tener otra hora en presencial (horaPresencial).
const horaDe = (c, mod) => (mod === 'presencial' && c.horaPresencial) || c.hora;
const edadTexto = (c) => c.edadTexto || `${c.edadMin} a ${c.edadMax || 17} años`;

/* ---------- estado de la pre-reserva ---------- */
const CLAVE = 'elemental-vacacional-reserva-enero';
let estado = { items: {}, tutor: '', hijos: [{ n: '', e: '' }], amigos: '' };
try {
  const g = JSON.parse(localStorage.getItem(CLAVE));
  if (g && typeof g.items === 'object') estado = { items: g.items, tutor: g.tutor || '', hijos: Array.isArray(g.hijos) && g.hijos.length ? g.hijos : estado.hijos, amigos: g.amigos || '' };
} catch (e) { /* sin almacenamiento: la página funciona igual */ }
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch (e) {} };

/* ---------- de dónde viene la visita ---------- */
// Los anuncios enlazan con ?src=tiktok, ?src=fb, etc. Se guarda el primer origen y se escribe en el mensaje de WhatsApp.
const ORIGENES = { tiktok: 'TikTok', tt: 'TikTok', fb: 'Facebook', facebook: 'Facebook', ig: 'Instagram', instagram: 'Instagram', google: 'Google', wa: 'WhatsApp', whatsapp: 'WhatsApp' };
const CLAVE_ORIGEN = 'elemental-vacacional-origen';
function detectarOrigen() {
  const q = new URLSearchParams(location.search);
  const src = (q.get('src') || q.get('utm_source') || '').toLowerCase().trim();
  if (src) return ORIGENES[src] || src.slice(0, 30);
  if (q.has('ttclid')) return 'TikTok';
  if (q.has('fbclid')) return 'Facebook';
  if (q.has('gclid')) return 'Google';
  const ref = document.referrer.toLowerCase();
  if (ref.includes('tiktok')) return 'TikTok';
  if (ref.includes('instagram')) return 'Instagram';
  if (ref.includes('facebook') || ref.includes('fb.')) return 'Facebook';
  if (ref.includes('google')) return 'Google';
  return '';
}
let origen = '';
try { origen = localStorage.getItem(CLAVE_ORIGEN) || ''; } catch (e) {}
if (!origen) {
  origen = detectarOrigen();
  if (origen) { try { localStorage.setItem(CLAVE_ORIGEN, origen); } catch (e) {} }
}
const lineaOrigen = () => (origen ? `\n📍 Vengo de: ${origen}` : '');
const textoConsulta = () => `¡Hola, Elemental! 👋 Tengo una consulta sobre los cursos vacacionales de enero.${lineaOrigen()}`;

const lineas = () => Object.keys(estado.items)
  .filter((k) => estado.items[k] > 0 && CURSOS[k.split(':')[1]] && MODALIDADES[k.split(':')[0]])
  .map((k) => { const [mod, id] = k.split(':'); return { k, mod, id, curso: CURSOS[id], cant: estado.items[k] }; });
const totalCupos = () => lineas().reduce((s, l) => s + l.cant, 0);

function cambiar(k, delta) {
  const n = Math.max(0, Math.min(9, (estado.items[k] || 0) + delta));
  if (n === 0) delete estado.items[k];
  else estado.items[k] = n;
  guardar(); pintar();
}

/* ---------- promo con amigos ---------- */
const textoInvitar = () => `¡Hola! 👋 Estoy viendo los cursos vacacionales de enero de Elemental: programación, videojuegos y robótica para chicos de 8 a 17 años. Si inscribimos juntos a nuestros hijos, nos sale más barato a todos: desde ${bs(PRECIO_MIN)} por curso. ¿Te animas? 👉 https://vacaciones.elementalschool.com/`;
// Sin número de teléfono, WhatsApp deja elegir a quién enviar el mensaje.
const botonInvitar = (lugar) => `<a class="btn btn-invitar" data-invitar="${lugar}" href="https://api.whatsapp.com/send?text=${encodeURIComponent(textoInvitar())}" target="_blank" rel="noopener">Invitar a otra mamá por WhatsApp</a>`;
const amigosHTML = () => `
    <div class="amigos">
      <p><b>¿Se animan ${MAX_TRAMO} amigos?</b> Con un curso cada uno, cada familia paga <b>${bs(PRECIO_MIN)}</b> en lugar de ${bs(CONFIG.precios[0])}.</p>
      ${botonInvitar('promo')}
    </div>`;

/* ---------- precios ---------- */
function preciosHTML() {
  const base = CONFIG.precios[0];
  return CONFIG.precios.map((p, i) => {
    const n = i + 1;
    const ultimo = n === MAX_TRAMO;
    const ahorro = (base - p) * n;
    return `<li class="${ultimo ? 'best' : ''}">
      ${ultimo ? '<em class="tag">⭐ Mejor precio</em>' : ''}
      <span>${ultimo ? `${n} o más cursos` : plural(n, 'curso', 'cursos')}</span>
      <b>${bs(p)}</b>
      <small>${n === 1 ? 'precio normal' : 'cada uno'}</small>
      ${ahorro > 0 ? `<i class="save">Ahorras ${bs(ahorro)}${ultimo ? ' o más' : ''}</i>` : '<i class="save save-none">—</i>'}
    </li>`;
  }).join('');
}

/* ---------- portada de curso y video (se carga solo al hacer clic) ---------- */
function portada(img, video, titulo) {
  if (!video) return `<div class="cover"><img src="${img}" alt="${esc(titulo)}" loading="lazy" width="960" height="540"></div>`;
  return `
  <button class="cover" type="button" data-video="${video}" aria-label="Ver video: ${esc(titulo)}">
    <img src="${img}" alt="" loading="lazy" width="960" height="540">
    <span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg></span>
    <span class="cover-tag">▶ Ver video</span>
  </button>`;
}

const ICONOS = {
  video: '<svg viewBox="0 0 24 24"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10.5l5-3v9l-5-3z"/></svg>',
  diploma: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M7 8h10M7 11h6"/><circle cx="16" cy="17" r="2.5"/><path d="M14.8 19l-.8 3 2-1 2 1-.8-3"/></svg>',
  chat: '<svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 10.5l2.2 2.2L15 8"/></svg>',
  trofeo: '<svg viewBox="0 0 24 24"><path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M12 14v4M8 21h8M9 18h6"/></svg>',
};

/* ---------- pestañas de modalidad ---------- */
function tarjeta(mod, id) {
  const c = CURSOS[id];
  const k = `${mod}:${id}`;
  return `
  <article class="course" style="--c:${c.color}" data-course="${k}">
    ${portada(c.img, c.video, c.nombre)}
    <div class="course-body">
      <p class="course-level">${c.nuevo ? '<span class="nuevo-tag">Nuevo</span>' : ''}${c.nivel ? `${esc(c.nivel)} · ` : ''}${esc(edadTexto(c))}</p>
      <h3>${esc(c.nombre)}</h3>
      <dl class="when">
        <div><dt>📆 Días</dt><dd>${esc(c.dias)}</dd></div>
        <div><dt>⏰ Hora</dt><dd>${esc(horaDe(c, mod))}</dd></div>
      </dl>
      <p class="course-desc">${esc(c.desc)}</p>
      <p class="course-goal"><b>🏁 Al terminar:</b> ${esc(c.logro)}</p>
      <details>
        <summary>Contenido del curso</summary>
        <ol>${c.clases.map((t) => `<li>${esc(t)}</li>`).join('')}</ol>
      </details>
      <div class="course-foot" data-foot="${k}"></div>
    </div>
  </article>`;
}

const clasesVigentes = () => CONFIG.clases.filter((c) => new Date(c.fin) > new Date());
const claseAbierta = () => clasesVigentes().find((c) => new Date(c.abre) <= new Date());
const textoClase = (c) => `¡Hola, Elemental! 👋 Quiero participar con mi hijo en la *clase y charla informativa* por Zoom del *${c.dia.toLowerCase()}* a las ${CONFIG.claseHora}. ¿Me envían el enlace? 😊${lineaOrigen()}`;
const fechasClase = () => clasesVigentes().map((c) => c.dia.toLowerCase().replace(' de enero', '')).join(' y ') + ' de enero';

// Invitación a la clase informativa: se muestra en el inicio y en las dos modalidades.
function claseHTML() {
  const cs = clasesVigentes();
  if (!cs.length) return '';
  const hoy = claseAbierta();
  return `
  <section class="clase" aria-label="Clase y charla informativa">
    <img class="clase-img" src="assets/pj/e-laptops.webp" alt="Los personajes de Elemental con sus laptops" width="900" height="520" loading="lazy">
    <div>
      <p class="kicker kicker-light">Para papás e hijos · En vivo por Zoom</p>
      <h2>¿No sabes qué curso elegir? Pruébenlos juntos</h2>
      <p>Ven con tu hijo a nuestra clase y charla informativa.</p>
      <ul>
        <li><b>Para ti:</b> te explicamos de qué se trata cada curso, sus horarios y precios.</li>
        <li><b>Para tu hijo:</b> hace un primer ejercicio de cada curso y descubre cuál le gusta más.</li>
      </ul>
      ${hoy ? `
      <p class="clase-elige">La clase es hoy a las ${CONFIG.claseHora}. Entra aquí:</p>
      <div class="btn-row"><a class="btn btn-yellow btn-big" data-zoom="${hoy.fin.slice(0, 10)}" href="${CONFIG.claseZoom.url}" target="_blank" rel="noopener">🎥 Entrar a la clase por Zoom</a></div>
      <p class="clase-nota">Si Zoom te pide datos: ID <b>${CONFIG.claseZoom.id}</b> · Código <b>${CONFIG.claseZoom.codigo}</b></p>` : `
      <p class="clase-elige">${cs.length > 1 ? `Elige el día que más te convenga, a las ${CONFIG.claseHora}:` : `A las ${CONFIG.claseHora}:`}</p>
      <div class="btn-row">
        ${cs.map((c) => `<a class="btn btn-yellow" data-clase="${c.fin.slice(0, 10)}" href="${waLink(textoClase(c))}" target="_blank" rel="noopener">${c.dia}</a>`).join('')}
      </div>
      <p class="clase-nota">${cs.length > 1 ? 'Las dos fechas tienen el mismo contenido. ' : ''}Toca el día y te enviamos el enlace de Zoom por WhatsApp.</p>
      <div class="clase-grupo">
        <p><b>¿Temes olvidarte?</b> Únete al grupo: ahí estará el enlace y te avisaremos antes de empezar.</p>
        <a class="btn btn-wa btn-block" data-grupo href="${CONFIG.claseGrupo}" target="_blank" rel="noopener">Unirme al grupo de WhatsApp</a>
      </div>
      <p class="clase-nota">Ese día, desde las 7:00 de la noche, también podrás entrar con un botón en esta misma página.</p>`}
    </div>
  </section>`;
}

// Aviso de los cursos nuevos: se muestra en el inicio y en las dos modalidades.
function nuevosHTML() {
  const ids = Object.keys(CURSOS).filter((id) => CURSOS[id].nuevo);
  const donde = (id) => Object.keys(MODALIDADES).filter((m) => MODALIDADES[m].cursos.includes(id));
  return `
  <section class="nuevos" aria-label="Cursos nuevos">
    <div class="nuevos-img"><img src="assets/pj/e-cohete.webp" alt="Lumo despegando en un cohete" width="900" height="892" loading="lazy"></div>
    <div class="nuevos-txt">
      <span class="obra">🚀 Recién llegados</span>
      <h2>${ids.length} cursos nuevos para enero</h2>
      <ul class="nuevos-lista">
        ${ids.map((id) => `<li><b>${esc(CURSOS[id].corto)}</b><small>${esc(edadTexto(CURSOS[id]))}</small>
          <span>${donde(id).map((m) => `<button type="button" data-ir-curso="${m}:${id}" aria-label="Ver ${esc(CURSOS[id].corto)} ${MODALIDADES[m].titulo.toLowerCase()}">${MODALIDADES[m].titulo}</button>`).join('')}</span></li>`).join('')}
      </ul>
    </div>
  </section>`;
}

function panelModalidad(mod) {
  const m = MODALIDADES[mod];
  const otra = mod === 'online' ? 'presencial' : 'online';
  return `
  <div class="mhero mhero-${mod}">
    <div class="wrap mhero-grid">
      <div>
        <p class="eyebrow">Vacaciones Digitales STEAM · ${esc(m.etiqueta)}</p>
        <h1>${esc(m.h1)}</h1>
        <p class="lead">${esc(m.lead)}</p>
        <dl class="facts">${m.datos.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
        <div class="mhero-actions">
          ${mod === 'presencial' ? `<a class="chip-btn" href="${CONFIG.mapa}" target="_blank" rel="noopener">📍 Ver ubicación en Google Maps</a>` : ''}
          <a class="chip-btn chip-switch" href="#${otra}">⇄ Cambiar a ${otra}</a>
          ${clasesVigentes().length ? `<button class="chip-btn" type="button" data-ir-clase>🎥 Clase informativa: ${fechasClase()}</button>` : ''}
        </div>
      </div>
      <img class="mhero-mascot" src="${m.mascota}" alt="" width="640" height="640">
    </div>
  </div>

  <div class="wrap price-strip">
    <p class="kicker">Promo vacaciones de enero</p>
    <h2>Mientras más cursos, pagas menos por cada uno</h2>
    <ul class="prices prices-compact">${preciosHTML()}</ul>
    <p class="factura">🧾 <b>Todo pago es facturado.</b></p>
    <p class="fine-left">Vale para un mismo niño o para hermanos, primos y amigos que se inscriban juntos. Pueden elegir cursos distintos y mezclar online y presencial.</p>
    ${amigosHTML()}
  </div>

  <div class="wrap block block-tight">
    <div class="section-head">
      <p class="kicker">Paso 1 · Elige los cursos</p>
      <h2>${m.cursos.length} cursos ${mod === 'online' ? 'online' : 'presenciales'} para enero</h2>
      <p class="section-lead">Mira el video, revisa el horario y agrégalo a tu pre-reserva. No te compromete a nada. ${esc(m.necesita)}</p>
    </div>
    <div class="courses">${m.cursos.map((id) => tarjeta(mod, id)).join('')}</div>
    ${claseHTML()}
    <a class="switch-card" href="#${otra}">
      <span aria-hidden="true">${MODALIDADES[otra].emoji}</span>
      <span><small>¿Prefieres otra modalidad?</small><b>Ver cursos ${otra === 'online' ? 'online por Zoom' : 'presenciales en La Paz'}</b></span>
      <span aria-hidden="true">⇄</span>
    </a>
  </div>

  <div class="band">
    <div class="wrap block">
      <div class="perks-head">
        <img src="assets/pj/e-saltos.webp" alt="" width="900" height="564" loading="lazy">
        <div>
          <p class="kicker">Incluido en todos los cursos</p>
          <h2>Lo que recibe tu hijo con la inscripción</h2>
        </div>
      </div>
      <ul class="perks">
        <li><i aria-hidden="true">${ICONOS.video}</i><b>${mod === 'online' ? 'En vivo y grabadas' : 'Clases grabadas'}</b><span>${mod === 'online' ? 'Las clases son en vivo por Zoom, con el profesor. Además, cada una queda en una lista de YouTube para los inscritos: si falta un día, la ve cuando pueda.' : 'Cada clase se sube a una lista de YouTube para los inscritos. Si falta un día, la ve cuando pueda.'}</span></li>
        <li><i aria-hidden="true">${ICONOS.diploma}</i><b>Certificado</b><span>Al terminar recibe su certificado por las 9 horas de formación del curso.</span></li>
        <li><i aria-hidden="true">${ICONOS.chat}</i><b>Seguimiento</b><span>Tomamos asistencia, te avisamos si no llegó y tienes un grupo de WhatsApp con el equipo.</span></li>
        <li><i aria-hidden="true">${ICONOS.trofeo}</i><b>Proyecto propio</b><span>Aprenden haciendo: cada curso termina con un proyecto creado por tu hijo.</span></li>
      </ul>
      <div class="raffle">
        <div class="raffle-imgs">
          <img src="assets/kit-escena.webp" alt="Kit armable estilo Lego de Minecraft, armado" width="900" height="601" loading="lazy">
          <img src="assets/kit-caja.webp" alt="Caja del kit armable estilo Lego de Minecraft" width="900" height="600" loading="lazy">
        </div>
        <div>
          <h3>🎉 Participa en el sorteo</h3>
          <p>Todos los inscritos entran al sorteo de <b>gift cards de Robux</b> y <b>kits armables estilo Lego</b>.</p>
        </div>
      </div>
      <div class="gift">
        <div class="gift-video">${portada('assets/cursos/tinkercad.webp', CONFIG.videoRegalo, 'Diseño 3D con Tinkercad')}</div>
        <div>
          <span class="pill pill-yellow">🎁 Gratis con cualquier curso</span>
          <h3>Curso de Diseño 3D con Tinkercad</h3>
          <p>Todos los inscritos, online o presenciales, reciben automáticamente un curso online de diseño 3D: aprenden a crear objetos en tres dimensiones a partir de figuras simples.</p>
        </div>
      </div>
    </div>
  </div>

  <div class="closing">
    <div class="wrap closing-grid">
      <img src="assets/pj/e-celulares.webp" alt="" width="900" height="532" loading="lazy">
      <div>
        <p class="kicker kicker-light">Paso 2 · Pre-reserva sin compromiso</p>
        <h2>Envía tu pre-reserva por WhatsApp</h2>
        <p>Así sabemos qué cursos te interesan y nuestro coordinador se contacta contigo para resolver tus dudas. Si te decides, recién ahí formalizamos la reserva.</p>
        <div class="btn-row" data-closing-cta></div>
      </div>
    </div>
  </div>`;
}

/* ---------- pre-reserva: cálculo, avisos y mensaje ---------- */
function avisoHorario(ls) {
  const porHora = {};
  ls.forEach((l) => { const h = `${l.curso.dias} · ${horaDe(l.curso, l.mod)}`; (porHora[h] = porHora[h] || []).push(l); });
  return Object.entries(porHora)
    .filter(([, g]) => g.length > 1)
    .map(([h, g]) => `<b>${g.map((l) => `${esc(l.curso.corto)} (${MODALIDADES[l.mod].titulo.toLowerCase()})`).join(' y ')}</b> son a la misma hora: ${esc(h.toLowerCase())}. Está bien si son para niños distintos.`);
}

function sugerencia(n) {
  if (n === 0) return '';
  if (n >= MAX_TRAMO) return `🎉 Tienes el mejor precio: ${bs(precioPor(n))} por curso.`;
  return `Agrega 1 curso más y cada uno baja a ${bs(precioPor(n + 1))}.`;
}

// Los cursos de martes, jueves y sábado no tienen clase el lunes: se avisa su primer día.
function notaMartes() {
  const ls = lineas().filter((l) => l.curso.dias === MJS);
  if (!ls.length) return '';
  return `${[...new Set(ls.map((l) => l.curso.corto))].join(' y ')}: primera clase el ${CONFIG.inicioMartes}`;
}

const NUM = ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];

function mensaje() {
  const ls = lineas();
  const n = totalCupos();
  const pu = precioPor(n);
  const ahorro = (CONFIG.precios[0] - pu) * n;
  const filas = [];
  let i = 0;
  ls.forEach((l) => {
    const m = MODALIDADES[l.mod];
    filas.push([
      `${NUM[i] || `${i + 1}.`} *${l.curso.corto}* · ${m.emoji} ${m.titulo}${l.cant > 1 ? ` · ${l.cant} cupos` : ''}`,
      `     🗓️ ${l.curso.dias} · ⏰ ${horaDe(l.curso, l.mod)}`,
    ].join('\n'));
    i++;
  });
  return [
    '¡Hola, Elemental! 👋',
    'Quiero hacer una *pre-reserva* (sin compromiso) para los *cursos vacacionales de enero* 🚀',
    `📅 *Inicio:* ${CONFIG.inicio}`,
    ...(notaMartes() ? [`     ${notaMartes()}`] : []),
    '',
    '📚 *Cursos que me interesan:*',
    ...filas,
    '',
    `💰 *Total:* ${plural(n, 'curso', 'cursos')} × ${bs(pu)} = *${bs(n * pu)}*`,
    ...(ahorro > 0 ? [`🎉 Ahorro con la promo: ${bs(ahorro)}`] : []),
    '',
    `🙋 Papá, mamá o tutor: ${estado.tutor.trim()}`,
    ...estado.hijos.map((h) => `🧒 Estudiante: ${h.n.trim()}${h.e ? ` · ${h.e} años` : ''}`),
    ...(estado.amigos.trim() ? [`👭 Nos inscribimos junto con: ${estado.amigos.trim()}`] : []),
    ...(origen ? [`📍 Vengo de: ${origen}`] : []),
    '',
    'Quedo a la espera de su contacto. ¡Gracias! 😊',
  ].join('\n');
}

const EDADES = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, '18 o más'];

function cuerpoReserva() {
  const ls = lineas();
  const n = totalCupos();
  if (n === 0) {
    return `
    <div class="empty">
      <img src="assets/pj/e-tati-cartel.webp" alt="" width="443" height="800">
      <h3>Tu pre-reserva está vacía</h3>
      <p>Agrega los cursos que te interesen y aquí verás el total con tu descuento. No te compromete a nada.</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="#online" data-close-cart>💻 Cursos online</a>
        <a class="btn btn-navy" href="#presencial" data-close-cart>🏫 Cursos presenciales</a>
      </div>
    </div>`;
  }
  const pu = precioPor(n);
  const ahorro = (CONFIG.precios[0] - pu) * n;
  const avisos = avisoHorario(ls);
  return `
  <div class="sin-compromiso">
    <b>🤝 Sin ningún compromiso</b>
    <p>Esta pre-reserva no te obliga a inscribirte ni a pagar. Le llega a nuestro coordinador para saber qué cursos te interesan y contactarte. Si te decides, ahí formalizan la reserva.</p>
  </div>
  <ul class="lines">
    ${ls.map((l) => `
    <li class="line" style="--c:${l.curso.color}">
      <div class="line-top">
        <div>
          <span class="pill">${MODALIDADES[l.mod].emoji} ${MODALIDADES[l.mod].titulo}</span>
          <h3>${esc(l.curso.corto)}</h3>
          <p>${esc(l.curso.dias)} · ${esc(horaDe(l.curso, l.mod))}</p>
        </div>
        <div class="qty" role="group" aria-label="Cupos para ${esc(l.curso.corto)}">
          <button type="button" data-step="-1" data-k="${l.k}" aria-label="Quitar un cupo">−</button>
          <output>${l.cant}</output>
          <button type="button" data-step="1" data-k="${l.k}" aria-label="Agregar un cupo">+</button>
        </div>
      </div>
    </li>`).join('')}
  </ul>

  ${avisos.length ? `<div class="notice">${avisos.map((a) => `<p>⚠️ ${a}</p>`).join('')}</div>` : ''}

  <div class="summary">
    <div class="sum-row"><span>${plural(n, 'curso', 'cursos')} × ${bs(pu)}</span><b>${bs(n * pu)}</b></div>
    ${ahorro > 0 ? `<div class="sum-row sum-save"><span>Ahorras con la promo</span><b>${bs(ahorro)}</b></div>` : ''}
    <p class="sum-hint">${sugerencia(n)}${n < MAX_TRAMO ? ' También cuentan los cursos de sus amigos.' : ''}</p>
  </div>

  <div class="who">
    <p class="inicio-info">📅 Inicio: <b>${CONFIG.inicio.toLowerCase()}</b>${notaMartes() ? `<br><small>${esc(notaMartes())}</small>` : ''}</p>
    <label class="field">
      <span>Tu nombre (papá, mamá o tutor)</span>
      <input type="text" data-tutor value="${esc(estado.tutor)}" placeholder="Nombre y apellido" autocomplete="name" maxlength="60" required>
    </label>
    ${estado.hijos.map((h, i) => `
    <div class="hijo">
      <label class="field">
        <span>Nombre de tu hijo o hija${estado.hijos.length > 1 ? ` (${i + 1})` : ''}</span>
        <input type="text" data-hijo="${i}" value="${esc(h.n)}" placeholder="Nombre y apellido" autocomplete="off" maxlength="60" required>
      </label>
      <label class="field">
        <span>Edad</span>
        <select data-edad="${i}" required>
          <option value="">Elige</option>
          ${EDADES.map((e) => `<option ${String(h.e) === String(e) ? 'selected' : ''}>${e}</option>`).join('')}
        </select>
      </label>
      ${i > 0 ? `<button class="link-btn" type="button" data-quitar-hijo="${i}">Quitar</button>` : ''}
    </div>`).join('')}
    ${estado.hijos.length < 5 ? '<button class="link-btn" type="button" data-otro-hijo>+ Agregar otro niño o niña</button>' : ''}
    <div class="con-amigos">
      <label class="field">
        <span>¿Se inscribe con amigos? Escribe el nombre de la otra mamá o papá <i>(opcional)</i></span>
        <input type="text" data-amigos value="${esc(estado.amigos)}" placeholder="Nombre y apellido" autocomplete="off" maxlength="100">
      </label>
      <p>Si cada familia hace su pre-reserva, el coordinador suma los cursos y les confirma el precio de grupo.</p>
      ${botonInvitar('reserva')}
    </div>
    <p class="field-error" data-error hidden></p>
  </div>

  <details class="preview">
    <summary>👀 Ver el mensaje que se enviará</summary>
    <pre data-preview>${esc(mensaje())}</pre>
  </details>

  <button class="btn btn-wa btn-block btn-big" type="button" data-send>
    Enviar la pre-reserva <span aria-hidden="true">→</span>
  </button>
  <p class="fine">Se abrirá tu WhatsApp con el mensaje listo: solo presiona enviar. Nuestro coordinador te responde por el mismo chat.</p>
  <button class="link-btn" type="button" data-vaciar>🗑️ Vaciar pre-reserva</button>`;
}

/* ---------- pintar todo lo que depende de la pre-reserva ---------- */
function pintar() {
  const n = totalCupos();

  $$('[data-foot]').forEach((el) => {
    const k = el.dataset.foot;
    const cant = estado.items[k] || 0;
    el.innerHTML = cant
      ? `<div class="added"><span>En tu pre-reserva</span>
           <div class="qty"><button type="button" data-step="-1" data-k="${k}" aria-label="Quitar un cupo">−</button><output>${cant}</output><button type="button" data-step="1" data-k="${k}" aria-label="Agregar un cupo">+</button></div>
         </div>
         <button class="btn btn-wa btn-block" type="button" data-open-cart>Ver mi pre-reserva</button>`
      : `<div class="from"><b>${bs(CONFIG.precios[0])}</b><span>por curso</span><small>· ${bs(PRECIO_MIN)} c/u llevando ${MAX_TRAMO} o más</small></div>
         <button class="btn btn-primary btn-block" type="button" data-add="${k}">+ Agregar a mi pre-reserva</button>`;
    el.closest('.course').classList.toggle('is-added', cant > 0);
  });

  $$('[data-closing-cta]').forEach((el) => {
    const consulta = `<a class="btn btn-ghost" href="${waLink(textoConsulta())}" target="_blank" rel="noopener">💬 Tengo una consulta</a>`;
    el.innerHTML = n
      ? `<button class="btn btn-wa" type="button" data-open-cart>Revisar y enviar mi pre-reserva</button>${consulta}`
      : `<a class="btn btn-yellow" href="#${el.closest('[data-panel]').dataset.panel}" data-to-courses>↑ Elegir cursos</a>${consulta}`;
  });

  $$('[data-cart-count]').forEach((el) => { el.textContent = n; el.hidden = n === 0; });

  const bar = $('[data-cartbar]');
  bar.hidden = n === 0;
  document.body.classList.toggle('has-bar', n > 0);
  if (n > 0) {
    $('[data-bar-total]').textContent = `${plural(n, 'curso', 'cursos')} · ${bs(n * precioPor(n))}`;
    $('[data-bar-hint]').textContent = sugerencia(n);
  }

  $('[data-cart-body]').innerHTML = cuerpoReserva();
}

const actualizarVistaPrevia = () => { const p = $('[data-preview]'); if (p) p.textContent = mensaje(); };

/* ---------- contador de visitas (GoatCounter) ---------- */
// Las visitas se cuentan por pestaña (#online, #presencial...) y los clics importantes como eventos.
const colaConteo = [];
function contar(datos) {
  const gc = window.goatcounter;
  if (gc && gc.count) { try { gc.count(datos); } catch (_) { /* sin conteo */ } } else colaConteo.push(datos);
}
window.addEventListener('load', () => { colaConteo.splice(0).forEach(contar); });
const contarEvento = (nombre, titulo) => contar({ path: nombre, title: titulo || nombre, event: true });
let ultimaVista = '';
function contarVista(nombre) {
  if (nombre === ultimaVista) return;
  ultimaVista = nombre;
  contar({ path: `/vacaciones-steam/${nombre === 'inicio' ? '' : '#' + nombre}`, title: `Pestaña: ${nombre}` });
}

/* ---------- navegación por pestañas ---------- */
const PESTANAS = ['inicio', 'online', 'presencial', 'nosotros'];
const ALIAS = { elemental: 'nosotros', '': 'inicio' };
function mostrar(nombre, subir = true) {
  nombre = ALIAS[nombre] ?? nombre;
  if (!PESTANAS.includes(nombre)) nombre = 'inicio';
  $$('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== nombre; });
  $$('[data-tab]').forEach((t) => {
    const activa = t.dataset.tab === nombre;
    t.classList.toggle('is-active', activa);
    if (activa) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current');
  });
  $$('iframe[data-yt]').forEach((f) => { if (f.closest('[hidden]')) f.remove(); });
  if (subir) window.scrollTo(0, 0);
  contarVista(nombre);
}
const pestanaActual = () => location.hash.replace('#', '').split('?')[0];

/* ---------- eventos ---------- */
const dialogo = $('#cart');
let avisoTimer;
function toast(texto) {
  const t = $('[data-toast]');
  t.textContent = texto; t.hidden = false;
  clearTimeout(avisoTimer);
  avisoTimer = setTimeout(() => { t.hidden = true; }, 2600);
}

function errorReserva(texto, campo) {
  const e = $('[data-error]');
  e.textContent = texto; e.hidden = false;
  if (campo) {
    campo.classList.add('is-bad');
    campo.focus({ preventScroll: true });
    campo.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

document.addEventListener('click', (e) => {
  const el = e.target.closest('button, a');
  if (!el) return;
  if (el.dataset.clase) { contarEvento(`clase-informativa-${el.dataset.clase}`, 'Pidió enlace de la clase informativa'); return; }
  if (el.dataset.invitar) { contarEvento(`invitar-mama-${el.dataset.invitar}`, 'Invitó a otra mamá por WhatsApp'); return; }
  if (el.hasAttribute('data-grupo')) { contarEvento('grupo-clase-informativa', 'Abrió el grupo de WhatsApp de la clase informativa'); return; }
  if (el.dataset.zoom) { contarEvento(`entro-zoom-${el.dataset.zoom}`, 'Entró al Zoom de la clase informativa'); return; }
  if (el.dataset.irCurso) {
    // Cambia de pestaña y baja hasta la tarjeta del curso.
    history.pushState(null, '', `#${el.dataset.irCurso.split(':')[0]}`);
    mostrar(pestanaActual());
    $(`[data-course="${el.dataset.irCurso}"]`).scrollIntoView({ block: 'start' });
    return;
  }
  if (el.hasAttribute('data-ir-clase')) { $('.clase', el.closest('[data-panel]')).scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
  if (el.matches('a[href*="api.whatsapp.com"]')) contarEvento(el.hasAttribute('data-wa-flotante') ? 'clic-wa-flotante' : 'clic-consulta-whatsapp', el.hasAttribute('data-wa-flotante') ? 'Clic: botón flotante de WhatsApp' : 'Clic: consulta por WhatsApp');

  if (el.dataset.video) {
    contarEvento(`video-${el.dataset.video}`, 'Vio video de curso');
    const marco = document.createElement('div');
    marco.className = 'cover cover-live';
    marco.innerHTML = `<iframe data-yt src="https://www.youtube-nocookie.com/embed/${el.dataset.video}?autoplay=1&rel=0&modestbranding=1" title="Video del curso" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    el.replaceWith(marco);
    return;
  }
  if (el.dataset.slide) {
    const track = $('.carousel-track', el.closest('[data-carousel]'));
    track.scrollBy({ left: Number(el.dataset.slide) * track.clientWidth * 0.8, behavior: 'smooth' });
    return;
  }
  if (el.hasAttribute('data-to-courses')) {
    e.preventDefault();
    const destino = $('.courses', el.closest('[data-panel]'));
    if (destino) destino.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  if (el.dataset.add) {
    cambiar(el.dataset.add, 1);
    contarEvento(`agregar-${el.dataset.add}`, 'Agregó curso a la reserva');
    const n = totalCupos();
    toast(n === 1 ? '✅ Agregado a tu pre-reserva, sin compromiso' : `✅ Agregado · ahora cada curso te sale a ${bs(precioPor(n))}`);
    return;
  }
  if (el.dataset.step) { cambiar(el.dataset.k, Number(el.dataset.step)); return; }
  if (el.hasAttribute('data-open-cart')) { contarEvento('abrir-reserva', 'Abrió su reserva'); if (!dialogo.open) dialogo.showModal(); return; }
  if (el.hasAttribute('data-close-cart')) { dialogo.close(); return; }
  if (el.hasAttribute('data-otro-hijo')) {
    estado.hijos.push({ n: '', e: '' }); guardar(); pintar();
    $(`[data-hijo="${estado.hijos.length - 1}"]`).focus();
    return;
  }
  if (el.dataset.quitarHijo) { estado.hijos.splice(Number(el.dataset.quitarHijo), 1); guardar(); pintar(); return; }
  if (el.hasAttribute('data-vaciar')) {
    if (window.confirm('¿Deseas eliminar todos los cursos de tu pre-reserva?')) {
      estado.items = {}; guardar(); pintar();
    }
    return;
  }
  if (el.hasAttribute('data-send')) {
    $$('.is-bad', dialogo).forEach((x) => x.classList.remove('is-bad'));
    if (!estado.tutor.trim()) return errorReserva('Escribe tu nombre para que sepamos a quién responder.', $('[data-tutor]'));
    const sinNombre = estado.hijos.findIndex((h) => !h.n.trim());
    if (sinNombre >= 0) return errorReserva('Escribe el nombre de tu hijo o hija.', $(`[data-hijo="${sinNombre}"]`));
    const sinEdad = estado.hijos.findIndex((h) => !h.e);
    if (sinEdad >= 0) return errorReserva('Elige la edad de tu hijo o hija.', $(`[data-edad="${sinEdad}"]`));
    contarEvento('reserva-enviada', 'Envió pre-reserva por WhatsApp');
    window.open(waLink(mensaje()), '_blank', 'noopener');
  }
});

document.addEventListener('input', (e) => {
  const el = e.target;
  if (el.matches('[data-tutor]')) {
    estado.tutor = el.value;
  } else if (el.matches('[data-amigos]')) {
    estado.amigos = el.value;
  } else if (el.matches('[data-hijo]')) {
    estado.hijos[el.dataset.hijo].n = el.value;
  } else if (el.matches('[data-edad]')) {
    estado.hijos[el.dataset.edad].e = el.value;
  } else return;
  el.classList.remove('is-bad');
  const err = $('[data-error]'); if (err) err.hidden = true;
  guardar(); actualizarVistaPrevia();
});

dialogo.addEventListener('click', (e) => { if (e.target === dialogo) dialogo.close(); });
window.addEventListener('hashchange', () => { if (dialogo.open) dialogo.close(); mostrar(pestanaActual()); });

/* ---------- inicio ---------- */
$('[data-panel="online"]').innerHTML = panelModalidad('online');
$('[data-panel="presencial"]').innerHTML = panelModalidad('presencial');
$$('[data-clase-info]').forEach((el) => { el.innerHTML = claseHTML(); });
function avisoClase() {
  const el = $('[data-clase-aviso]');
  el.hidden = !clasesVigentes().length;
  if (!el.hidden) $('span', el).innerHTML = claseAbierta() ? '<b>La clase informativa es hoy.</b> Entra aquí' : `Clase informativa por Zoom: <b>${fechasClase()}</b>`;
}
avisoClase();
// Si alguien deja la página abierta, el botón de Zoom aparece (y se va) sin recargar.
const momentoClase = () => `${clasesVigentes().length}${claseAbierta() ? 'abierta' : ''}`;
let momento = momentoClase();
setInterval(() => {
  if (momentoClase() === momento) return;
  momento = momentoClase();
  $$('.clase').forEach((el) => { el.outerHTML = claseHTML(); });
  if (!clasesVigentes().length) $$('.chip-btn[data-ir-clase]').forEach((el) => el.remove());
  avisoClase();
}, 20000);
$$('[data-nuevos]').forEach((el) => { el.innerHTML = nuevosHTML(); });
$$('[data-prices]').forEach((el) => { el.innerHTML = preciosHTML(); });
$$('[data-amigos-promo]').forEach((el) => { el.innerHTML = amigosHTML(); });
$$('[data-wa-consulta]').forEach((el) => { el.href = waLink(textoConsulta()); });
if (origen && !sessionStorage.getItem('origen-contado')) {
  contarEvento(`origen-${origen.toLowerCase()}`, `Origen: ${origen}`);
  try { sessionStorage.setItem('origen-contado', '1'); } catch (e) {}
}
pintar();
mostrar(pestanaActual(), false);

/* ---------- contador público de visitas ---------- */
// Si el contador no responde (o está desactivado en GoatCounter) la franja queda oculta.
fetch('https://elemental-vacaciones.goatcounter.com/counter/TOTAL.json')
  .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
  .then((d) => {
    const n = Number(String(d.count || '').replace(/\D/g, ''));
    if (!n) return;
    $('[data-visitas-num]').textContent = n.toLocaleString('es-BO');
    $('[data-visitas]').hidden = false;
  })
  .catch(() => { /* sin contador visible */ });
