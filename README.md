# Test ENP

Aplicación web para preparar con tests los exámenes del curso de la Escuela Nacional de Policía. **No es una herramienta oficial.**

## Formato

Sigue el formato de las pruebas oficiales de la Escala Básica:

- Preguntas con **3 opciones** y una sola correcta.
- Simulacros de **30 preguntas** por asignatura, como el examen de Aplicaciones Informáticas I, a **30 segundos por pregunta** (el ritmo de la oposición: 100 preguntas en 50 minutos).
- Corrección con penalización: **[A − E/(n−1)] × 10 / P**. Con 3 opciones, cada error resta medio acierto. Las preguntas en blanco no restan.

## Modos

| Modo | Qué hace |
|---|---|
| Practicar | Corrige al momento y muestra la explicación y el artículo de referencia. |
| Examen | Número de preguntas configurable, con tiempo y penalización opcionales. Prioriza preguntas no vistas o falladas. |
| Simulacro de examen | 30 preguntas de todas las unidades de la asignatura en 15 minutos, con penalización. |
| Repasar fallos | Preguntas falladas. Salen de la lista al acertarlas dos veces seguidas. |

En el inicio se elige la asignatura: cada una tiene sus unidades, su simulacro, sus fallos y su historial.

El progreso se guarda en el `localStorage` del navegador, solo en ese dispositivo.

## En el móvil

- Pensada para usarse con una mano: los botones de cada pregunta van en una barra fija abajo.
- En examen se desliza a izquierda o derecha para cambiar de pregunta, se pueden marcar dudosas y el botón de cuadrícula muestra todas las respuestas.
- Si sales a mitad de un test, puedes continuarlo desde el inicio. En examen el tiempo sigue corriendo.
- Modo oscuro automático, funciona sin conexión y se puede añadir a la pantalla de inicio como una app.

## Contenido

Comunicación y Habilidades Sociales I:

| Unidad | Preguntas |
|---|---|
| UD1 · La comunicación en la operativa policial | 86 |
| UD2 · Gestión del estrés e intervención en crisis | 63 |
| UD3 · Gestión policial del conflicto | 70 |

Deontología e Historia de la Policía Nacional I:

| Unidad | Preguntas |
|---|---|
| UD1 · Ética y Policía | 43 |
| UD2 · Derechos Humanos y Policía | 40 |
| UD3 · Código Deontológico de la Policía Española | 63 |

Métodos y Técnicas de Investigación I:

| Unidad | Preguntas |
|---|---|
| UD2 · La información y la inteligencia (puntos 2, 3 y 4) | 77 |
| UD4 · Vigilancias y seguimientos. Entradas y registros | 148 |

Normativa Administrativa y Derecho de Extranjería I (NADE):

| Unidad | Preguntas |
|---|---|
| UD1 · Estructura y provisión de puestos de trabajo | 135 |
| UD2 · Derechos funcionariales, jornada y régimen disciplinario | 168 |
| UD3 · LOPSC (sin Seguridad Privada, tachada en el temario) | 87 |

Práctica Penal y Procesal I (sin las partes tachadas en el temario):

| Unidad | Preguntas |
|---|---|
| UD1 · Introducción a la parte general del Derecho Penal | 137 |
| UD2 · Eximentes: legítima defensa y cumplimiento de un deber | 61 |
| UD3 · El proceso penal | 49 |
| UD4 · La detención | 119 |
| UD5 · Delitos contra la libertad ambulatoria | 50 |
| UD6 · Actuaciones policiales de investigación | 119 |

Aplicaciones Informáticas I:

| Unidad | Preguntas |
|---|---|
| UD2 · Argos | 94 |
| UD3 · Objetos de interés policial | 52 |
| UD4 · Orion | 95 |

Policía, Sociedad y Victimología I:

| Unidad | Preguntas |
|---|---|
| UD1 · Cultura y desviación social | 70 |
| UD2 · Movimientos juveniles y grupos violentos | 98 |
| UD3 · Sectas destructivas | 61 |
| UD5 · Victimología, víctimas y policía | 103 |

Pendientes de temario: Científica, Intervención y Tiro. Ya aparecen en el selector como «Pronto».

Las preguntas salen de las guías de estudio y resúmenes de cada unidad. Incluyen las de autoevaluación del propio temario y cada una lleva su explicación y el apartado de referencia.

## Usarla

Es HTML, CSS y JavaScript sin dependencias ni compilación. Las tipografías (Atkinson Hyperlegible Next y Bricolage Grotesque, licencia OFL) van en `fonts/`. Se puede abrir `index.html` directamente o servirla con GitHub Pages.

## Añadir preguntas

1. Crea un archivo en `data/` siguiendo el formato descrito en `data/registro.js`. El campo `asignatura` decide en qué asignatura aparece.
2. Añade su `<script>` en `index.html`, debajo de `data/registro.js`, y su ruta en la lista de `sw.js` para que funcione sin conexión.
3. Pon el nombre de la asignatura, tal como va en el campo `asignatura`, en su sitio de `PLAN` (`js/app.js`). Esa lista fija el orden del selector y los nombres cortos; las asignaturas sin preguntas aparecen como «Pronto».

Los `id` de temas y preguntas deben ser únicos y no cambiar, porque el progreso se guarda por `id`. Si un tema tiene errores de formato, se avisa en la consola del navegador.
