# Instrucciones para trabajar en este repositorio

Este repositorio es la web **ya generada** de OpenOposiciones (https://openoposiciones.github.io). Casi todo se genera
en un repositorio privado (`scripts/web.py`) y **se sobrescribe en cada publicación**: un cambio hecho aquí a mano en
`index.html`, `sw.js`, `banco.js`, las páginas o el mazo de Anki se pierde, o hay que rehacerlo a mano en el generador.

## Lo único que se cambia aquí: `explicaciones.js`

Explicaciones breves que la app muestra tras responder, por id de pregunta. Se añaden **solo mediante PR**, y el PR
**solo puede cambiar `explicaciones.js`**: la comprobación automática del PR falla si toca cualquier otro archivo.

- Formato: una línea por pregunta, `"<id>":"<texto>",` dentro de `window.EXPLICACIONES={ … };` (la última sin coma).
- Las preguntas están en `banco.js` (`window.BANCO.q`): cada una es `[id, enunciado, opciones, correcta, …]`, con
  `correcta` empezando en 0 (0 = A). El id tiene 12 caracteres hexadecimales.
- No subas versiones de caché ni toques `index.html` / `sw.js`: el mantenedor genera y publica la web con tus
  explicaciones y la versión nueva.

## Estilo de las explicaciones

- En español, 1–2 frases: el dato clave y por qué es la respuesta correcta.
- La respuesta es la de la **plantilla oficial**, tal cual, aunque parezca discutible. Explica esa respuesta.
- Si no hay certeza: «Según la plantilla…». **Nunca inventar** datos, artículos ni cifras.
- Texto llano, sin HTML (se muestra como texto). Máximo unos 600 caracteres.

## Si ves un error en una pregunta

Erratas, preguntas mal leídas del PDF, opciones raras: **no las corrijas aquí**. Apúntalas en la descripción del PR
(id, qué está mal y cómo debería ser) y las corrige el mantenedor en el generador.

## Comprobación automática de cada PR

`.github/workflows/comprobar-pr.yml` ejecuta `.github/comprobar-explicaciones.js` (la versión de `main`, no la del PR):

- el PR solo cambia `explicaciones.js`;
- `explicaciones.js` se carga sin errores, como en el navegador;
- todos los ids existen en `banco.js` y ninguno está repetido;
- ningún texto vacío, demasiado largo o con HTML.

Para probarla antes de abrir el PR: `CAMBIADOS=explicaciones.js node .github/comprobar-explicaciones.js`
