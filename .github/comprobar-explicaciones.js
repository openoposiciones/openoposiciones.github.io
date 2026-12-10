// Comprobación de cada PR del repositorio de la web (lo copia scripts/web.py; ver CLAUDE.md).
// Uso: CAMBIADOS="<archivos cambiados, uno por línea>" node .github/comprobar-explicaciones.js
// Falla si el PR cambia algo que no sea explicaciones.js o si explicaciones.js no está bien.
const fs = require("fs");
const vm = require("vm");

const fallos = [];
const cargar = (archivo, nombre) => {
  const c = { window: {} };
  vm.runInNewContext(fs.readFileSync(archivo, "utf8"), c, { filename: archivo });
  return c.window[nombre];
};

// 1. solo explicaciones.js
const cambiados = (process.env.CAMBIADOS || "").split("\n").map(s => s.trim()).filter(Boolean);
const otros = cambiados.filter(f => f !== "explicaciones.js");
if (otros.length) {
  fallos.push(`El PR solo puede cambiar explicaciones.js, y también cambia: ${otros.join(", ")}. ` +
    "Esos archivos se generan en el repositorio privado y se sobrescriben al publicar: " +
    "describe el cambio en la descripción del PR y lo aplica el mantenedor.");
}

// 2. explicaciones.js se carga y es un objeto {id: texto}
let E = null;
try {
  E = cargar("explicaciones.js", "EXPLICACIONES");
  if (!E || typeof E !== "object" || Array.isArray(E)) { fallos.push("explicaciones.js no define window.EXPLICACIONES como objeto"); E = null; }
} catch (e) {
  fallos.push(`explicaciones.js no se puede cargar (error de sintaxis): ${e.message}`);
}

// 3. ids que existen, sin repetir, y textos razonables
if (E) {
  const ids = new Set(cargar("banco.js", "BANCO").q.map(r => r[0]));
  const texto = fs.readFileSync("explicaciones.js", "utf8");
  const claves = [...texto.matchAll(/"([^"\n]+)"\s*:/g)].map(m => m[1]);
  const vistas = new Set();
  for (const k of claves) {
    if (vistas.has(k)) fallos.push(`id repetido (la segunda explicación pisa a la primera): ${k}`);
    vistas.add(k);
  }
  for (const [id, t] of Object.entries(E)) {
    if (!/^[0-9a-f]{12}$/.test(id)) fallos.push(`id con forma rara: ${id}`);
    else if (!ids.has(id)) fallos.push(`id que no está en banco.js: ${id}`);
    if (typeof t !== "string" || !t.trim()) fallos.push(`explicación vacía: ${id}`);
    else if (t.length > 600) fallos.push(`explicación demasiado larga (${t.length} caracteres, máximo 600): ${id}`);
    else if (/<\/?[a-z][^>]*>/i.test(t)) fallos.push(`explicación con HTML (se mostraría tal cual): ${id}`);
  }
  console.log(`explicaciones.js: ${Object.keys(E).length} explicaciones, ${ids.size} preguntas en el banco`);
}

if (cambiados.length) console.log(`Archivos cambiados: ${cambiados.join(", ")}`);
for (const f of fallos.slice(0, 50)) console.log(`ERROR: ${f}`);
if (fallos.length > 50) console.log(`ERROR: … y ${fallos.length - 50} más`);
console.log(fallos.length ? `\nFALLA: ${fallos.length} errores (ver CLAUDE.md)` : "\nOK");
process.exit(fallos.length ? 1 : 0);
