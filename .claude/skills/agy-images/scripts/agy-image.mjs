#!/usr/bin/env node
// Genera UNA imagen con el CLI de Antigravity (agy -p) y la deja en WebP.
// Uso: node agy-image.mjs -o public/images/hero.webp -r 16:9 -w 1024 "descripción de la imagen"
// Requiere: agy instalado y con sesión iniciada, y `sharp` (viene con Astro).

import { spawnSync } from 'node:child_process';
import {
  existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, copyFileSync,
} from 'node:fs';
import { tmpdir, homedir } from 'node:os';
import { basename, dirname, extname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const HERE = dirname(fileURLToPath(import.meta.url));
const IMG_EXT = /\.(png|jpe?g|webp)$/i;

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    out: { type: 'string', short: 'o' },
    ratio: { type: 'string', short: 'r' },
    width: { type: 'string', short: 'w', default: '1024' },
    quality: { type: 'string', short: 'q', default: '82' },
    timeout: { type: 'string', short: 't', default: '300' },
    'keep-source': { type: 'string' },
    'no-style': { type: 'boolean', default: false },
    'dry-run': { type: 'boolean', default: false },
    help: { type: 'boolean', short: 'h', default: false },
  },
});

function fail(msg, code = 1) {
  console.error(`agy-image: ${msg}`);
  process.exit(code);
}

if (values.help || !values.out || positionals.length === 0) {
  console.error(
    'Uso: agy-image.mjs -o <ruta.webp> [-r 16:9] [-w 1024] [-q 82] [-t 300] ' +
      '[--keep-source <carpeta>] [--no-style] [--dry-run] "<descripción>"',
  );
  process.exit(values.help ? 0 : 2);
}

const finalOut = resolve(values.out.replace(/\.(png|jpe?g|webp)$/i, '') + '.webp');
const targetWidth = Number.parseInt(values.width, 10);
const quality = Number.parseInt(values.quality, 10);
const timeoutS = Number.parseInt(values.timeout, 10);
if (!(targetWidth > 0 && quality > 0 && quality <= 100 && timeoutS > 0)) fail('valores numéricos no válidos');

let ratio = null;
if (values.ratio) {
  const m = /^(\d+(?:\.\d+)?):(\d+(?:\.\d+)?)$/.exec(values.ratio);
  if (!m) fail('--ratio debe tener el formato ANCHO:ALTO, por ejemplo 16:9');
  ratio = Number(m[1]) / Number(m[2]);
}

// Estilo de marca (se antepone salvo --no-style)
let style = '';
const styleFile = join(HERE, '..', 'references', 'brand-style.md');
if (!values['no-style'] && existsSync(styleFile)) style = readFileSync(styleFile, 'utf8').trim();

const description = positionals.join(' ').trim();
const fullPrompt = [
  'Use your image generation tool to create exactly one image.',
  'Do not create, edit or delete any other file and do not run shell commands.',
  style ? `Visual style (mandatory):\n${style}` : '',
  `Image description:\n${description}`,
  'When finished, reply with only the absolute path of the generated image file.',
]
  .filter(Boolean)
  .join('\n\n');

if (values['dry-run']) {
  console.log(JSON.stringify({ out: finalOut, ratio: values.ratio ?? null, width: targetWidth, prompt: fullPrompt }, null, 2));
  process.exit(0);
}

// 1. Comprobaciones previas
const probe = spawnSync('agy', ['--version'], { encoding: 'utf8' });
if (probe.error) fail('no encuentro `agy`. Instálalo y ejecuta `agy` una vez para iniciar sesión.');

let sharp;
try {
  ({ default: sharp } = await import('sharp'));
} catch {
  fail('falta `sharp`. Ejecuta `npm install sharp` en el proyecto (Astro ya lo incluye).');
}

