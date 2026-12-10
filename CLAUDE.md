# Instrucciones para trabajar en este repositorio

Este repositorio es la web **ya generada** de OpenOposiciones (https://openoposiciones.github.io). Casi todo se genera
en un repositorio privado (`scripts/web.py`) y **se sobrescribe en cada publicación**: un cambio hecho aquí a mano en
`index.html`, `sw.js`, `banco.js`, las páginas o el mazo de Anki se pierde, o hay que rehacerlo a mano en el generador.

## Lo único que se cambia aquí: `explicaciones.js` y `temas.js`

Dos archivos de datos por id de pregunta, que se cambian **solo mediante PR**. El PR **solo puede cambiar
`explicaciones.js` y `temas.js`**: la comprobación automática del PR falla si toca cualquier otro archivo.

- `explicaciones.js`: explicaciones breves que la app muestra tras responder.
- `temas.js`: el tema del **temario oficial del SERMAS** (1–50) de cada pregunta. La app lo usa para el filtro por tema,
  la etiqueta de cada pregunta y «Mi progreso → Por temas» en cuanto el 95 % del banco está clasificado.

## Cómo escribir `explicaciones.js`

- Formato: una línea por pregunta, `"<id>":"<texto>",` dentro de `window.EXPLICACIONES={ … };` (la última sin coma).
- Las preguntas están en `banco.js` (`window.BANCO.q`): cada una es `[id, enunciado, opciones, correcta, …]`, con
  `correcta` empezando en 0 (0 = A). El id tiene 12 caracteres hexadecimales.
- No subas versiones de caché ni toques `index.html` / `sw.js`: el mantenedor genera y publica la web con tus
  explicaciones y la versión nueva.

## Cómo clasificar en `temas.js`

La primera versión (10 dic 2026) es automática, por palabras clave, y acierta en torno al 85 %: **corregir temas mal puestos** es tan útil como clasificar. Al corregir, cambia solo el número de esa línea.


- Formato: una línea por pregunta, `"<id>":<n.º de tema>,` dentro de `window.TEMAS_Q={ … };` (la última sin coma).
  El número va sin comillas.
- Los 50 temas, con su texto oficial, están en `temario.json` (Anexo I del turno libre, publicado el 9 dic 2026).
  Temas 1–7: parte general (leyes, organización, bioética, calidad); 8–50: parte específica.
- **Un solo tema por pregunta**: el que mejor encaja con el texto oficial del tema. Si encaja en varios, el más concreto
  (una pregunta de ultrasonidos va al 41, no al 40; una de PCI, al 35, no al 23).
- Las preguntas de parte general (`banco.js`: `q[6] === 1`) van a los temas 1–7, salvo que traten de algo de los temas
  8–9 (secreto profesional, protección de datos), 10 (investigación) o 16 (salud laboral).
- Si una pregunta no encaja en ningún tema del temario, pon el más cercano; no la dejes fuera (la app la mostraría
  como «Sin clasificar»).
- Antes de abrir el PR: `CAMBIADOS=temas.js node .github/comprobar-explicaciones.js`.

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

- el PR solo cambia `explicaciones.js` y/o `temas.js`;
- `explicaciones.js` y `temas.js` se cargan sin errores, como en el navegador;
- todos los ids existen en `banco.js` y ninguno está repetido;
- ningún texto vacío, demasiado largo o con HTML; ningún tema fuera de 1–50.

Para probarla antes de abrir el PR: `CAMBIADOS=$'explicaciones.js\ntemas.js' node .github/comprobar-explicaciones.js`
