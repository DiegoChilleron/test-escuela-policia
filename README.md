# Test ENP

Aplicación web para preparar con tests los exámenes del curso de la Escuela Nacional de Policía. **No es una herramienta oficial.**

## Formato

Sigue el formato de las pruebas oficiales de la Escala Básica:

- Preguntas con **3 opciones** y una sola correcta.
- Simulacros de **30 preguntas**, como el examen de Aplicaciones Informáticas I, a **30 segundos por pregunta** (el ritmo de la oposición: 100 preguntas en 50 minutos).
- Corrección con penalización: **[A − E/(n−1)] × 10 / P**. Con 3 opciones, cada error resta medio acierto. Las preguntas en blanco no restan.

## Modos

| Modo | Qué hace |
|---|---|
| Practicar | Corrige al momento y muestra la explicación y el artículo de referencia. |
| Examen | Número de preguntas configurable, con tiempo y penalización opcionales. Prioriza preguntas no vistas o falladas. |
| Simulacro de examen | 30 preguntas de todas las unidades en 15 minutos, con penalización. |
| Repasar fallos | Preguntas falladas. Salen de la lista al acertarlas dos veces seguidas. |

El progreso se guarda en el `localStorage` del navegador, solo en ese dispositivo.

## En el móvil

- Pensada para usarse con una mano: los botones de cada pregunta van en una barra fija abajo.
- En examen se desliza a izquierda o derecha para cambiar de pregunta, se pueden marcar dudosas y el botón de cuadrícula muestra todas las respuestas.
- Si sales a mitad de un test, puedes continuarlo desde el inicio. En examen el tiempo sigue corriendo.
- Modo oscuro automático, funciona sin conexión y se puede añadir a la pantalla de inicio como una app.

## Contenido

Aplicaciones Informáticas I:

| Unidad | Preguntas |
|---|---|
| UD2 · Argos | 94 |
| UD3 · Objetos de interés policial | 52 |
| UD4 · Orion | 95 |

Las preguntas salen de las guías de estudio de cada unidad. Incluyen las de autoevaluación del propio temario y cada una lleva su explicación y el apartado de referencia.

## Usarla

Es HTML, CSS y JavaScript sin dependencias ni compilación. Las tipografías (Atkinson Hyperlegible Next y Bricolage Grotesque, licencia OFL) van en `fonts/`. Se puede abrir `index.html` directamente o servirla con GitHub Pages.

## Añadir preguntas

1. Crea `data/tema-XX-nombre.js` siguiendo el formato descrito en `data/registro.js`.
2. Añade su `<script>` en `index.html`, debajo de `data/registro.js`.

Los `id` de temas y preguntas deben ser únicos y no cambiar, porque el progreso se guarda por `id`. Si un tema tiene errores de formato, se avisa en la consola del navegador.
