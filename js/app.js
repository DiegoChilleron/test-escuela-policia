(() => {
  "use strict";

  /* =========================================================
     Configuración
     ========================================================= */

  const CLAVE = "test-enp-v1";
  const CLAVE_SESION = "test-enp-sesion";
  const LETRAS = ["a", "b", "c", "d", "e", "f"];
  const SEG_POR_PREGUNTA = 30;   // ritmo de las pruebas oficiales: 100 preguntas en 50 minutos
  const PREGUNTAS_EXAMEN = 30;   // examen de Aplicaciones Informáticas I
  const OPCIONES_NUM = [10, 20, 30, 50];

  const temas = [...window.BANCO.temas].sort((x, y) => (x.numero ?? 0) - (y.numero ?? 0));
  const preguntasPorId = new Map();
  temas.forEach((t) => t.preguntas.forEach((p) => preguntasPorId.set(p.id, p)));
  // Orden del selector de asignaturas: [nombre corto, nombre de la asignatura en los datos].
  // Las que aún no tienen preguntas salen como «Pronto»; una asignatura con preguntas que no
  // esté aquí aparece al final con su nombre completo. Cada asignatura tiene sus unidades,
  // su simulacro, sus fallos y su historial.
  const PLAN = [
    ["CHS", "Comunicación y Habilidades Sociales I"],
    ["Deontología", "Deontología e Historia de la Policía Nacional I"],
    ["Investigación", "Métodos y Técnicas de Investigación I"],
    ["NADE", "Normativa Administrativa y Derecho de Extranjería I"],
    ["Científica", "Policía Científica"],
    ["Penal", "Práctica Penal y Procesal I"],
    ["Intervención", "Técnicas de Prevención e Intervención I"],
    ["Tiro", "Técnicas y Tácticas Policiales con Armas de Fuego I"],
    ["Informática", "Aplicaciones Informáticas I"],
    ["Policía y Sociedad", "Policía, Sociedad y Victimología I"]
  ];
  const asigDe = (t) => t.asignatura || "General";
  const conPreguntas = new Set(window.BANCO.temas.map(asigDe));
  const selector = [
    ...PLAN.map(([corto, nombre]) => ({ corto, nombre: conPreguntas.has(nombre) ? nombre : null })),
    ...[...conPreguntas].filter((n) => !PLAN.some(([, nombre]) => nombre === n)).map((nombre) => ({ corto: nombre, nombre }))
  ];
  const asignaturas = selector.filter((s) => s.nombre).map((s) => ({
    ...s,
    temas: temas.filter((t) => asigDe(t) === s.nombre)
  }));
  const asignaturaDePregunta = new Map();
  temas.forEach((t) => t.preguntas.forEach((p) => asignaturaDePregunta.set(p.id, asigDe(t))));

  /* =========================================================
     Persistencia
     ========================================================= */

  const guardado = cargar();

  function cargar() {
    const base = {
      stats: {},        // idPregunta -> { ok, ko, racha, ultima }
      fallos: [],       // ids pendientes de repasar
      historial: [],    // últimos exámenes
      excluidos: [],    // temas desmarcados (los nuevos entran marcados)
      asignatura: null, // asignatura elegida en el inicio
      ajustes: { num: PREGUNTAS_EXAMEN, tiempo: true, penalizar: true, barajarOpciones: true }
    };
    try {
      const d = JSON.parse(localStorage.getItem(CLAVE));
      if (!d) return base;
      const r = { ...base, ...d, ajustes: { ...base.ajustes, ...(d.ajustes || {}) } };
      if (!OPCIONES_NUM.includes(r.ajustes.num)) r.ajustes.num = PREGUNTAS_EXAMEN;
      delete r.seleccion;
      // El historial anterior a las asignaturas es todo de Informática, la primera que hubo
      r.historial.forEach((h) => { if (!h.asignatura) h.asignatura = "Aplicaciones Informáticas I"; });
      return r;
    } catch {
      return base;
    }
  }

  const asignaturaActual = () => asignaturas.find((a) => a.nombre === guardado.asignatura) || asignaturas[0];
  const preguntasDe = (a) => a.temas.flatMap((t) => t.preguntas);

  function persistir() {
    try { localStorage.setItem(CLAVE, JSON.stringify(guardado)); } catch { /* modo privado */ }
  }

  function registrarRespuesta(id, acierto) {
    const s = guardado.stats[id] || { ok: 0, ko: 0, racha: 0 };
    if (acierto) { s.ok++; s.racha++; } else { s.ko++; s.racha = 0; }
    s.ultima = Date.now();
    guardado.stats[id] = s;
    const i = guardado.fallos.indexOf(id);
    if (!acierto && i === -1) guardado.fallos.push(id);
    // Sale de "fallos" al acertarla 2 veces seguidas
    if (acierto && i !== -1 && s.racha >= 2) guardado.fallos.splice(i, 1);
  }

  /* =========================================================
     Utilidades
     ========================================================= */

  const $app = document.getElementById("app");

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));

  function barajar(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // No se barajan opciones que dependen de su posición ("Todas son correctas", "a) y b)"...)
  const DEPENDE_ORDEN = /^(ambas|todas|ninguna)\b|(todas|ninguna) (de )?las anteriores|anteriores son|[abc]\)\s*y\s*[abc]\)/i;

  function prepararPregunta(p, barajarOpc) {
    let orden = p.opciones.map((_, i) => i);
    if (barajarOpc && !p.opciones.some((o) => DEPENDE_ORDEN.test(o))) orden = barajar(orden);
    return { p, orden, respuesta: null, corregida: false, dudosa: false };
  }

  const fmtTiempo = (s) => {
    s = Math.max(0, Math.round(s));
    const m = Math.floor(s / 60);
    return `${m}:${String(s % 60).padStart(2, "0")}`;
  };
  const fmtMin = (s) => `${Math.round(s / 60)}\u00a0min`;
  const fmtNota = (n) => n.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const fmtNotaCorta = (n) => n.toLocaleString("es-ES", { maximumFractionDigits: 1 });
  const fmtFecha = (t) => new Date(t).toLocaleString("es-ES", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;

  const vibrar = (patron) => { try { navigator.vibrate && navigator.vibrate(patron); } catch { /* no soportado */ } };

  function dominio(preguntas) {
    let vistas = 0, dominadas = 0;
    preguntas.forEach((p) => {
      const s = guardado.stats[p.id];
      if (s) { vistas++; if (s.racha >= 2 || (s.ok > 0 && s.ko === 0)) dominadas++; }
    });
    return { vistas, dominadas, total: preguntas.length, pct: preguntas.length ? Math.round((dominadas / preguntas.length) * 100) : 0 };
  }

  function anillo(fraccion, clase = "") {
    const r = 26, c = 2 * Math.PI * r;
    const f = Math.min(1, Math.max(0, fraccion));
    return `<svg class="anillo ${clase}" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="${r}" class="anillo-fondo"/>
      <circle cx="32" cy="32" r="${r}" class="anillo-valor" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${(c * (1 - f)).toFixed(2)}" style="--c:${c.toFixed(2)}"/>
    </svg>`;
  }

  const ICONO = {
    cerrar: '<path d="M6 6l12 12M18 6L6 18"/>',
    izq: '<path d="M15 5l-7 7 7 7"/>',
    der: '<path d="M9 5l7 7-7 7"/>',
    mapa: '<rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/>',
    bandera: '<path d="M6 21V4M6 4h10l-2 4 2 4H6"/>',
    reloj: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/>',
    libro: '<path d="M4 5a2 2 0 012-2h13v16H6a2 2 0 00-2 2V5z"/><path d="M4 19a2 2 0 012-2h13"/>',
    diana: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
    repetir: '<path d="M4 12a8 8 0 0114-5.3L20 9M20 4v5h-5M20 12a8 8 0 01-14 5.3L4 15M4 20v-5h5"/>',
    flecha: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    ajustes: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
    casa: '<path d="M4 11l8-7 8 7v9a1 1 0 01-1 1h-4v-6H9v6H5a1 1 0 01-1-1v-9z"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    play: '<path d="M8 5v14l11-7z"/>'
  };
  const icono = (n, clase = "") => `<svg class="ico ${clase}" viewBox="0 0 24 24" aria-hidden="true">${ICONO[n]}</svg>`;

  /* =========================================================
     Hoja inferior (sustituye a los diálogos nativos)
     ========================================================= */

  const $hoja = document.getElementById("hoja");
  const $hojaContenido = document.getElementById("hoja-contenido");
  let cerrarHojaActual = null;

  function hoja({ titulo, texto, html = "", botones = [] }) {
    if (cerrarHojaActual) cerrarHojaActual(null);
    $hojaContenido.innerHTML = `
      ${titulo ? `<h2 id="hoja-titulo">${esc(titulo)}</h2>` : ""}
      ${texto ? `<p class="hoja-texto">${esc(texto)}</p>` : ""}
      ${html}
      ${botones.length ? `<div class="hoja-botones">${botones.map((b) =>
        `<button type="button" class="btn ${b.clase || ""}" data-valor="${esc(b.valor)}">${esc(b.texto)}</button>`).join("")}</div>` : ""}
    `;
    $hoja.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => $hoja.classList.add("abierta")));
    $hoja.querySelector(".hoja-caja").focus({ preventScroll: true });

    return new Promise((res) => {
      const cerrar = (v) => {
        cerrarHojaActual = null;
        $hoja.classList.remove("abierta");
        document.removeEventListener("keydown", tecla, true);
        $hoja.onclick = null;
        setTimeout(() => { if (!cerrarHojaActual) $hoja.hidden = true; }, 220);
        res(v);
      };
      const tecla = (e) => { if (e.key === "Escape") { e.stopPropagation(); cerrar(null); } };
      $hoja.onclick = (e) => {
        if (e.target === $hoja) return cerrar(null);
        const ir = e.target.closest("[data-ir]");
        if (ir) return cerrar({ ir: Number(ir.dataset.ir) });
        const b = e.target.closest("[data-valor]");
        if (b) cerrar(b.dataset.valor);
      };
      document.addEventListener("keydown", tecla, true);
      cerrarHojaActual = cerrar;
    });
  }

  // Lista de asignaturas para la hoja del inicio: las que aún no tienen preguntas, como «Pronto»
  function listaAsignaturas(A) {
    return `<div class="lista-asig">${selector.map((s) => {
      if (!s.nombre) return `<div class="opcion-asig pronto"><strong>${esc(s.corto)}</strong><small>Pronto</small></div>`;
      const a = asignaturas.find((x) => x.nombre === s.nombre), activa = a === A, n = preguntasDe(a).length;
      const etiqueta = a.corto !== a.nombre ? `${a.corto}: ${a.nombre}, ${n} preguntas` : `${a.nombre}, ${n} preguntas`;
      return `<button type="button" class="opcion-asig${activa ? " activa" : ""}" data-valor="${esc(a.nombre)}" aria-label="${esc(etiqueta)}"${activa ? ' aria-current="true"' : ""}>
        <strong>${esc(a.corto)}</strong><small>${n} preguntas</small>
        ${activa ? `<span class="opcion-asig-check">${icono("check")}</span>` : ""}
      </button>`;
    }).join("")}</div>`;
  }

  const confirmar = (titulo, texto, aceptar, clase = "") =>
    hoja({ titulo, texto, botones: [{ valor: "no", texto: "Cancelar", clase: "btn-sec" }, { valor: "si", texto: aceptar, clase }] })
      .then((v) => v === "si");

  /* =========================================================
     Sesión (test en curso), guardada para poder retomarla
     ========================================================= */

  let sesion = null;
  let reloj = null;
  let ultimoIndice = -1;

  function pararReloj() { if (reloj) { clearInterval(reloj); reloj = null; } }

  function guardarSesion() {
    try {
      if (!sesion || sesion.terminado) { localStorage.removeItem(CLAVE_SESION); return; }
      localStorage.setItem(CLAVE_SESION, JSON.stringify({
        ...sesion,
        items: sesion.items.map((x) => ({ id: x.p.id, orden: x.orden, respuesta: x.respuesta, corregida: x.corregida, dudosa: x.dudosa }))
      }));
    } catch { /* sin espacio */ }
  }

  function sesionGuardada() {
    try {
      const d = JSON.parse(localStorage.getItem(CLAVE_SESION));
      if (!d || d.terminado) return null;
      const items = d.items.map((x) => {
        const p = preguntasPorId.get(x.id);
        if (!p) return null;
        const orden = x.orden.length === p.opciones.length ? x.orden : p.opciones.map((_, i) => i);
        return { ...x, p, orden };
      }).filter(Boolean);
      if (!items.length) return null;
      return { ...d, items, actual: Math.min(d.actual, items.length - 1) };
    } catch {
      return null;
    }
  }

  const restante = () => sesion.limite - (Date.now() - sesion.inicio) / 1000;

  function arrancarReloj() {
    pararReloj();
    if (!sesion.limite) return;
    const tick = () => {
      if (!sesion || sesion.terminado) return pararReloj();
      const r = restante();
      const $t = document.getElementById("reloj");
      if ($t) {
        $t.querySelector("span").textContent = fmtTiempo(r);
        $t.classList.toggle("urgente", r <= 60);
      }
      if (r <= 0) { pararReloj(); entregar(true); }
    };
    reloj = setInterval(tick, 500);
  }

  /* =========================================================
     Vista: inicio
     ========================================================= */

  function vistaInicio() {
    pararReloj();
    sesion = null;
    ultimoIndice = -1;
    document.body.dataset.vista = "inicio";

    const aj = guardado.ajustes;
    const A = asignaturaActual();
    const temasA = A.temas;
    const totalA = preguntasDe(A).length;
    const sel = temasA.filter((t) => !guardado.excluidos.includes(t.id));
    const totalSel = sel.reduce((n, t) => n + t.preguntas.length, 0);
    const fallosValidos = guardado.fallos.filter((id) => asignaturaDePregunta.get(id) === A.nombre);
    const global = dominio(preguntasDe(A));
    const historialA = guardado.historial.filter((h) => h.asignatura === A.nombre);
    const ultima = historialA[0];
    const pendiente = sesionGuardada();
    const nExamen = Math.min(aj.num, totalSel);
    const nSimulacro = Math.min(PREGUNTAS_EXAMEN, totalA);
    const variasAsignaturas = asignaturas.length > 1;
    const corto = (nombre) => (asignaturas.find((a) => a.nombre === nombre) || {}).corto;

    $app.innerHTML = `
      <header class="portada">
        <div class="portada-fila">
          <span class="marca"><img src="img/icono.svg" alt="" width="28" height="28">Test ENP</span>
          <span class="etiqueta-no-oficial">No oficial</span>
        </div>
        ${variasAsignaturas ? `
        <button type="button" class="cambiar-asignatura" aria-haspopup="dialog">
          <span class="cambiar-asignatura-texto">
            <small>Asignatura</small>
            <strong>${esc(A.nombre)}</strong>
          </span>
          <span class="cambiar-asignatura-boton">Cambiar${icono("der")}</span>
        </button>` : `<p class="portada-asignatura">${esc(A.nombre)}</p>`}
        <h1>Prepara tu examen</h1>

        <div class="resumen">
          <div class="resumen-anillo">
            ${anillo(global.pct / 100)}
            <span class="resumen-pct">${global.pct}<small>%</small></span>
          </div>
          <dl class="resumen-datos">
            <div><dt>Dominadas</dt><dd>${global.dominadas}<small>/${global.total}</small></dd></div>
            <div><dt>Vistas</dt><dd>${global.vistas}</dd></div>
            <div><dt>Última nota</dt><dd>${ultima ? fmtNotaCorta(ultima.nota) : "—"}</dd></div>
          </dl>
        </div>
      </header>

      <main class="inicio">
        ${pendiente ? `
        <button class="continuar entra" data-accion="continuar">
          <span class="continuar-ico">${icono("play")}</span>
          <span class="continuar-texto">
            <b>Continuar ${esc(pendiente.nombre.toLowerCase())}</b>
            <small>${variasAsignaturas && corto(pendiente.asignatura) ? `${esc(corto(pendiente.asignatura))} · ` : ""}Pregunta ${pendiente.actual + 1} de ${pendiente.items.length}${pendiente.limite ? " · el tiempo sigue corriendo" : ""}</small>
          </span>
          ${icono("der", "continuar-flecha")}
        </button>` : ""}

        <button class="cta entra" data-accion="simulacro" ${totalA ? "" : "disabled"}>
          <span class="cta-eyebrow">${icono("diana")} Simulacro de examen</span>
          <span class="cta-titulo">${nSimulacro} preguntas<br>en ${fmtMin(nSimulacro * SEG_POR_PREGUNTA)}</span>
          <span class="cta-pie"><span>Todas las unidades, cada fallo resta ½</span><span class="cta-flecha">${icono("flecha")}</span></span>
        </button>

        <div class="modos entra">
          <button class="modo" data-accion="practicar" ${totalSel ? "" : "disabled"}>
            <span class="modo-ico">${icono("libro")}</span>
            <b>Practicar</b>
            <small>Corrección al momento</small>
          </button>
          <button class="modo" data-accion="examen" ${totalSel ? "" : "disabled"}>
            <span class="modo-ico">${icono("reloj")}</span>
            <b>Examen</b>
            <small>${nExamen}\u00a0preguntas${aj.tiempo ? ` · ${fmtMin(nExamen * SEG_POR_PREGUNTA)}` : ""}</small>
          </button>
          <button class="modo modo-fallos" data-accion="fallos" ${fallosValidos.length ? "" : "disabled"}>
            <span class="modo-ico">${icono("repetir")}</span>
            <b>Fallos</b>
            <small>${fallosValidos.length ? "Por repasar" : "Ninguno"}</small>
            ${fallosValidos.length ? `<span class="insignia">${fallosValidos.length}</span>` : ""}
          </button>
        </div>

        <section class="seccion entra">
          <div class="seccion-cab">
            <h2>Unidades</h2>
            <span class="seccion-meta">${sel.length}/${temasA.length} activas · ${totalSel} preguntas</span>
          </div>
          <ul class="unidades">
            ${temasA.map((t) => {
              const d = dominio(t.preguntas);
              const on = !guardado.excluidos.includes(t.id);
              return `
              <li>
                <label class="unidad ${on ? "" : "apagada"}">
                  <span class="unidad-info">
                    <span class="unidad-titulo">${esc(t.titulo)}</span>
                    <span class="unidad-meta">${t.preguntas.length} preguntas · ${d.vistas} vistas · ${d.pct}% dominado</span>
                    <span class="barra"><span style="width:${d.pct}%"></span></span>
                  </span>
                  <input type="checkbox" class="interruptor" data-tema="${esc(t.id)}" ${on ? "checked" : ""} aria-label="Incluir ${esc(t.titulo)}">
                </label>
              </li>`;
            }).join("")}
          </ul>
          <p class="seccion-nota">Las unidades activas se usan en Practicar y Examen. El simulacro usa siempre todas.</p>
        </section>

        <details class="seccion ajustes entra">
          <summary>
            <span class="ajustes-ico">${icono("ajustes")}</span>
            <span class="ajustes-resumen"><b>Ajustes del examen</b><small>${aj.num} preguntas · ${aj.tiempo ? "con tiempo" : "sin tiempo"} · ${aj.penalizar ? "penaliza" : "no penaliza"}</small></span>
            ${icono("der", "ajustes-flecha")}
          </summary>
          <div class="ajustes-cuerpo">
            <div class="ajuste">
              <span>Número de preguntas</span>
              <div class="segmento" role="radiogroup" aria-label="Número de preguntas">
                ${OPCIONES_NUM.map((n) => `<label><input type="radio" name="num" value="${n}" data-ajuste="num" ${aj.num === n ? "checked" : ""}><span>${n}</span></label>`).join("")}
              </div>
            </div>
            <label class="ajuste ajuste-fila"><span>Tiempo límite<small>30 segundos por pregunta</small></span><input type="checkbox" class="interruptor" data-ajuste="tiempo" ${aj.tiempo ? "checked" : ""}></label>
            <label class="ajuste ajuste-fila"><span>Penalizar errores<small>Cada fallo resta medio acierto</small></span><input type="checkbox" class="interruptor" data-ajuste="penalizar" ${aj.penalizar ? "checked" : ""}></label>
            <label class="ajuste ajuste-fila"><span>Barajar opciones<small>Evita memorizar la letra</small></span><input type="checkbox" class="interruptor" data-ajuste="barajarOpciones" ${aj.barajarOpciones ? "checked" : ""}></label>
          </div>
        </details>

        ${historialA.length ? `
        <section class="seccion entra">
          <div class="seccion-cab"><h2>Últimos exámenes</h2></div>
          <ul class="historial">
            ${historialA.slice(0, 8).map((h) => `
              <li>
                <span class="historial-info"><b>${esc(h.modo)}</b><small>${fmtFecha(h.fecha)} · ${h.aciertos} bien · ${h.errores} mal · ${h.blancos} en blanco</small></span>
                <span class="pildora ${h.nota >= 5 ? "ok" : "ko"}">${fmtNotaCorta(h.nota)}</span>
              </li>`).join("")}
          </ul>
        </section>` : ""}

        <footer class="pie">
          ${Object.keys(guardado.stats).length ? `<button class="btn-texto" data-accion="borrar">Borrar mi progreso</button>` : ""}
          <p>Herramienta de estudio no oficial. Tu progreso se guarda solo en este dispositivo.</p>
        </footer>
      </main>
    `;

    const repintar = () => {
      const abierto = $app.querySelector(".ajustes")?.open;
      const y = window.scrollY;
      vistaInicio();
      $app.querySelectorAll(".entra").forEach((el) => el.classList.remove("entra"));
      if (abierto) $app.querySelector(".ajustes").open = true;
      window.scrollTo(0, y);
    };
    $app.querySelector(".cambiar-asignatura")?.addEventListener("click", async () => {
      const abierta = hoja({ titulo: "Asignatura", html: listaAsignaturas(A) });
      // Si la elegida queda abajo, se muestra centrada al abrir
      const caja = $hoja.querySelector(".hoja-caja"), act = caja.querySelector(".opcion-asig.activa");
      if (act) caja.scrollTop = act.getBoundingClientRect().top - caja.getBoundingClientRect().top - (caja.clientHeight - act.offsetHeight) / 2;
      const v = await abierta;
      if (v && v !== A.nombre && asignaturas.some((a) => a.nombre === v)) {
        guardado.asignatura = v;
        persistir();
        vistaInicio();
        window.scrollTo(0, 0);
      }
      $app.querySelector(".cambiar-asignatura")?.focus({ preventScroll: true });
    });
    $app.querySelectorAll("[data-tema]").forEach((cb) => cb.addEventListener("change", () => {
      guardado.excluidos = [...$app.querySelectorAll("[data-tema]:not(:checked)")].map((x) => x.dataset.tema);
      persistir();
      repintar();
    }));
    $app.querySelectorAll("[data-ajuste]").forEach((el) => el.addEventListener("change", () => {
      const k = el.dataset.ajuste;
      guardado.ajustes[k] = el.type === "checkbox" ? el.checked : Number(el.value);
      persistir();
      repintar();
    }));
  }

  /* =========================================================
     Arranque de tests
     ========================================================= */

  const preguntasSeleccionadas = () =>
    asignaturaActual().temas.filter((t) => !guardado.excluidos.includes(t.id)).flatMap((t) => t.preguntas);

  // Prioriza preguntas nunca vistas o falladas para repartir el estudio
  function elegir(pool, n) {
    const peso = (p) => {
      const s = guardado.stats[p.id];
      if (!s) return 3;
      if (s.racha === 0) return 4;
      if (s.racha === 1) return 2;
      return 1;
    };
    return pool
      .map((p) => ({ p, k: Math.random() ** (1 / peso(p)) }))
      .sort((a, b) => b.k - a.k)
      .slice(0, n)
      .map((x) => x.p);
  }

  async function iniciar(modo) {
    if (sesionGuardada() && !(await confirmar("Tienes un test sin terminar", "Si empiezas otro, se descartará el que tenías a medias.", "Empezar nuevo"))) return;

    const aj = guardado.ajustes;
    const A = asignaturaActual();
    let pool, n, limite = null, penalizar = aj.penalizar, nombre;

    if (modo === "practicar") {
      pool = preguntasSeleccionadas(); n = pool.length; nombre = "Práctica";
    } else if (modo === "examen") {
      pool = preguntasSeleccionadas(); n = Math.min(aj.num, pool.length); nombre = "Examen";
      if (aj.tiempo) limite = n * SEG_POR_PREGUNTA;
    } else if (modo === "simulacro") {
      pool = preguntasDe(A); n = Math.min(PREGUNTAS_EXAMEN, pool.length); nombre = "Simulacro";
      limite = n * SEG_POR_PREGUNTA; penalizar = true;
    } else if (modo === "fallos") {
      pool = guardado.fallos.filter((id) => asignaturaDePregunta.get(id) === A.nombre).map((id) => preguntasPorId.get(id)); n = pool.length; nombre = "Repaso de fallos";
    }
    if (!pool || !pool.length) return;

    const elegidas = modo === "practicar" || modo === "fallos" ? barajar(pool).slice(0, n) : elegir(pool, n);
    sesion = {
      modo, nombre, penalizar,
      asignatura: A.nombre,
      practica: modo === "practicar" || modo === "fallos",
      items: elegidas.map((p) => prepararPregunta(p, aj.barajarOpciones)),
      actual: 0,
      inicio: Date.now(),
      limite,
      terminado: false
    };
    guardarSesion();
    arrancarReloj();
    vistaPregunta();
  }

  function continuar() {
    const s = sesionGuardada();
    if (!s) return vistaInicio();
    sesion = s;
    if (s.asignatura && asignaturas.some((a) => a.nombre === s.asignatura)) { guardado.asignatura = s.asignatura; persistir(); }
    if (sesion.limite && restante() <= 0) return entregar(true);
    arrancarReloj();
    vistaPregunta();
  }

  /* =========================================================
     Vista: pregunta
     ========================================================= */

  function vistaPregunta() {
    const s = sesion;
    const it = s.items[s.actual];
    const p = it.p;
    const tema = temas.find((t) => t.id === p.tema);
    const respondidas = s.items.filter((x) => x.respuesta !== null).length;
    const corregidas = s.items.filter((x) => x.corregida).length;
    const aciertos = s.items.filter((x) => x.corregida && x.respuesta === x.p.correcta).length;
    const ultima = s.actual + 1 === s.items.length;
    const mostrarSol = s.practica && it.corregida;
    const acierto = it.respuesta === p.correcta;
    const nueva = ultimoIndice !== s.actual;
    const dir = s.actual >= ultimoIndice ? "der" : "izq";
    ultimoIndice = s.actual;
    document.body.dataset.vista = "test";

    const progreso = ((s.practica ? corregidas : respondidas) / s.items.length) * 100;

    const opciones = it.orden.map((idx, pos) => {
      let estado = "";
      if (mostrarSol) {
        if (idx === p.correcta) estado = "correcta";
        else if (idx === it.respuesta) estado = "incorrecta";
        else estado = "atenuada";
      } else if (idx === it.respuesta) estado = "marcada";
      const marca = estado === "correcta" ? icono("check") : estado === "incorrecta" ? icono("cerrar") : LETRAS[pos];
      return `
        <button class="opcion ${estado}" data-opcion="${idx}" ${mostrarSol ? "disabled" : ""} aria-pressed="${idx === it.respuesta}">
          <span class="letra">${marca}</span>
          <span class="opcion-texto">${esc(p.opciones[idx])}</span>
        </button>`;
    }).join("");

    let accion;
    if (s.practica) {
      accion = mostrarSol
        ? `<button class="btn btn-grande ${acierto ? "btn-ok" : "btn-ko"}" data-accion="siguiente">${ultima ? "Ver resultado" : "Continuar"}${icono("flecha")}</button>`
        : `<span class="barra-pista">Toca una respuesta</span><button class="btn btn-sec" data-accion="saltar">${ultima ? "Terminar" : "Saltar"}</button>`;
    } else {
      accion = `
        <button class="btn btn-sec btn-icono" data-accion="anterior" ${s.actual === 0 ? "disabled" : ""} aria-label="Pregunta anterior">${icono("izq")}</button>
        <button class="btn btn-sec btn-mapa" data-accion="mapa" aria-label="Ver todas las preguntas">${icono("mapa")}<span>${respondidas}/${s.items.length}</span></button>
        ${ultima
          ? `<button class="btn btn-grande" data-accion="entregar">Entregar</button>`
          : `<button class="btn btn-grande" data-accion="siguiente">Siguiente${icono("der")}</button>`}`;
    }

    $app.innerHTML = `
      <header class="test-cab">
        <button class="btn-redondo" data-accion="salir" aria-label="Salir del test">${icono("cerrar")}</button>
        <div class="test-progreso">
          <div class="test-progreso-info">
            <span class="test-contador"><b>${s.actual + 1}</b> de ${s.items.length}</span>
            ${s.practica ? `<span class="test-aciertos">${icono("check")}${aciertos}/${corregidas}</span>` : `<span class="test-modo">${esc(s.nombre)}</span>`}
          </div>
          <div class="barra barra-fina"><span style="width:${progreso}%"></span></div>
        </div>
        ${s.limite
          ? `<span class="reloj ${restante() <= 60 ? "urgente" : ""}" id="reloj" role="timer" aria-label="Tiempo restante">${icono("reloj")}<span>${fmtTiempo(restante())}</span></span>`
          : ""}
      </header>

      <main class="test" id="test-cuerpo">
        <article class="pregunta ${nueva ? `entra-${dir}` : ""}">
          <div class="pregunta-meta">
            <span class="pregunta-tema">${esc(tema ? tema.titulo : "")}</span>
            ${!s.practica ? `<button class="chip-dudosa ${it.dudosa ? "activa" : ""}" data-accion="dudosa" aria-pressed="${it.dudosa}">${icono("bandera")}${it.dudosa ? "Dudosa" : "Marcar duda"}</button>` : ""}
          </div>
          <h1 class="pregunta-texto">${esc(p.pregunta)}</h1>
          <div class="opciones" role="group" aria-label="Opciones de respuesta">${opciones}</div>

          ${mostrarSol ? `
            <div class="solucion ${acierto ? "ok" : "ko"}" id="solucion" role="status">
              <p class="solucion-titulo">${acierto ? "¡Correcto!" : `Incorrecto · era la ${LETRAS[it.orden.indexOf(p.correcta)]})`}</p>
              ${p.explicacion ? `<p>${esc(p.explicacion)}</p>` : ""}
              ${p.fuente ? `<p class="fuente">${esc(p.fuente)}</p>` : ""}
            </div>` : ""}

          ${!s.practica ? `<p class="ayuda">${it.respuesta !== null ? "Toca de nuevo tu respuesta para dejarla en blanco: en blanco no resta." : "Desliza para cambiar de pregunta."}</p>` : ""}
        </article>
      </main>

      <nav class="barra-accion ${mostrarSol ? (acierto ? "es-ok" : "es-ko") : ""}" aria-label="Acciones">
        ${accion}
      </nav>
    `;

    $app.querySelectorAll("[data-opcion]").forEach((b) => b.addEventListener("click", () => elegirOpcion(Number(b.dataset.opcion))));
    if (nueva) window.scrollTo(0, 0);
    if (mostrarSol) {
      requestAnimationFrame(() => {
        const $sol = document.getElementById("solucion");
        if (!$sol) return;
        const r = $sol.getBoundingClientRect();
        const tope = window.innerHeight - (document.querySelector(".barra-accion")?.offsetHeight || 0) - 12;
        // Que asome el inicio de la explicación sin esconder el enunciado
        const falta = r.top + 130 - tope;
        if (falta > 0) window.scrollBy({ top: falta, behavior: "smooth" });
      });
    }
  }

  function elegirOpcion(idx) {
    const it = sesion.items[sesion.actual];
    if (sesion.practica) {
      if (it.corregida) return;
      it.respuesta = idx;
      it.corregida = true;
      const ok = idx === it.p.correcta;
      registrarRespuesta(it.p.id, ok);
      persistir();
      vibrar(ok ? 12 : [30, 40, 30]);
    } else {
      it.respuesta = it.respuesta === idx ? null : idx;
      vibrar(8);
    }
    guardarSesion();
    vistaPregunta();
  }

  function ir(i) {
    if (i < 0 || i >= sesion.items.length || i === sesion.actual) return;
    sesion.actual = i;
    guardarSesion();
    vistaPregunta();
  }

  function siguiente() {
    if (sesion.actual + 1 < sesion.items.length) ir(sesion.actual + 1);
    else if (sesion.practica) entregar(true);
    else entregar();
  }

  async function abrirMapa() {
    const s = sesion;
    const blancos = s.items.filter((x) => x.respuesta === null).length;
    const dudosas = s.items.filter((x) => x.dudosa).length;
    const v = await hoja({
      titulo: "Tus respuestas",
      html: `
        <div class="leyenda">
          <span><i class="punto hecha"></i>Respondida</span>
          <span><i class="punto"></i>En blanco · ${blancos}</span>
          <span><i class="punto dudosa"></i>Dudosa · ${dudosas}</span>
        </div>
        <div class="mapa-grid">
          ${s.items.map((x, i) => `<button class="mapa-n ${x.respuesta !== null ? "hecha" : ""} ${x.dudosa ? "dudosa" : ""} ${i === s.actual ? "actual" : ""}" data-ir="${i}" aria-label="Pregunta ${i + 1}">${i + 1}</button>`).join("")}
        </div>`,
      botones: [{ valor: "entregar", texto: "Entregar examen", clase: "btn-grande" }]
    });
    if (!v) return;
    if (v.ir !== undefined) ir(v.ir);
    else if (v === "entregar") entregar();
  }

  async function entregar(sinPreguntar = false) {
    if (!sesion || sesion.terminado) return;
    if (!sinPreguntar && !sesion.practica) {
      const blancos = sesion.items.filter((x) => x.respuesta === null).length;
      const dudosas = sesion.items.filter((x) => x.dudosa).length;
      const partes = [];
      if (blancos) partes.push(plural(blancos, "pregunta en blanco", "preguntas en blanco"));
      if (dudosas) partes.push(plural(dudosas, "marcada como dudosa", "marcadas como dudosas"));
      const ok = await confirmar("¿Entregar el examen?",
        partes.length ? `Tienes ${partes.join(" y ")}.` : "Has respondido todas las preguntas.", "Entregar");
      if (!ok || !sesion || sesion.terminado) return;
    }
    pararReloj();
    sesion.terminado = true;
    sesion.fin = Date.now();

    if (!sesion.practica) {
      sesion.items.forEach((x) => {
        if (x.respuesta !== null) registrarRespuesta(x.p.id, x.respuesta === x.p.correcta);
        x.corregida = true;
      });
    }
    const r = calcular(sesion);
    if (!sesion.practica) {
      guardado.historial.unshift({
        fecha: sesion.fin, modo: sesion.nombre, nota: r.nota, asignatura: sesion.asignatura || asignaturaActual().nombre,
        aciertos: r.aciertos, errores: r.errores, blancos: r.blancos, total: r.total
      });
      guardado.historial = guardado.historial.slice(0, 50);
    }
    persistir();
    guardarSesion();
    if (cerrarHojaActual) cerrarHojaActual(null);
    vistaResultado(r.errores ? "falladas" : "todas");
  }

  // Nota oficial: [A − E/(n−1)] · 10 / P
  function calcular(s) {
    const items = s.practica ? s.items.filter((x) => x.corregida) : s.items;
    let aciertos = 0, errores = 0, blancos = 0, resta = 0;
    items.forEach((x) => {
      if (x.respuesta === null) blancos++;
      else if (x.respuesta === x.p.correcta) aciertos++;
      else { errores++; resta += 1 / (x.p.opciones.length - 1); }
    });
    const total = items.length;
    const netos = s.penalizar && !s.practica ? aciertos - resta : aciertos;
    const nota = total ? Math.max(0, (netos * 10) / total) : 0;
    return { aciertos, errores, blancos, total, netos, nota };
  }

  /* =========================================================
     Vista: resultado
     ========================================================= */

  function vistaResultado(filtro, primera = true) {
    const s = sesion;
    const r = calcular(s);
    document.body.dataset.vista = "resultado";
    const dur = (s.fin - s.inicio) / 1000;
    const base = (s.practica ? s.items.filter((x) => x.corregida) : s.items).map((x, i) => ({ ...x, n: i + 1 }));
    const esFallada = (x) => x.respuesta !== null && x.respuesta !== x.p.correcta;
    const cuenta = {
      todas: base.length,
      falladas: base.filter(esFallada).length,
      blanco: base.filter((x) => x.respuesta === null).length
    };
    const items = base.filter((x) => filtro === "todas" || (filtro === "falladas" && esFallada(x)) || (filtro === "blanco" && x.respuesta === null));
    const aprobado = r.nota >= 5;
    const mensaje = !r.total ? "No has respondido ninguna pregunta."
      : r.nota >= 9 ? "Excelente. Lo tienes dominado."
      : r.nota >= 7 ? "Muy bien. Repasa los fallos y a por el 9."
      : r.nota >= 5 ? "Aprobado. Revisa los fallos para asegurarlo."
      : "Toca repasar: lee las explicaciones de los fallos.";

    $app.innerHTML = `
      <header class="resultado-cab ${aprobado ? "aprobado" : "suspenso"} ${primera ? "con-animacion" : ""}">
        <div class="portada-fila">
          <span class="resultado-modo">${esc(s.nombre)}</span>
          <button class="btn-redondo btn-redondo-claro" data-accion="inicio" aria-label="Volver al inicio">${icono("cerrar")}</button>
        </div>
        <div class="nota">
          ${anillo(r.nota / 10, "anillo-grande")}
          <h1 class="nota-centro">
            <span class="nota-num">${fmtNota(r.nota)}</span>
            <span class="nota-txt">${aprobado ? "Aprobado" : "Suspenso"}</span>
          </h1>
        </div>
        <p class="nota-mensaje">${mensaje}</p>
        <dl class="cifras">
          <div><dt>Aciertos</dt><dd>${r.aciertos}</dd></div>
          <div><dt>Errores</dt><dd>${r.errores}</dd></div>
          <div><dt>En blanco</dt><dd>${r.blancos}</dd></div>
          <div><dt>Tiempo</dt><dd>${fmtTiempo(dur)}</dd></div>
        </dl>
        ${s.penalizar && !s.practica ? `<p class="formula">${r.aciertos} − ${r.errores}/2 = ${fmtNota(r.netos).replace("-", "−")} netos de ${r.total}</p>` : ""}
      </header>

      <main class="revision-lista">
        <div class="filtros" role="tablist" aria-label="Filtrar revisión">
          ${[["todas", "Todas"], ["falladas", "Falladas"], ["blanco", "En blanco"]].map(([k, t]) =>
            `<button class="chip ${filtro === k ? "activo" : ""}" data-filtro="${k}" role="tab" aria-selected="${filtro === k}" ${cuenta[k] || k === "todas" ? "" : "disabled"}>${t}<span>${cuenta[k]}</span></button>`).join("")}
        </div>
        ${items.length ? items.map((x) => {
          const estado = x.respuesta === null ? "blanco" : x.respuesta === x.p.correcta ? "ok" : "ko";
          return `
          <article class="revision ${estado}">
            <p class="revision-n"><span class="revision-estado">${estado === "ok" ? icono("check") : estado === "ko" ? icono("cerrar") : "–"}</span>Pregunta ${x.n}${x.dudosa ? ` <span class="revision-dudosa">${icono("bandera")}dudosa</span>` : ""}</p>
            <h2>${esc(x.p.pregunta)}</h2>
            <ol class="revision-ops">
              ${x.orden.map((idx, pos) => `
                <li class="${idx === x.p.correcta ? "correcta" : ""} ${idx === x.respuesta && idx !== x.p.correcta ? "incorrecta" : ""}">
                  <span class="letra">${LETRAS[pos]}</span><span>${esc(x.p.opciones[idx])}</span>
                </li>`).join("")}
            </ol>
            ${x.p.explicacion ? `<p class="revision-exp">${esc(x.p.explicacion)}</p>` : ""}
            ${x.p.fuente ? `<p class="fuente">${esc(x.p.fuente)}</p>` : ""}
          </article>`;
        }).join("") : `<p class="vacio">No hay preguntas en este filtro.</p>`}
      </main>

      <nav class="barra-accion" aria-label="Acciones">
        <button class="btn btn-sec btn-icono" data-accion="inicio" aria-label="Inicio">${icono("casa")}</button>
        ${guardado.fallos.length && s.modo !== "fallos"
          ? `<button class="btn btn-sec btn-grande" data-accion="fallos">Repasar fallos</button>` : ""}
        <button class="btn ${guardado.fallos.length && s.modo !== "fallos" ? "btn-otro" : "btn-grande"}" data-accion="repetir">${icono("repetir")}Hacer otro</button>
      </nav>
    `;
    $app.querySelectorAll("[data-filtro]").forEach((b) => b.addEventListener("click", () => {
      const y = window.scrollY;
      vistaResultado(b.dataset.filtro, false);
      const $f = $app.querySelector(".filtros");
      window.scrollTo(0, Math.min(y, $f.offsetTop));
    }));
    if (primera) window.scrollTo(0, 0);
  }

  /* =========================================================
     Acciones globales
     ========================================================= */

  async function salir() {
    if (sesion && !sesion.terminado) {
      if (sesion.practica) {
        const corregidas = sesion.items.some((x) => x.corregida);
        const v = await hoja({
          titulo: "¿Salir de la práctica?",
          texto: "Lo que ya has respondido queda guardado en tu progreso.",
          botones: [
            ...(corregidas ? [{ valor: "resultado", texto: "Terminar y ver resultado", clase: "btn-sec" }] : []),
            { valor: "pausa", texto: "Pausar y salir", clase: "btn-sec" },
            { valor: "seguir", texto: "Seguir practicando" }
          ]
        });
        if (v === "resultado") return entregar(true);
        if (v !== "pausa") return;
      } else {
        const v = await hoja({
          titulo: "¿Salir del examen?",
          texto: sesion.limite ? "Podrás continuarlo desde el inicio, pero el tiempo sigue corriendo." : "Podrás continuarlo desde el inicio.",
          botones: [
            { valor: "descartar", texto: "Descartar examen", clase: "btn-sec btn-peligro" },
            { valor: "pausa", texto: "Salir y continuar luego", clase: "btn-sec" },
            { valor: "seguir", texto: "Seguir con el examen" }
          ]
        });
        if (v === "descartar") { sesion.terminado = true; guardarSesion(); }
        else if (v !== "pausa") return;
      }
    }
    vistaInicio();
    window.scrollTo(0, 0);
  }

  document.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-accion]");
    if (!b || b.disabled || b.closest("#hoja")) return;
    const a = b.dataset.accion;
    switch (a) {
      case "inicio":
        if (sesion && !sesion.terminado) return salir();
        vistaInicio();
        return window.scrollTo(0, 0);
      case "salir": return salir();
      case "continuar": return continuar();
      case "practicar": case "examen": case "simulacro": case "fallos": return iniciar(a);
      case "repetir": return iniciar(sesion.modo);
      case "siguiente": case "saltar": return siguiente();
      case "anterior": return ir(sesion.actual - 1);
      case "mapa": return abrirMapa();
      case "entregar": return entregar();
      case "dudosa": {
        const it = sesion.items[sesion.actual];
        it.dudosa = !it.dudosa;
        vibrar(8);
        guardarSesion();
        return vistaPregunta();
      }
      case "borrar": {
        const ok = await confirmar("¿Borrar todo tu progreso?", "Se eliminarán estadísticas, fallos pendientes e historial de este dispositivo.", "Borrar", "btn-peligro");
        if (ok) { guardado.stats = {}; guardado.fallos = []; guardado.historial = []; persistir(); vistaInicio(); }
        return;
      }
    }
  });

  // Teclado (escritorio)
  document.addEventListener("keydown", (e) => {
    if (!sesion || sesion.terminado || !$hoja.hidden || document.body.dataset.vista !== "test") return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const it = sesion.items[sesion.actual];
    const k = e.key.toLowerCase();
    let pos = LETRAS.indexOf(k);
    if (pos === -1 && /^[1-6]$/.test(k)) pos = Number(k) - 1;
    if (pos >= 0 && pos < it.orden.length) { e.preventDefault(); return elegirOpcion(it.orden[pos]); }
    if (k === "enter") {
      e.preventDefault();
      if (sesion.practica) { if (it.corregida) siguiente(); return; }
      return siguiente();
    }
    if (!sesion.practica && k === "arrowright") ir(sesion.actual + 1);
    if (!sesion.practica && k === "arrowleft") ir(sesion.actual - 1);
  });

  // Gestos: deslizar para cambiar de pregunta
  let toque = null;
  document.addEventListener("touchstart", (e) => {
    toque = null;
    if (document.body.dataset.vista !== "test" || !$hoja.hidden || e.touches.length !== 1) return;
    if (!e.target.closest("#test-cuerpo")) return;
    toque = { x: e.touches[0].clientX, y: e.touches[0].clientY, t: Date.now() };
  }, { passive: true });
  document.addEventListener("touchend", (e) => {
    if (!toque || !sesion || sesion.terminado) return;
    const dx = e.changedTouches[0].clientX - toque.x;
    const dy = e.changedTouches[0].clientY - toque.y;
    const rapido = Date.now() - toque.t < 600;
    toque = null;
    if (!rapido || Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) * 0.6) return;
    const it = sesion.items[sesion.actual];
    if (dx < 0) {
      if (sesion.practica) { if (it.corregida) siguiente(); }
      else ir(sesion.actual + 1);
    } else if (!sesion.practica) {
      ir(sesion.actual - 1);
    }
  }, { passive: true });

  // Al volver a la app, comprobar si el tiempo del examen se agotó
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && sesion && !sesion.terminado && sesion.limite && restante() <= 0) {
      pararReloj();
      entregar(true);
    }
  });

  // Uso sin conexión e instalación como app
  if ("serviceWorker" in navigator && location.protocol === "https:") {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }

  vistaInicio();
})();
