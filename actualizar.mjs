/** Copia en `contenido/` lo que la web necesita del repositorio de HyperEZ: documentación, idiomas, ejemplos e iconos. */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { REPO } from "./sitio.mjs";

const AQUI = import.meta.dirname;
const DESTINO = path.join(AQUI, "contenido");
const PARTES = [
  "README.md",
  "CHANGELOG.md",
  "CONTRIBUTING.md",
  "SECURITY.md",
  "docs",
  "idiomas",
  "ejemplos",
  "limitador/README.md",
  "rendimiento/README.md",
  "recursos/icono",
];

const esHyperez = (d) => fs.existsSync(path.join(d, "idiomas/es.toml")) && fs.existsSync(path.join(d, "compilador"));
let origen = process.argv[2] ?? process.env.HYPEREZ ?? path.resolve(AQUI, "../../..");
let temporal = null;
if (!esHyperez(origen)) {
  if (process.argv[2] || process.env.HYPEREZ) {
    console.error(`${origen} no es el repositorio de HyperEZ.`);
    process.exit(1);
  }
  temporal = fs.mkdtempSync(path.join(os.tmpdir(), "hyperez-"));
  console.log(`Descargando ${REPO}…`);
  execFileSync("git", ["clone", "--quiet", `${REPO}.git`, temporal], { stdio: "inherit" });
  origen = temporal;
}

const git = (...a) => execFileSync("git", ["-c", "core.quotePath=false", ...a], { cwd: origen, encoding: "utf8", maxBuffer: 1 << 26 }).trim();
const rutas = git("ls-files").split("\n").filter((r) => !r.startsWith("proyectos/externos-relacion/web/"));
const elegidas = rutas.filter((r) => PARTES.some((p) => r === p || r.startsWith(`${p}/`)));
const carpetas = new Set();
for (const r of rutas) for (let d = path.posix.dirname(r); d !== "."; d = path.posix.dirname(d)) carpetas.add(d);
const fechas = {};
for (const r of [...elegidas.filter((x) => x.endsWith(".md")), "idiomas"]) fechas[r] = git("log", "-1", "--format=%cI", "--", r);

fs.rmSync(DESTINO, { recursive: true, force: true });
for (const r of elegidas) {
  fs.mkdirSync(path.dirname(path.join(DESTINO, r)), { recursive: true });
  fs.copyFileSync(path.join(origen, r), path.join(DESTINO, r));
}
fs.writeFileSync(
  path.join(DESTINO, "origen.json"),
  `${JSON.stringify({ commit: git("rev-parse", "HEAD"), fechas, carpetas: [...carpetas].sort(), archivos: rutas }, null, 1)}\n`,
);
if (temporal) fs.rmSync(temporal, { recursive: true, force: true, maxRetries: 5 });
console.log(`${elegidas.length} archivos copiados de HyperEZ.`);
