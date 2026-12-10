/*
 * Registro del banco de preguntas.
 *
 * Cada archivo de data/ (tema-XX-*.js, psv1-udX-*.js...) llama a registrarTema({...}) con esta forma.
 * Las asignaturas aparecen en el inicio en el orden en que se cargan sus archivos en index.html:
 *
 * registrarTema({
 *   id: "t01",                       // único y estable: se usa para guardar el progreso
 *   numero: 1,                       // orden en el que aparece
 *   titulo: "Título del tema",
 *   asignatura: "Nombre de la asignatura o bloque",
 *   preguntas: [
 *     {
 *       id: "t01-001",               // único y estable
 *       pregunta: "Enunciado",
 *       opciones: ["Opción a", "Opción b", "Opción c"],
 *       correcta: 0,                 // índice de la opción correcta (0 = a, 1 = b, 2 = c)
 *       explicacion: "Por qué es la correcta",
 *       fuente: "Art. 16.2 LO 4/2015"  // opcional
 *     }
 *   ]
 * });
 */
window.BANCO = { temas: [] };

function registrarTema(tema) {
  const errores = [];
  if (!tema.id || !tema.titulo || !Array.isArray(tema.preguntas)) {
    errores.push("al tema le falta id, titulo o preguntas");
  }
  const ids = new Set();
  (tema.preguntas || []).forEach((p, i) => {
    const ref = p.id || `pregunta #${i + 1}`;
    if (!p.id) errores.push(`${ref}: falta id`);
    if (ids.has(p.id)) errores.push(`${ref}: id repetido`);
    ids.add(p.id);
    if (!Array.isArray(p.opciones) || p.opciones.length < 2) errores.push(`${ref}: opciones inválidas`);
    if (!(Number.isInteger(p.correcta) && p.correcta >= 0 && p.correcta < (p.opciones || []).length)) {
      errores.push(`${ref}: índice "correcta" fuera de rango`);
    }
  });
  if (errores.length) {
    console.error(`[Banco] Tema "${tema.id || tema.titulo}" con errores:\n- ` + errores.join("\n- "));
  }
  tema.preguntas.forEach((p) => { p.tema = tema.id; });
  window.BANCO.temas.push(tema);
}
