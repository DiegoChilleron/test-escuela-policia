# Test ENP

Aplicación web para preparar con tests los exámenes del curso de la Escuela Nacional de Policía. **No es una herramienta oficial.**

## Formato

Sigue el formato de las pruebas oficiales de la Escala Básica:

- Preguntas con **3 opciones** y una sola correcta.
- **30 segundos por pregunta** (100 preguntas en 50 minutos).
- Corrección con penalización: **[A − E/(n−1)] × 10 / P**. Con 3 opciones, cada error resta medio acierto. Las preguntas en blanco no restan.

## Modos

| Modo | Qué hace |
|---|---|
| Practicar | Corrige al momento y muestra la explicación y el artículo de referencia. |
| Examen | Número de preguntas configurable, con tiempo y penalización opcionales. Prioriza preguntas no vistas o falladas. |
| Simulacro oficial | 100 preguntas de todos los temas en 50 minutos, con penalización. |
| Repasar fallos | Preguntas falladas. Salen de la lista al acertarlas dos veces seguidas. |

El progreso se guarda en el `localStorage` del navegador, solo en ese dispositivo.

## Usarla

Es HTML, CSS y JavaScript sin dependencias ni compilación. Se puede abrir `index.html` directamente o servirla con GitHub Pages.

## Añadir preguntas

1. Crea `data/tema-XX-nombre.js` siguiendo el formato descrito en `data/registro.js`.
2. Añade su `<script>` en `index.html`, debajo de `data/registro.js`.

Los `id` de temas y preguntas deben ser únicos y no cambiar, porque el progreso se guarda por `id`. Si un tema tiene errores de formato, se avisa en la consola del navegador.
