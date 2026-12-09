(() => {
  "use strict";

  /* ---------- Datos y persistencia ---------- */

  const CLAVE = "test-enp-v1";
  const LETRAS = ["a", "b", "c", "d", "e", "f"];
  const SEG_POR_PREGUNTA = 30; // ritmo de las pruebas oficiales: 100 preguntas en 50 minutos
  const PREGUNTAS_EXAMEN = 30; // examen de Aplicaciones Informáticas I
  const OPCIONES_NUM = [10, 20, 30, 50];

  const temas = [...window.BANCO.temas].sort((x, y) => (x.numero ?? 0) - (y.numero ?? 0));
  const preguntasPorId = new Map();
  temas.forEach((t) => t.preguntas.forEach((p) => preguntasPorId.set(p.id, p)));

  const guardado = cargar();

  function cargar() {
    const base = {
      stats: {},        // idPregunta -> { ok, ko, racha, ultima }
      fallos: [],       // ids de preguntas pendientes de repasar
      historial: [],    // últimos exámenes
      excluidos: [],    // temas desmarcados (los temas nuevos entran marcados)
      ajustes: { num: PREGUNTAS_EXAMEN, tiempo: true, penalizar: true, barajarOpciones: true }
    };
    try {
      const d = JSON.parse(localStorage.getItem(CLAVE));
      if (!d) return base;
      const r = { ...base, ...d, ajustes: { ...base.ajustes, ...(d.ajustes || {}) } };
      if (!OPCIONES_NUM.includes(r.ajustes.num)) r.ajustes.num = PREGUNTAS_EXAMEN;
      delete r.seleccion;
      return r;
    } catch {
      return base;
    }
  }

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
    // Sale de "fallos" cuando se acierta 2 veces seguidas
    if (acierto && i !== -1 && s.racha >= 2) guardado.fallos.splice(i, 1);
  }

  /* ---------- Utilidades ---------- */

  const $app = document.getElementById("app");
  const $extra = document.getElementById("topbar-extra");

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

  // No se barajan opciones que dependen de su posición ("ambas son correctas", "a y b"...)
  const DEPENDE_ORDEN = /^(ambas|todas|ninguna)\b|anteriores son|[abc]\)\s*y\s*[abc]\)/i;

  function prepararPregunta(p, barajarOpc) {
    let orden = p.opciones.map((_, i) => i);
    if (barajarOpc && !p.opciones.some((o) => DEPENDE_ORDEN.test(o))) orden = barajar(orden);
    return { p, orden, respuesta: null, corregida: false };
  }

  const fmtTiempo = (s) => {
    s = Math.max(0, Math.round(s));
    const m = Math.floor(s / 60);
    return `${m}:${String(s % 60).padStart(2, "0")}`;
  };

  const fmtNota = (n) => n.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const fmtFecha = (t) => new Date(t).toLocaleString("es-ES", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });

  function dominioTema(t) {
    let vistas = 0, dominadas = 0;
    t.preguntas.forEach((p) => {
      const s = guardado.stats[p.id];
      if (s) { vistas++; if (s.racha >= 2 || (s.ok > 0 && s.ko === 0)) dominadas++; }
    });
    return { vistas, dominadas, total: t.preguntas.length };
  }

  /* ---------- Modal ---------- */

  function confirmar(titulo, texto, aceptar = "Aceptar") {
    const $m = document.getElementById("modal");
    document.getElementById("modal-titulo").textContent = titulo;
    document.getElementById("modal-texto").textContent = texto;
    const $ok = document.getElementById("modal-aceptar");
    const $no = document.getElementById("modal-cancelar");
    $ok.textContent = aceptar;
    $m.hidden = false;
    $ok.focus();
    return new Promise((res) => {
      const cerrar = (v) => {
        $m.hidden = true;
        $ok.onclick = $no.onclick = $m.onclick = null;
        document.removeEventListener("keydown", tecla, true);
        res(v);
      };
      const tecla = (e) => {
        if (e.key === "Escape") { e.stopPropagation(); cerrar(false); }
      };
      $ok.onclick = () => cerrar(true);
      $no.onclick = () => cerrar(false);
      $m.onclick = (e) => { if (e.target === $m) cerrar(false); };
      document.addEventListener("keydown", tecla, true);
    });
  }

  /* ---------- Estado de la sesión ---------- */

  let sesion = null;   // test en curso
  let reloj = null;

  function pararReloj() { if (reloj) { clearInterval(reloj); reloj = null; } }

  /* ---------- Vista: inicio ---------- */

  function vistaInicio() {
    pararReloj();
    sesion = null;
    $extra.innerHTML = "";
    const aj = guardado.ajustes;
    const sel = new Set(temas.filter((t) => !guardado.excluidos.includes(t.id)).map((t) => t.id));
    const totalSel = temas.filter((t) => sel.has(t.id)).reduce((n, t) => n + t.preguntas.length, 0);
    const totalBanco = temas.reduce((n, t) => n + t.preguntas.length, 0);
    const fallosValidos = guardado.fallos.filter((id) => preguntasPorId.has(id));

    const asignaturas = [];
    temas.forEach((t) => {
      const a = t.asignatura || "General";
      let g = asignaturas.find((x) => x.nombre === a);
      if (!g) asignaturas.push(g = { nombre: a, temas: [] });
      g.temas.push(t);
    });

    $app.innerHTML = `
      <section class="hero">
        <h1>Prepara los exámenes de la Escuela</h1>
        <p>Tests de 3 opciones con una sola correcta y simulacros de ${PREGUNTAS_EXAMEN} preguntas. Con penalización, cada fallo resta medio acierto (<strong>A − E/2</strong>) y las preguntas en blanco no restan.</p>
      </section>

      <section class="acciones">
        <button class="accion" data-accion="practicar" ${totalSel ? "" : "disabled"}>
          <span class="accion-titulo">Practicar</span>
          <span class="accion-sub">Corrección y explicación al momento</span>
        </button>
        <button class="accion" data-accion="examen" ${totalSel ? "" : "disabled"}>
          <span class="accion-titulo">Examen</span>
          <span class="accion-sub">${aj.num} preguntas${aj.tiempo ? ` · ${fmtTiempo(Math.min(aj.num, totalSel) * SEG_POR_PREGUNTA)} min` : ""}${aj.penalizar ? " · con penalización" : ""}</span>
        </button>
        <button class="accion" data-accion="simulacro" ${totalBanco ? "" : "disabled"}>
          <span class="accion-titulo">Simulacro de examen</span>
          <span class="accion-sub">${Math.min(PREGUNTAS_EXAMEN, totalBanco)} preguntas · ${fmtTiempo(Math.min(PREGUNTAS_EXAMEN, totalBanco) * SEG_POR_PREGUNTA)} min · todas las unidades</span>
        </button>
        <button class="accion" data-accion="fallos" ${fallosValidos.length ? "" : "disabled"}>
          <span class="accion-titulo">Repasar fallos</span>
          <span class="accion-sub">${fallosValidos.length ? `${fallosValidos.length} pendiente${fallosValidos.length === 1 ? "" : "s"}` : "Sin fallos pendientes"}</span>
        </button>
      </section>

      <section class="panel">
        <div class="panel-cab">
          <h2>Temas <small>${sel.size} de ${temas.length} · ${totalSel} preguntas</small></h2>
          <div class="panel-cab-btns">
            <button class="btn-link" data-accion="sel-todos">Todos</button>
            <button class="btn-link" data-accion="sel-ninguno">Ninguno</button>
          </div>
        </div>
        ${asignaturas.map((g) => `
          <h3 class="asignatura">${esc(g.nombre)}</h3>
          <ul class="temas">
            ${g.temas.map((t) => {
              const d = dominioTema(t);
              const pct = d.total ? Math.round((d.dominadas / d.total) * 100) : 0;
              return `
              <li>
                <label class="tema">
                  <input type="checkbox" data-tema="${esc(t.id)}" ${sel.has(t.id) ? "checked" : ""}>
                  <span class="tema-info">
                    <span class="tema-titulo">${esc(t.titulo)}</span>
                    <span class="tema-meta">${d.total} preguntas · ${d.vistas} vistas · ${pct}% dominado</span>
                    <span class="barra"><span style="width:${pct}%"></span></span>
                  </span>
                </label>
              </li>`;
            }).join("")}
          </ul>
        `).join("")}
      </section>

      <section class="panel">
        <h2>Ajustes del examen</h2>
        <div class="ajustes">
          <label>Número de preguntas
            <select data-ajuste="num">
              ${OPCIONES_NUM.map((n) => `<option value="${n}" ${aj.num === n ? "selected" : ""}>${n}</option>`).join("")}
            </select>
          </label>
          <label class="check"><input type="checkbox" data-ajuste="tiempo" ${aj.tiempo ? "checked" : ""}> Tiempo límite (30 s por pregunta)</label>
          <label class="check"><input type="checkbox" data-ajuste="penalizar" ${aj.penalizar ? "checked" : ""}> Penalizar errores (A − E/2)</label>
          <label class="check"><input type="checkbox" data-ajuste="barajarOpciones" ${aj.barajarOpciones ? "checked" : ""}> Barajar el orden de las opciones</label>
        </div>
      </section>

      ${guardado.historial.length ? `
      <section class="panel">
        <div class="panel-cab">
          <h2>Últimos exámenes</h2>
          <button class="btn-link" data-accion="borrar">Borrar progreso</button>
        </div>
        <table class="historial">
          <thead><tr><th>Fecha</th><th>Tipo</th><th>A/E/B</th><th>Nota</th></tr></thead>
          <tbody>
            ${guardado.historial.slice(0, 10).map((h) => `
              <tr>
                <td>${fmtFecha(h.fecha)}</td>
                <td>${esc(h.modo)}</td>
                <td>${h.aciertos}/${h.errores}/${h.blancos}</td>
                <td class="${h.nota >= 5 ? "ok" : "ko"}"><b>${fmtNota(h.nota)}</b></td>
              </tr>`).join("")}
          </tbody>
        </table>
      </section>` : (Object.keys(guardado.stats).length ? `
      <p class="pie-acciones"><button class="btn-link" data-accion="borrar">Borrar progreso</button></p>` : "")}

      <p class="aviso">Herramienta de estudio no oficial. El progreso se guarda solo en este dispositivo.</p>
    `;

    $app.querySelectorAll("[data-tema]").forEach((cb) => cb.addEventListener("change", () => {
      guardado.excluidos = [...$app.querySelectorAll("[data-tema]:not(:checked)")].map((x) => x.dataset.tema);
      persistir();
      vistaInicio();
    }));
    $app.querySelectorAll("[data-ajuste]").forEach((el) => el.addEventListener("change", () => {
      const k = el.dataset.ajuste;
      guardado.ajustes[k] = el.type === "checkbox" ? el.checked : Number(el.value);
      persistir();
      vistaInicio();
    }));
  }

  /* ---------- Arranque de tests ---------- */

  function preguntasSeleccionadas() {
    return temas.filter((t) => !guardado.excluidos.includes(t.id)).flatMap((t) => t.preguntas);
  }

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

  function iniciar(modo) {
    const aj = guardado.ajustes;
    let pool, n, limite = null, penalizar = aj.penalizar, nombre;

    if (modo === "practicar") {
      pool = preguntasSeleccionadas(); n = pool.length; nombre = "Práctica";
    } else if (modo === "examen") {
      pool = preguntasSeleccionadas(); n = Math.min(aj.num, pool.length); nombre = "Examen";
      if (aj.tiempo) limite = n * SEG_POR_PREGUNTA;
    } else if (modo === "simulacro") {
      pool = temas.flatMap((t) => t.preguntas); n = Math.min(PREGUNTAS_EXAMEN, pool.length); nombre = "Simulacro";
      limite = n * SEG_POR_PREGUNTA; penalizar = true;
    } else if (modo === "fallos") {
      pool = guardado.fallos.map((id) => preguntasPorId.get(id)).filter(Boolean); n = pool.length; nombre = "Repaso de fallos";
    }
    if (!pool || !pool.length) return;

    const elegidas = modo === "practicar" || modo === "fallos" ? barajar(pool).slice(0, n) : elegir(pool, n);
    sesion = {
      modo, nombre, penalizar,
      practica: modo === "practicar" || modo === "fallos",
      items: elegidas.map((p) => prepararPregunta(p, aj.barajarOpciones)),
      actual: 0,
      inicio: Date.now(),
      limite,
      terminado: false
    };
    if (limite) {
      reloj = setInterval(() => {
        const r = restante();
        const $t = document.getElementById("reloj");
        if ($t) {
          $t.textContent = fmtTiempo(r);
          $t.classList.toggle("urgente", r <= 60);
        }
        if (r <= 0) { pararReloj(); entregar(true); }
      }, 500);
    }
    vistaPregunta();
  }

  const restante = () => sesion.limite - (Date.now() - sesion.inicio) / 1000;

  /* ---------- Vista: pregunta ---------- */

  function vistaPregunta() {
    const s = sesion;
    const it = s.items[s.actual];
    const p = it.p;
    const tema = temas.find((t) => t.id === p.tema);
    const respondidas = s.items.filter((x) => x.respuesta !== null).length;
    const aciertos = s.items.filter((x) => x.corregida && x.respuesta === x.p.correcta).length;
    const corregidas = s.items.filter((x) => x.corregida).length;

    $extra.innerHTML = `
      ${s.limite ? `<span class="reloj" id="reloj" aria-label="Tiempo restante">${fmtTiempo(restante())}</span>` : ""}
      <button class="btn btn-sec btn-peq" data-accion="salir">Salir</button>
    `;

    const mostrarSol = s.practica && it.corregida;
    const opciones = it.orden.map((idx, pos) => {
      let cls = "opcion";
      if (mostrarSol) {
        if (idx === p.correcta) cls += " correcta";
        else if (idx === it.respuesta) cls += " incorrecta";
      } else if (idx === it.respuesta) cls += " marcada";
      return `
        <button class="${cls}" data-opcion="${idx}" ${mostrarSol ? "disabled" : ""}>
          <span class="letra">${LETRAS[pos]}</span>
          <span class="opcion-texto">${esc(p.opciones[idx])}</span>
        </button>`;
    }).join("");

    $app.innerHTML = `
      <section class="test">
        <div class="progreso">
          <div class="progreso-info">
            <span>Pregunta <b>${s.actual + 1}</b> de ${s.items.length}</span>
            <span>${s.practica ? `${aciertos}/${corregidas} aciertos` : `${respondidas} respondidas`}</span>
          </div>
          <div class="barra"><span style="width:${((s.practica ? corregidas : respondidas) / s.items.length) * 100}%"></span></div>
        </div>

        <article class="pregunta">
          <p class="pregunta-tema">${esc(tema ? tema.titulo : "")}</p>
          <h2 class="pregunta-texto">${esc(p.pregunta)}</h2>
          <div class="opciones" role="group" aria-label="Opciones">${opciones}</div>

          ${mostrarSol ? `
            <div class="solucion ${it.respuesta === p.correcta ? "ok" : "ko"}" role="status">
              <p class="solucion-titulo">${it.respuesta === p.correcta ? "¡Correcto!" : `Incorrecto. La respuesta es la ${LETRAS[it.orden.indexOf(p.correcta)]})`}</p>
              ${p.explicacion ? `<p>${esc(p.explicacion)}</p>` : ""}
              ${p.fuente ? `<p class="fuente">${esc(p.fuente)}</p>` : ""}
            </div>` : ""}
        </article>

        <nav class="nav-test">
          ${s.practica ? `
            <button class="btn btn-sec" data-accion="terminar">Terminar</button>
            ${mostrarSol
              ? `<button class="btn" data-accion="siguiente">${s.actual + 1 < s.items.length ? "Siguiente" : "Ver resultado"}</button>`
              : `<button class="btn" data-accion="comprobar" ${it.respuesta === null ? "disabled" : ""}>Comprobar</button>`}
          ` : `
            <button class="btn btn-sec" data-accion="anterior" ${s.actual === 0 ? "disabled" : ""}>Anterior</button>
            ${s.actual + 1 < s.items.length
              ? `<button class="btn" data-accion="siguiente">Siguiente</button>`
              : `<button class="btn" data-accion="entregar">Entregar</button>`}
          `}
        </nav>

        ${!s.practica ? `
          <details class="mapa" ${s.items.length <= 25 ? "open" : ""}>
            <summary>Mapa de preguntas</summary>
            <div class="mapa-grid">
              ${s.items.map((x, i) => `<button class="mapa-n ${x.respuesta !== null ? "hecha" : ""} ${i === s.actual ? "actual" : ""}" data-ir="${i}" aria-label="Pregunta ${i + 1}">${i + 1}</button>`).join("")}
            </div>
            <button class="btn btn-block" data-accion="entregar">Entregar examen</button>
          </details>
          <p class="ayuda">Pulsa otra vez una opción marcada para dejarla en blanco. En blanco no resta.</p>
        ` : ""}
        <p class="ayuda teclado">Teclado: A/B/C o 1/2/3 para responder · Intro para avanzar${!s.practica ? " · ← → para moverte" : ""}</p>
      </section>
    `;

    $app.querySelectorAll("[data-opcion]").forEach((b) => b.addEventListener("click", () => elegirOpcion(Number(b.dataset.opcion))));
    $app.querySelectorAll("[data-ir]").forEach((b) => b.addEventListener("click", () => { s.actual = Number(b.dataset.ir); vistaPregunta(); }));
  }

  function elegirOpcion(idx) {
    const it = sesion.items[sesion.actual];
    if (sesion.practica && it.corregida) return;
    it.respuesta = it.respuesta === idx && !sesion.practica ? null : idx;
    vistaPregunta();
  }

  function comprobar() {
    const it = sesion.items[sesion.actual];
    if (it.respuesta === null || it.corregida) return;
    it.corregida = true;
    registrarRespuesta(it.p.id, it.respuesta === it.p.correcta);
    persistir();
    vistaPregunta();
  }

  function siguiente() {
    if (sesion.actual + 1 < sesion.items.length) { sesion.actual++; vistaPregunta(); window.scrollTo(0, 0); }
    else if (sesion.practica) entregar(true);
  }

  async function entregar(sinPreguntar = false) {
    if (!sesion || sesion.terminado) return;
    if (!sinPreguntar && !sesion.practica) {
      const blancos = sesion.items.filter((x) => x.respuesta === null).length;
      const ok = await confirmar(
        "¿Entregar el examen?",
        blancos ? `Tienes ${blancos} pregunta${blancos === 1 ? "" : "s"} en blanco.` : "Has respondido todas las preguntas.",
        "Entregar"
      );
      if (!ok) return;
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
        fecha: sesion.fin, modo: sesion.nombre, nota: r.nota,
        aciertos: r.aciertos, errores: r.errores, blancos: r.blancos, total: r.total
      });
      guardado.historial = guardado.historial.slice(0, 50);
    }
    persistir();
    vistaResultado("todas");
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

  /* ---------- Vista: resultado ---------- */

  function vistaResultado(filtro) {
    const s = sesion;
    const r = calcular(s);
    $extra.innerHTML = "";
    const dur = (s.fin - s.inicio) / 1000;
    const items = (s.practica ? s.items.filter((x) => x.corregida) : s.items)
      .map((x, i) => ({ ...x, n: i + 1 }))
      .filter((x) => filtro === "todas"
        || (filtro === "falladas" && x.respuesta !== null && x.respuesta !== x.p.correcta)
        || (filtro === "blanco" && x.respuesta === null));

    $app.innerHTML = `
      <section class="resultado">
        <p class="resultado-modo">${esc(s.nombre)}</p>
        <div class="nota ${r.nota >= 5 ? "ok" : "ko"}">
          <span class="nota-num">${fmtNota(r.nota)}</span>
          <span class="nota-txt">${r.nota >= 5 ? "Aprobado" : "Suspenso"}</span>
        </div>
        <div class="cifras">
          <div><b>${r.aciertos}</b><span>aciertos</span></div>
          <div><b>${r.errores}</b><span>errores</span></div>
          <div><b>${r.blancos}</b><span>en blanco</span></div>
          <div><b>${fmtTiempo(dur)}</b><span>tiempo</span></div>
        </div>
        ${s.penalizar && !s.practica ? `<p class="formula">Netos: ${r.aciertos} − ${r.errores}/2 = <b>${fmtNota(r.netos)}</b> de ${r.total} · Nota = netos × 10 / ${r.total}</p>` : ""}
        <div class="nav-test">
          <button class="btn btn-sec" data-accion="inicio">Inicio</button>
          <button class="btn" data-accion="repetir">Otro igual</button>
        </div>
      </section>

      <section class="panel">
        <div class="panel-cab">
          <h2>Revisión</h2>
          <div class="filtros">
            ${[["todas", "Todas"], ["falladas", "Falladas"], ["blanco", "En blanco"]].map(([k, t]) =>
              `<button class="chip ${filtro === k ? "activo" : ""}" data-filtro="${k}">${t}</button>`).join("")}
          </div>
        </div>
        ${items.length ? items.map((x) => {
          const estado = x.respuesta === null ? "blanco" : x.respuesta === x.p.correcta ? "ok" : "ko";
          return `
          <article class="revision ${estado}">
            <p class="revision-n">${x.n}. ${estado === "ok" ? "Correcta" : estado === "ko" ? "Fallada" : "En blanco"}</p>
            <h3>${esc(x.p.pregunta)}</h3>
            <ol class="revision-ops">
              ${x.orden.map((idx, pos) => `
                <li class="${idx === x.p.correcta ? "correcta" : ""} ${idx === x.respuesta && idx !== x.p.correcta ? "incorrecta" : ""}">
                  <span class="letra">${LETRAS[pos]}</span> ${esc(x.p.opciones[idx])}
                </li>`).join("")}
            </ol>
            ${x.p.explicacion ? `<p class="revision-exp">${esc(x.p.explicacion)}</p>` : ""}
            ${x.p.fuente ? `<p class="fuente">${esc(x.p.fuente)}</p>` : ""}
          </article>`;
        }).join("") : `<p class="vacio">No hay preguntas en este filtro.</p>`}
      </section>
    `;
    $app.querySelectorAll("[data-filtro]").forEach((b) => b.addEventListener("click", () => vistaResultado(b.dataset.filtro)));
    window.scrollTo(0, 0);
  }

  /* ---------- Acciones globales ---------- */

  async function salir() {
    if (sesion && !sesion.terminado) {
      const ok = await confirmar("¿Salir del test?", sesion.practica
        ? "Las respuestas que ya has comprobado quedan guardadas en tu progreso."
        : "El examen no se corregirá ni se guardará.", "Salir");
      if (!ok) return;
    }
    vistaInicio();
  }

  document.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-accion]");
    if (!b || b.disabled) return;
    const a = b.dataset.accion;
    switch (a) {
      case "inicio": return sesion && !sesion.terminado ? salir() : vistaInicio();
      case "salir": return salir();
      case "practicar": case "examen": case "simulacro": case "fallos": return iniciar(a);
      case "repetir": return iniciar(sesion.modo);
      case "comprobar": return comprobar();
      case "siguiente": return siguiente();
      case "anterior": if (sesion.actual > 0) { sesion.actual--; vistaPregunta(); } return;
      case "entregar": return entregar();
      case "terminar": return sesion.items.some((x) => x.corregida) ? entregar(true) : salir();
      case "sel-todos": guardado.excluidos = []; persistir(); return vistaInicio();
      case "sel-ninguno": guardado.excluidos = temas.map((t) => t.id); persistir(); return vistaInicio();
      case "borrar": {
        const ok = await confirmar("¿Borrar todo el progreso?", "Se eliminarán estadísticas, fallos pendientes e historial de este dispositivo.", "Borrar");
        if (ok) { guardado.stats = {}; guardado.fallos = []; guardado.historial = []; persistir(); vistaInicio(); }
        return;
      }
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!sesion || sesion.terminado || !document.getElementById("modal").hidden) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const it = sesion.items[sesion.actual];
    const k = e.key.toLowerCase();
    let pos = LETRAS.indexOf(k);
    if (pos === -1 && /^[1-6]$/.test(k)) pos = Number(k) - 1;
    if (pos >= 0 && pos < it.orden.length) { e.preventDefault(); return elegirOpcion(it.orden[pos]); }
    if (k === "enter") {
      e.preventDefault();
      if (sesion.practica) return it.corregida ? siguiente() : comprobar();
      return sesion.actual + 1 < sesion.items.length ? siguiente() : entregar();
    }
    if (!sesion.practica && k === "arrowright" && sesion.actual + 1 < sesion.items.length) { sesion.actual++; vistaPregunta(); }
    if (!sesion.practica && k === "arrowleft" && sesion.actual > 0) { sesion.actual--; vistaPregunta(); }
  });

  window.addEventListener("beforeunload", (e) => {
    if (sesion && !sesion.terminado && !sesion.practica) { e.preventDefault(); e.returnValue = ""; }
  });

  vistaInicio();
})();