// 2. Ejecutar agy en una carpeta temporal.
//    NO se usa --dangerously-skip-permissions ni --sandbox (el sandbox desactiva la herramienta de imagen).
const work = mkdtempSync(join(tmpdir(), 'agy-image-'));
const startedAt = Date.now() - 2000;
const run = spawnSync('agy', ['-p', fullPrompt, '--print-timeout', `${timeoutS}s`], {
  cwd: work,
  encoding: 'utf8',
  timeout: (timeoutS + 30) * 1000,
  maxBuffer: 20 * 1024 * 1024,
});
if (run.error) fail(`agy no terminó correctamente: ${run.error.message}`);
if (run.status !== 0) fail(`agy salió con código ${run.status}.\n${(run.stderr || '').slice(-1500)}`);

// 3. Localizar el archivo generado: primero lo que agy imprime, luego búsqueda por fecha.
function newestImage(dir, depth = 0) {
  let best = null;
  if (!existsSync(dir) || depth > 6) return best;
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, name.name);
    try {
      if (name.isDirectory()) {
        const c = newestImage(p, depth + 1);
        if (c && (!best || c.mtime > best.mtime)) best = c;
      } else if (IMG_EXT.test(name.name)) {
        const mtime = statSync(p).mtimeMs;
        if (mtime >= startedAt && (!best || mtime > best.mtime)) best = { path: p, mtime };
      }
    } catch { /* archivo ilegible: se ignora */ }
  }
  return best;
}

let source = null;
let how = '';
const text = `${run.stdout || ''}\n${run.stderr || ''}`;
const re = /(?:file:\/\/)?(\/[^\s"'`<>)\]]+?\.(?:png|jpe?g|webp))/gi;
const reSpaces = /(?:file:\/\/)?(\/[^\n"'`<>]+?\.(?:png|jpe?g|webp))/gi; // rutas con espacios
const safeDecode = (s) => { try { return decodeURIComponent(s); } catch { return s; } };
const hits = [...text.matchAll(re), ...text.matchAll(reSpaces)].map((m) => safeDecode(m[1]));
for (const h of hits.reverse()) {
  if (existsSync(h)) { source = h; how = 'ruta impresa por agy'; break; }
}
if (!source) {
  const cands = [work, join(homedir(), '.gemini'), join(homedir(), '.antigravity')]
    .map((d) => newestImage(d))
    .filter(Boolean)
    .sort((a, b) => b.mtime - a.mtime);
  if (cands[0]) { source = cands[0].path; how = 'imagen más reciente en carpetas de agy'; }
}
if (!source) {
  fail(
    'agy terminó pero no encuentro ninguna imagen nueva.\n' +
      '- ¿Has iniciado sesión? Ejecuta `agy` en un terminal normal.\n' +
      '- Si stdout llega vacío, es un fallo conocido de `agy -p` fuera de un terminal interactivo.\n' +
      '- Si falta permiso, genera la imagen una vez en modo interactivo y revisa la ruta.\n' +
      `Salida de agy:\n${(run.stdout || '(vacía)').slice(0, 800)}`,
  );
}

// 4. Recortar a la proporción pedida, reducir sin ampliar y convertir a WebP
mkdirSync(dirname(finalOut), { recursive: true });
const meta = await sharp(source).metadata();
let img = sharp(source).rotate();
let w = meta.width;
let h = meta.height;
if (ratio) {
  let cw = w;
  let ch = Math.round(w / ratio);
  if (ch > h) { ch = h; cw = Math.round(h * ratio); }
  img = img.extract({ left: Math.floor((w - cw) / 2), top: Math.floor((h - ch) / 2), width: cw, height: ch });
  w = cw;
  h = ch;
}
const outW = Math.min(targetWidth, w);
const info = await img
  .resize({ width: outW })
  .webp({ quality, effort: 5 })
  .toFile(finalOut);

if (values['keep-source']) {
  mkdirSync(resolve(values['keep-source']), { recursive: true });
  copyFileSync(source, join(resolve(values['keep-source']), `${basename(finalOut, '.webp')}.source${extname(source).toLowerCase()}`));
}
rmSync(work, { recursive: true, force: true });

console.log(JSON.stringify({
  out: finalOut,
  width: info.width,
  height: info.height,
  bytes: info.size,
  sourceWidth: meta.width,
  sourceHeight: meta.height,
  upscaled: false,
  found: how,
}, null, 2));
